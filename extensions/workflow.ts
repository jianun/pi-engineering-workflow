import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import { Workflow, classify, plans, type Intent } from "../src/workflow/engine.ts";

export default function(pi: ExtensionAPI) {
 let workflow: Workflow | undefined;
 pi.on("session_start", async () => { workflow=undefined; });
 pi.registerCommand("workflow", {
  description:"Manage advisory engineering workflow",
  handler: async (args,ctx) => {
   try {
    const [action,...rest]=args.trim().split(/\s+/);
    const value=rest.join(" ");
    if(action==="start"){
     if(workflow && ["active","paused"].includes(workflow.snapshot().status)) throw Error("Finish or cancel current workflow first");
     if(!Object.hasOwn(plans,value)) throw Error("Specify a valid intent");
     workflow=new Workflow(value as Intent);
    } else if(action==="status"||!action) {
     // Display only.
    } else {
     if(!workflow)throw Error("No workflow");
     if(action==="next")workflow.advance(value);
     else if(action==="pause")workflow.pause();
     else if(action==="resume")workflow.resume();
     else if(action==="cancel")workflow.cancel();
     else throw Error("Unknown workflow command");
    }
    ctx.ui.notify(JSON.stringify(workflow?.snapshot()??{status:"idle"}),"info");
   } catch(e) {ctx.ui.notify(String(e),"error");}
  }
 });
 pi.on("before_agent_start", async (event) => {
  if(!workflow){
   const intent=classify(event.prompt);
   if(intent)workflow=new Workflow(intent);
  }
  const state=workflow?.snapshot();
  if(!state||state.status!=="active")return;
  return {systemPrompt:event.systemPrompt+"\n\nAdvisory engineering workflow: "+JSON.stringify(state)+
   "\nFollow the matching installed skill when applicable. The latest user request overrides this advisory state. Do not treat stage notes as verification. Do not perform edits for design, review or explanation unless explicitly requested."};
 });
}
