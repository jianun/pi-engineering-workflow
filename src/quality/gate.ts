import {evaluateReview} from "../reviewer/verdict.ts";
const nonblank=(v:unknown)=>typeof v==="string"&&v.trim().length>0;
export function evaluateGate(input:any){
 if(!input||input.schemaVersion!==1)throw Error("Invalid gate input");
 const p=input.policy;
 if(!p||!["standards","specification","full"].includes(p.reviewScope)||!["critical","high","medium","low"].includes(p.blockingSeverity)||typeof p.allowComments!=="boolean"||!Array.isArray(p.requiredTasks)||!p.requiredTasks.length||p.requiredTasks.some((t:unknown)=>!nonblank(t)||t==="coverage")||new Set(p.requiredTasks).size!==p.requiredTasks.length)throw Error("Invalid policy");
 const blocked:string[]=[],missing:string[]=[];
 const e=input.coreEvidence;
 let coreVerdict="unavailable",fingerprint:null|string=null;
 if(e!==undefined&&e!==null){
  if(e.schema_version!==1||typeof e.ok!=="boolean")throw Error("Invalid Core envelope");
  if(e.ok){
   const d=e.data;
   if(!d||!["verified","not_verified","failed","blocked","running","unknown"].includes(d.verdict)||!(d.fingerprint===null||nonblank(d.fingerprint))||!d.tasks||typeof d.tasks!=="object"||Array.isArray(d.tasks))throw Error("Invalid Core evidence");
   coreVerdict=d.verdict;fingerprint=d.fingerprint;
   if(["failed","blocked"].includes(coreVerdict))blocked.push("core_"+coreVerdict);
   else if(coreVerdict!=="verified")missing.push("core_"+coreVerdict);
   if(!fingerprint)missing.push("core_fingerprint_missing");
   for(const t of p.requiredTasks){
    const row=Object.hasOwn(d.tasks,t)?d.tasks[t]:undefined;
    if(!row){missing.push("task_missing:"+t);continue;}
    if(!["verified","not_run","stale","running","running_stale","failed","blocked","unmet"].includes(row.state))throw Error("Invalid task state");
    if(row.report_only===true){missing.push("task_report_only:"+t);continue;}
    if(["failed","blocked"].includes(row.state))blocked.push("task_"+row.state+":"+t);
    else if(row.state!=="verified"||row.status!=="passed"||row.exit_code!==0||!nonblank(row.run_id))missing.push("task_not_verified:"+t);
   }
  }else missing.push("core_unavailable");
 }else missing.push("core_unavailable");
 let review=null;
 if(input.review!=null){
  review=evaluateReview(input.review,input.assessments,p.blockingSeverity,input.currentRequest);
  if(review.scope!=="full"&&review.scope!==p.reviewScope)missing.push("review_scope_insufficient");
  if(review.freshness!=="material_matches")missing.push("review_"+review.freshness);
  if(review.verdict==="changes_required"&&review.freshness==="material_matches")blocked.push("review_changes_required");
  else if(review.verdict==="inconclusive"||review.verdict==="changes_required")missing.push("review_inconclusive");
  else if(review.verdict==="pass_with_comments"&&!p.allowComments)blocked.push("review_comments_disallowed");
  if(!review.coverageComplete)missing.push("review_coverage_incomplete");
 }else missing.push("review_missing");
 // A caller attestation is a declared association, never an authenticated snapshot.
 const b=input.binding;
 if(!b||!nonblank(b.project)||!nonblank(b.deliveryScope)||!nonblank(b.assessor)||!nonblank(b.evidence)||!fingerprint||b.coreFingerprint!==fingerprint||!review||b.reportDigest!==review.reportDigest||b.materialDigest!==input.review?.snapshot?.digest||!nonblank(b.materialDigest))missing.push("scope_binding_missing_or_mismatched");
 return {schemaVersion:1,status:blocked.length?"blocked":missing.length?"incomplete":"ready",blocked,missing,coreVerdict,fingerprint,reviewVerdict:review?.verdict??null,reviewFreshness:review?.freshness??null,policy:p,trust:"caller_attested",releaseAuthorized:false};
}
