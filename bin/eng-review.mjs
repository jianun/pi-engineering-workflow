#!/usr/bin/env node
import {createReadStream} from "node:fs";
import {parseArgs} from "node:util";
import {parseRequest} from "../src/reviewer/request.ts";
import {review} from "../src/reviewer/controller.ts";
import {parallelReview} from "../src/reviewer/parallel.ts";
import {designAlternatives} from "../src/reviewer/design.ts";
import {mockBackend} from "../src/reviewer/adapters/mock.ts";
import {httpBackend} from "../src/reviewer/adapters/http.ts";
const abort=new AbortController();
const stop=()=>abort.abort();
process.on("SIGINT",stop);process.on("SIGTERM",stop);
let reviewId="",backend="unknown";
async function read(stream){let size=0;const chunks=[];for await(const chunk of stream){size+=chunk.length;if(size>1000000)throw Error("Input too large");chunks.push(chunk);}return Buffer.concat(chunks).toString("utf8");}
try{
 const {values:v}=parseArgs({options:{strategy:{type:"string"},scope:{type:"string"},backend:{type:"string"},request:{type:"string"},fixture:{type:"string"},"allow-send":{type:"boolean"},help:{type:"boolean"}},strict:true});
 if(v.help){process.stdout.write("eng-review --strategy single|parallel|design [--scope auto|standards|specification|full] --backend mock|http [--request FILE] [--fixture FILE] [--allow-send]\\n".replace("\\n","\n"));}
 else{
  backend=v.backend??"unknown";
  if(!["mock","http"].includes(backend))throw Error("Unknown backend");
  const request=parseRequest(await read(v.request?createReadStream(v.request,{signal:abort.signal}):process.stdin));reviewId=request.reviewId;
  let adapter;
  if(backend==="mock"){if(!v.fixture)throw Error("Mock fixture required");adapter=mockBackend(JSON.parse(await read(createReadStream(v.fixture,{signal:abort.signal}))));}
  else{if(!v["allow-send"]||!request.model||v.fixture)throw Error("Explicit send approval and model required");adapter=httpBackend(process.env.ENG_REVIEW_ENDPOINT??"",process.env.ENG_REVIEW_API_KEY??"");}
  const strategy=v.strategy??"single";
  if(!["single","parallel","design"].includes(strategy))throw Error("Unknown strategy");
  if(strategy!=="single"&&backend!=="http")throw Error("Multi-call CLI requires HTTP backend");
  if(v.scope!==undefined&&(strategy!=="parallel"||!["auto","standards","specification","full"].includes(v.scope)))throw Error("Invalid scope for strategy");
  const result=await (strategy==="parallel"?parallelReview(request,adapter,abort.signal,v.scope??"auto"):strategy==="design"?designAlternatives(request,adapter,abort.signal):review(request,adapter,abort.signal));
  process.stdout.write(JSON.stringify(result)+"\n");
  process.exitCode={completed:0,incomplete:1,failed:1,cancelled:130,timeout:124}[result.status];
 }
}catch{process.stdout.write(JSON.stringify({schemaVersion:1,reviewId,backend,status:abort.signal.aborted?"cancelled":"failed",error:"Invalid CLI input or backend configuration"})+"\n");process.exitCode=abort.signal.aborted?130:2;}
finally{process.off("SIGINT",stop);process.off("SIGTERM",stop);}
