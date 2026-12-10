import type {ReviewerBackend} from "../backend.ts";
export function httpBackend(endpoint:string,key:string):ReviewerBackend{
 const url=new URL(endpoint);
 if(url.protocol!=="https:"||url.username||url.password||url.hash||url.search)throw Error("HTTPS endpoint required");
 if(!key)throw Error("API key required");
 return {id:"http",async execute(request,signal){
  if(!request.model)throw Error("Explicit model required");
  const response=await fetch(url,{method:"POST",redirect:"error",signal,headers:{"Content-Type":"application/json",Authorization:"Bearer "+key},body:JSON.stringify({model:request.model,messages:[{role:"system",content:"You are an independent reviewer. Return JSON only."},{role:"user",content:request.prompt}]})});
  if(!response.ok||!response.body)throw Error("Backend HTTP failure");
  const reader=response.body.getReader();const decoder=new TextDecoder();let size=0,raw="";
  try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>1000000)throw Error("Backend response too large");raw+=decoder.decode(value,{stream:true});}raw+=decoder.decode();}finally{await reader.cancel().catch(()=>{});reader.releaseLock();}
  const data=JSON.parse(raw);const text=data.choices?.[0]?.message?.content;
  if(typeof text!=="string"||typeof data.model!=="string"||data.choices?.[0]?.finish_reason!=="stop")throw Error("Incomplete backend response");
  return {text,model:data.model};
 }};
}
