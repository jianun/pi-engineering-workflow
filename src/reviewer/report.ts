export type Finding={severity:"critical"|"high"|"medium"|"low";axis:"standards"|"specification";location:string;observation:string;evidence:string;recommendation:string};
export type ReviewReport={summary:string;specification:"reviewed"|"insufficient";findings:Finding[];verification:"unconfirmed"};
export function parseReport(raw:string):ReviewReport{
 if(raw.length>200000)throw Error("Report too large");
 const r=JSON.parse(raw);
 if(!r||!Array.isArray(r.findings)||typeof r.summary!=="string"||!["reviewed","insufficient"].includes(r.specification))throw Error("Invalid review report");
 for(const f of r.findings){
  if(!f||!["critical","high","medium","low"].includes(f.severity)||!["standards","specification"].includes(f.axis)||!["location","observation","evidence","recommendation"].every(k=>typeof f[k]==="string"&&f[k].trim()))throw Error("Invalid finding");
  if(f.axis==="specification"&&r.specification==="insufficient")throw Error("Unsupported specification finding");
 }
 return {summary:r.summary,specification:r.specification,findings:r.findings.map((f:Finding)=>({severity:f.severity,axis:f.axis,location:f.location,observation:f.observation,evidence:f.evidence,recommendation:f.recommendation})),verification:"unconfirmed" as const};
}
