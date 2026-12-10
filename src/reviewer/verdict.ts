import {checkFreshness} from "./snapshot.ts";
import type {ReviewRequest} from "./backend.ts";
import {createHash} from "node:crypto";
import {parseReport,type Finding} from "./report.ts";
export type Assessment={findingId:string;status:"confirmed"|"uncertain"|"rejected";evidence:string;assessor:string};
export type Verdict="pass"|"pass_with_comments"|"changes_required"|"inconclusive";
const hash=(s:string)=>createHash("sha256").update(s).digest("hex");
export function evaluateReview(raw:unknown,assessments:Assessment[],blocking:"high"|"medium"|"low"|"critical"="high",current?:ReviewRequest){
 const r=raw as any;
 const levels=["critical","high","medium","low"];
 if(!r||r.schemaVersion!==1||typeof r.reviewId!=="string"||!r.reviewId.trim()||!["standards","specification","full"].includes(r.resolvedScope)||!["completed","incomplete","cancelled","timeout"].includes(r.status)||!Array.isArray(r.axes)||r.axes.length!==2||!levels.includes(blocking)||!Array.isArray(assessments))throw Error("Invalid evaluation input");
 const freshness=checkFreshness(r.snapshot,current,r.resolvedScope);
 const findings:(Finding & {findingId:string})[]=[];
 let complete=r.status==="completed";
 for(const axis of ["standards","specification"]){
  const matches=r.axes.filter((a:any)=>a?.axis===axis);
  if(matches.length!==1)throw Error("Invalid axes");
  const a=matches[0],required=r.resolvedScope==="full"||r.resolvedScope===axis;
  if(!required){if(a.status!=="not_applicable"||a.report!==undefined)throw Error("Unexpected axis");continue;}
  if(!["completed","failed","cancelled","timeout","unavailable"].includes(a.status))throw Error("Invalid axis status");
  if(a.status!=="completed"){complete=false;continue;}
  const report=parseReport(JSON.stringify(a.report));
  if(report.specification!==(axis==="standards"?"insufficient":"reviewed")||report.findings.some(f=>f.axis!==axis))throw Error("Invalid axis report");
  for(const [i,f] of report.findings.entries())findings.push({...f,findingId:hash(JSON.stringify([r.reviewId,r.snapshot?.digest??null,axis,i,f]))});
 }
 const reportDigest=hash(JSON.stringify(raw));
 const ids=new Set(findings.map(f=>f.findingId)),map=new Map<string,Assessment>();
 for(const a of assessments){
  if(!a||!ids.has(a.findingId)||map.has(a.findingId)||!["confirmed","uncertain","rejected"].includes(a.status)||typeof a.evidence!=="string"||!a.evidence.trim()||typeof a.assessor!=="string"||!a.assessor.trim())throw Error("Invalid assessment");
  map.set(a.findingId,{findingId:a.findingId,status:a.status,evidence:a.evidence,assessor:a.assessor});
 }
 const results=findings.map(f=>({...f,assessment:map.get(f.findingId)??null}));
 const confirmed=results.filter(f=>f.assessment?.status==="confirmed");
 const unresolved=results.filter(f=>!f.assessment||f.assessment.status==="uncertain");
 const blockers=confirmed.filter(f=>levels.indexOf(f.severity)<=levels.indexOf(blocking));
 const verdict:Verdict=freshness==="stale"?"inconclusive":blockers.length?"changes_required":!complete||unresolved.length?"inconclusive":confirmed.length?"pass_with_comments":"pass";
 return {schemaVersion:1,reviewId:r.reviewId,reportDigest,scope:r.resolvedScope,executionStatus:r.status,coverageComplete:complete,blockingSeverity:blocking,verdict,findings:results,counts:{confirmed:confirmed.length,unresolved:unresolved.length,rejected:results.filter(f=>f.assessment?.status==="rejected").length},freshness,assessmentTrust:"caller_attested"};
}
