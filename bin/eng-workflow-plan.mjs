#!/usr/bin/env node
import {classify} from "../src/policy/adaptive.ts";
try{const chunks=[];let size=0;for await(const c of process.stdin){size+=c.length;if(size>100000)throw Error("Input too large");chunks.push(c);}process.stdout.write(JSON.stringify(classify(JSON.parse(Buffer.concat(chunks).toString("utf8"))))+"\n");}catch{process.stdout.write(JSON.stringify({schemaVersion:1,error:"Invalid classification input"})+"\n");process.exitCode=2;}
