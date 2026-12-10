import {createAgentSession,SessionManager,DefaultResourceLoader} from "@earendil-works/pi-coding-agent";
import type {ReviewerBackend} from "../backend.ts";
export function piBackend(cwd:string):ReviewerBackend{
 return {id:"pi",async execute(request,signal){
  if(request.model)throw Error("Explicit model selection not supported by candidate Pi adapter");
  if(signal.aborted)throw Error("Review cancelled");
  // Explicit material only: no filesystem tools or discovered extensions.
  const loader=new DefaultResourceLoader({cwd,noExtensions:true,noSkills:true,noPromptTemplates:true,agentsFilesOverride:()=>({agentsFiles:[]}),systemPromptOverride:()=>"You are an independent engineering reviewer. Review only supplied material. Return JSON."});
  await loader.reload();
  if(loader.getExtensions().extensions.length)throw Error("Unexpected reviewer extensions");
  const {session}=await createAgentSession({cwd,resourceLoader:loader,sessionManager:SessionManager.inMemory(cwd),noTools:"all"});
  const abort=()=>{void session.abort();};
  signal.addEventListener("abort",abort,{once:true});
  try{
   if(signal.aborted)throw Error("Review cancelled");
   await session.prompt(request.prompt);
   if(signal.aborted)throw Error("Review cancelled");
   return {text:session.getLastAssistantText()??""};
  }finally{signal.removeEventListener("abort",abort);session.dispose();}
 }};
}
