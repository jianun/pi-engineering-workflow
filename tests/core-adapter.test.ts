import {test} from "node:test";
import assert from "node:assert/strict";
import {parseEvidence,canAdvance} from "../src/adapters/engineering-core.ts";
import {Workflow} from "../src/workflow/engine.ts";
test("Core contract and stage gates",()=>{
 const e=parseEvidence(JSON.stringify({schema_version:1,ok:true,data:{fingerprint:"a",verdict:"not_verified",tasks:{build:{state:"verified"},test:{state:"not_run"}}}}));
 assert.equal(canAdvance("build",e),true);assert.equal(canAdvance("test",e),false);assert.equal(canAdvance("review",e),false);
 assert.equal(canAdvance("build",{...e,verdict:"blocked"}),false);
 assert.throws(()=>parseEvidence('{"schema_version":2}'));
});
test("restore workflow checkpoint",()=>{const w=new Workflow("design");w.addDecision("a","Ownership?");w.answer("a","unique");w.advance("scope");w.pause();assert.deepEqual(Workflow.restore(w.snapshot()).snapshot(),w.snapshot());});
