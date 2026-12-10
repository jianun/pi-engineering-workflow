import {test} from "node:test";
import assert from "node:assert/strict";
import {evaluateGate} from "../src/quality/gate.ts";
import {reviewSnapshot} from "../src/reviewer/snapshot.ts";
import {evaluateReview} from "../src/reviewer/verdict.ts";
const req={schemaVersion:1 as const,reviewId:"r",mode:"code" as const,material:"source",timeoutMs:1000};
const report={schemaVersion:1,reviewId:"r",resolvedScope:"standards",status:"completed",snapshot:reviewSnapshot(req,"standards"),axes:[{axis:"standards",status:"completed",report:{summary:"ok",specification:"insufficient",findings:[]}},{axis:"specification",status:"not_applicable"}]};
const task={state:"verified",status:"passed",exit_code:0,run_id:"run"};
function fixture(){return structuredClone({schemaVersion:1,policy:{reviewScope:"standards",blockingSeverity:"high",allowComments:true,requiredTasks:["build","test"]},coreEvidence:{schema_version:1,ok:true,data:{verdict:"verified",fingerprint:"fp",tasks:{build:task,test:task}}},review:report,assessments:[],currentRequest:req,binding:{project:"synthetic",deliveryScope:"module",assessor:"human",evidence:"checked scope",coreFingerprint:"fp",reportDigest:evaluateReview(report,[]).reportDigest,materialDigest:report.snapshot.digest}});}
test("ready is advisory not release authorization",()=>{const r=evaluateGate(fixture());assert.equal(r.status,"ready");assert.equal(r.releaseAuthorized,false);});
test("core failure blocks",()=>{const i=fixture();i.coreEvidence.data.verdict="failed";assert.equal(evaluateGate(i).status,"blocked");});
test("missing required test cannot pass build-only evidence",()=>{const i=fixture();delete (i.coreEvidence.data.tasks as any).test;assert.equal(evaluateGate(i).status,"incomplete");});
test("stale review cannot pass",()=>{const i=fixture();i.currentRequest.material="changed";assert.equal(evaluateGate(i).status,"incomplete");});
test("missing or mismatched binding cannot pass",()=>{const i=fixture();i.binding.coreFingerprint="old";assert.equal(evaluateGate(i).status,"incomplete");});
test("required full review cannot be downgraded",()=>{const i=fixture();i.policy.reviewScope="full";assert.equal(evaluateGate(i).status,"incomplete");});
test("missing evidence cannot pass",()=>{assert.equal(evaluateGate({...fixture(),coreEvidence:null}).status,"incomplete");});
test("coverage is not a gate task",()=>{const i=fixture();i.policy.requiredTasks=["coverage"];assert.throws(()=>evaluateGate(i));});
test("invalid task state rejected",()=>{const i=fixture();i.coreEvidence.data.tasks.build.state="unknown";assert.throws(()=>evaluateGate(i));});
