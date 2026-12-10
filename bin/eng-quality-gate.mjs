#!/usr/bin/env node
import {evaluateGate} from "../src/quality/gate.ts";
try{
 const chunks=[];let size=0;
 for await(const chunk of process.stdin){size+=chunk.length;if(size>4000000)throw Error("Input too large");chunks.push(chunk);}
 const result=evaluateGate(JSON.parse(Buffer.concat(chunks).toString("utf8")));
 process.stdout.write(JSON.stringify(result)+"\n");
 process.exitCode=result.status==="ready"?0:result.status==="blocked"?1:3;
}catch{process.stdout.write(JSON.stringify({schemaVersion:1,error:"Invalid gate input"})+"\n");process.exitCode=2;}
