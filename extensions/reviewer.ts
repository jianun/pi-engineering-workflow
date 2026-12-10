import type {ExtensionAPI} from "@earendil-works/pi-coding-agent";
import {Type} from "typebox";
import {review} from "../src/reviewer/controller.ts";
import {piBackend} from "../src/reviewer/pi-adapter.ts";
export default function(pi:ExtensionAPI){
 let busy=false;
 pi.registerTool({name:"engineering_independent_review",label:"Independent engineering review",description:"Review explicitly supplied, approved non-secret material in a fresh tool-free session. No build or file access. Requires interactive approval.",parameters:Type.Object({material:Type.String(),requirements:Type.Optional(Type.String())}),async execute(_id,p,signal,_update,ctx){
  if(busy||!ctx.hasUI)return {content:[{type:"text",text:"Reviewer unavailable or busy"}],details:{},isError:true};
  busy=true;
  try{
   if(!await ctx.ui.confirm("Independent review","Send supplied material to a separate model session? Confirm scope, confidentiality and model policy first."))throw Error("Review declined");
   const deadline=AbortSignal.timeout(180000);
   const combined=signal?AbortSignal.any([signal,deadline]):deadline;
   const result=await review(p,piBackend(ctx.cwd),combined);
   return {content:[{type:"text",text:JSON.stringify(result)}],details:{}};
  }catch(e){return {content:[{type:"text",text:String(e)}],details:{},isError:true};}
  finally{busy=false;}
 }});
}
