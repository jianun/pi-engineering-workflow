export type Evidence = {fingerprint:string|null; verdict:string; tasks:Record<string,{state:string;run_id?:string;report_only?:boolean}>};
const verdicts=["verified","not_verified","failed","blocked","running","unknown"];
const states=["verified","not_run","stale","running","running_stale","failed","blocked","unmet"];
export function parseEvidence(raw:string): Evidence {
 const e=JSON.parse(raw);
 const d=e?.data;
 if(e?.schema_version!==1||e.ok!==true||!d||!(d.fingerprint===null||typeof d.fingerprint==="string")||!verdicts.includes(d.verdict)||!d.tasks||typeof d.tasks!=="object"||Array.isArray(d.tasks)) throw Error("Unsupported Core evidence");
 for(const t of Object.values(d.tasks) as any[]) if(!t||!states.includes(t.state))throw Error("Unknown task state");
 return d;
}
export function canAdvance(stage:string,e:Evidence):boolean {
 if(!e.fingerprint||["blocked","failed","running","unknown"].includes(e.verdict))return false;
 if(stage==="build"||stage==="test")return e.tasks[stage]?.state==="verified";
 if(stage==="review")return e.verdict==="verified";
 return false;
}
