#!/usr/bin/env node
import {routingRequest,validateRoute} from "../src/policy/model-routing.ts";
try{const chunks=[];let size=0;for await(const c of process.stdin){size+=c.length;if(size>1000000)throw Error("Input too large");chunks.push(c);}const i=JSON.parse(Buffer.concat(chunks).toString("utf8"));process.stdout.write(JSON.stringify(i.coreRoute===undefined?routingRequest(i):validateRoute(i,i.coreRoute))+"\n");}catch{process.stdout.write(JSON.stringify({schemaVersion:1,error:"Invalid model routing input"})+"\n");process.exitCode=2;}
