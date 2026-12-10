import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { Type } from "typebox";
import { Workflow, classify, plans, type Intent } from "../src/workflow/engine.ts";
import { parseEvidence, canAdvance } from "../src/adapters/engineering-core.ts";

export default function(pi: ExtensionAPI) {
 let workflow: Workflow | undefined;
 const key="engineering-workflow-v1";
 const save=()=>pi.appendEntry(key,workflow?.snapshot()??null);
 const restore=(ctx:any)=>{
  workflow=undefined;
  const entry=ctx.sessionManager.getBranch().filter((e:any)=>e.type==="custom"&&e.customType===key).at(-1);
  if(entry?.data)try{workflow=Workflow.restore(entry.data);}catch{ctx.ui.notify("Invalid workflow checkpoint; start again","warning");}
 };
 pi.on("session_start",async (_event,ctx)=>restore(ctx));
 pi.on("session_tree",async (_event,ctx)=>restore(ctx));
 async function evidence(cwd:string,signal?:AbortSignal){
  const r=await pi.exec(process.env.ENG_BIN||"eng",["--project",cwd,"evidence","--format","json"],{signal,timeout:10000});
  if(r.code!==0||r.killed)throw Error("Core evidence unavailable");
  return parseEvidence(r.stdout);
 }
 async function advance(note:string,cwd:string,signal?:AbortSignal){
  const w=workflow;
  if(!w)throw Error("No workflow");
  const s=w.snapshot();
  if(["implement","debug","refactor","test"].includes(s.intent)&&["build","test","review"].includes(s.stage??"")){
   const e=await evidence(cwd,signal);
   if(workflow!==w||w.snapshot().stage!==s.stage)throw Error("Workflow changed");
   if(!canAdvance(s.stage!,e))throw Error("Core evidence does not permit advancement: "+e.verdict);
  }
  w.advance(note);save();
 }
 pi.registerCommand("workflow",{
  description:"Manage engineering workflow",
  handler:async(args,ctx)=>{
   try{
    const [action,...rest]=args.trim().split(/\s+/);const value=rest.join(" ");
    if(action==="start"){
     if(workflow&&["active","paused"].includes(workflow.snapshot().status))throw Error("Finish or cancel current workflow first");
     if(!Object.hasOwn(plans,value))throw Error("Invalid intent");
     workflow=new Workflow(value as Intent);save();
    }else if(action==="status"||!action){}
    else{
     if(!workflow)throw Error("No workflow");
     if(action==="next")await advance(value,ctx.cwd);
     else if(action==="pause"){workflow.pause();save();}
     else if(action==="resume"){workflow.resume();save();}
     else if(action==="cancel"){workflow.cancel();save();}
     else if(action==="answer"){const [id,...answer]=rest;workflow.answer(id,answer.join(" "));save();}
     else throw Error("Unknown command");
    }
    ctx.ui.notify(JSON.stringify(workflow?.snapshot()??{status:"idle"}),"info");
   }catch(e){ctx.ui.notify(String(e),"error");}
  }
 });
 pi.registerTool({name:"engineering_workflow_step",label:"Engineering workflow step",description:"Record a completed engineering stage. Build/test and final implementation review require fresh Core evidence. Never runs tasks.",parameters:Type.Object({note:Type.String()}),async execute(_id,p,signal,_update,ctx){
  try{await advance(p.note,ctx.cwd,signal);return {content:[{type:"text",text:JSON.stringify(workflow?.snapshot())}],details:{}};}
  catch(e){return {content:[{type:"text",text:String(e)}],details:{},isError:true};}
 }});
 pi.registerTool({name:"engineering_workflow_decision",label:"Register engineering decision",description:"Register a decision with prerequisite IDs. Only the engineer may answer via /workflow answer ID ANSWER.",parameters:Type.Object({id:Type.String(),question:Type.String(),requires:Type.Array(Type.String())}),async execute(_id,p){
  try{if(!workflow)throw Error("No workflow");workflow.addDecision(p.id,p.question,p.requires);save();return {content:[{type:"text",text:JSON.stringify(workflow.frontier())}],details:{}};}
  catch(e){return {content:[{type:"text",text:String(e)}],details:{},isError:true};}
 }});
 pi.on("before_agent_start",async(event)=>{
  if(!workflow&&event.messageType==="user"){const intent=classify(event.prompt);if(intent){workflow=new Workflow(intent);save();}}
  const opts=event.systemPromptOptions;
  if(!opts)return;
  opts.sections??={};
  const s=workflow?.snapshot();
  if(s?.status==="active")opts.sections.engineering_workflow="Advisory workflow: "+JSON.stringify(s)+"\nUse the matching skill. Call engineering_workflow_step after each completed stage. Use existing Core task_start and workflow_status; preserve approval and background notifications. Never fabricate evidence. Ask the engineer to answer decisions. Latest user scope overrides advisory state. Do not edit for read-only tasks.";
  else delete opts.sections.engineering_workflow;
 });
}
