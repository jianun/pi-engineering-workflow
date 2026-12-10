#!/usr/bin/env node
import {evaluateReview} from "../src/reviewer/verdict.ts";
try{
 const chunks=[];let size=0;
 for await(const chunk of process.stdin){size+=chunk.length;if(size>2000000)throw Error("Input too large");chunks.push(chunk);}
 const input=JSON.parse(Buffer.concat(chunks).toString("utf8"));
 const result=evaluateReview(input.review,input.assessments,input.blockingSeverity,input.currentRequest);
 process.stdout.write(JSON.stringify(result)+"\n");
}catch{process.stdout.write(JSON.stringify({schemaVersion:1,error:"Invalid evaluation input"})+"\n");process.exitCode=2;}
