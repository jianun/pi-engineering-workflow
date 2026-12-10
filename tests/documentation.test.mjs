import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
import {spawnSync} from "node:child_process";
const root=new URL("../",import.meta.url);
test("handbook links resolve",()=>{for(const p of ["DESIGN.md","docs/INDEX.md","docs/INSTALLATION.md","docs/QUICK-START.md","docs/CONFIGURATION.md","docs/USER-GUIDE.md","docs/COMMAND-REFERENCE.md","docs/WORKFLOW-EXAMPLES.md","docs/SECURITY.md","docs/TROUBLESHOOTING.md","docs/UPGRADE-GUIDE.md","docs/DEVELOPER-GUIDE.md","docs/architecture/MODULE-BOUNDARIES.md","docs/architecture/DATA-FLOW.md","docs/REVIEW-VERDICT.md","README.md"]){const u=new URL(p,root);for(const m of readFileSync(u,"utf8").matchAll(/\]\(([^)]+)\)/g)){if(!/^(https?:|#)/.test(m[1]))assert.ok(existsSync(new URL(m[1].split("#")[0],u)),p+": "+m[1]);}}});
test("offline handbook examples run",()=>{for(const [bin,args,file] of [["eng-workflow-plan",[],"deep-task"],["eng-model-plan",[],"model-input"],["eng-review",["--backend","mock","--fixture","examples/mock-review.json"],"review-request"]]){const r=spawnSync(process.execPath,["bin/"+bin+".mjs",...args],{cwd:root,input:readFileSync(new URL("examples/"+file+".json",root)),encoding:"utf8"});assert.equal(r.status,0,r.stderr+r.stdout);const v=JSON.parse(r.stdout);assert.equal(bin==="eng-review"?v.status:v.depth,bin==="eng-review"?"completed":"deep");}});
