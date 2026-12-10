import {classify} from "./adaptive.ts";
const roles={primary:"analyze",architect:"analyze",implementer:"implement",debugger:"debug",reviewer:"review",standards_reviewer:"review",specification_reviewer:"review",verifier:"review",tester:"test",documenter:"docs"} as const;
export function routingRequest(input:any){
 if(!input||input.schemaVersion!==1||!Object.hasOwn(roles,input.role)||!Number.isSafeInteger(input.estimatedContextTokens)||input.estimatedContextTokens<0||typeof input.requiresTools!=="boolean")throw Error("Invalid routing input");
 const plan=classify(input.facts);
 const role=roles[input.role as keyof typeof roles];
 const risk=plan.depth==="deep"?"high":plan.depth==="standard"?"medium":"low";
 const descriptor={role,risk,tags:["workflow:"+plan.depth,"role:"+input.role],estimated_context_tokens:input.estimatedContextTokens,requires_tools:input.requiresTools,...(input.inventory===undefined?{}:{inventory:input.inventory})};
 if(input.inventory!==undefined&&(!Array.isArray(input.inventory)||input.inventory.some((x:any)=>!x||typeof x.provider!=="string"||!x.provider.trim()||typeof x.model!=="string"||!x.model.trim()||Object.keys(x).some(k=>!["provider","model"].includes(k)))))throw Error("Invalid inventory");
 return {schemaVersion:1,depth:plan.depth,role:input.role,descriptor,authorization:"not_granted"};
}
export function validateRoute(input:any,response:any){
 const request=routingRequest(input),d=request.descriptor;
 if(!response||response.protocol_version!==2||response.advisory!==true||response.role!==d.role||response.risk!==d.risk||!["fast","balanced","deep"].includes(response.tier)||typeof response.provider!=="string"||!response.provider.trim()||typeof response.model!=="string"||!response.model.trim()||!["off","minimal","low","medium","high","xhigh"].includes(response.thinking)||typeof response.inventory_verified!=="boolean")throw Error("Invalid Core route");
 if((d.risk==="high"||["debug","review"].includes(d.role))&&response.tier!=="deep")throw Error("Route below Core floor");
 if(d.inventory!==undefined&&(!response.inventory_verified||!d.inventory.some((x:any)=>x.provider===response.provider&&x.model===response.model)))throw Error("Route not in inventory");
 return {schemaVersion:1,request,route:{provider:response.provider,model:response.model,tier:response.tier,thinking:response.thinking,inventoryVerified:response.inventory_verified},trust:"caller_supplied_core_response",authorization:"not_granted"};
}
