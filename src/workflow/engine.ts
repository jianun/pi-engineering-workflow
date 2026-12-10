export const plans = {
 implement: ["understand","explore","design","implement","build","test","review"],
 debug: ["understand","reproduce","diagnose","implement","build","test","review"],
 design: ["understand","explore","design"],
 refactor: ["understand","explore","design","implement","build","test","review"],
 review: ["understand","explore","review"],
 test: ["understand","explore","implement","test","review"],
 explain: ["understand","explore"]
} as const;
export type Intent = keyof typeof plans;
export function classify(prompt: string): Intent | null {
 const m = /^(?:please\s+)?(implement|fix|debug|diagnose|design|refactor|review|test|explain)\b/i.exec(prompt.trim());
 if (!m) return null;
 const verb = m[1].toLowerCase();
 return verb === "fix" || verb === "diagnose" ? "debug" : verb as Intent;
}
export function skill(intent: Intent): string | null {
 return intent === "explain" ? null : "engineering-" + intent;
}
export type Decision = {id:string; question:string; requires:string[]; answer?:string};
export class Workflow {
 readonly intent: Intent;
 private index = 0;
 private status: "active"|"paused"|"cancelled"|"complete" = "active";
 private decisions = new Map<string,Decision>();
 private history: {stage:string; note:string}[] = [];
 constructor(intent: Intent) {
  if (!Object.hasOwn(plans,intent)) throw Error("Invalid intent");
  this.intent = intent;
 }
 snapshot() {
  return {intent:this.intent, skill:skill(this.intent), status:this.status,
   stage:this.status==="complete"?null:plans[this.intent][this.index],
   decisions:structuredClone([...this.decisions.values()]), history:structuredClone(this.history),
   verification:"unverified" as const};
 }
 static restore(s: ReturnType<Workflow["snapshot"]>) {
  const w=new Workflow(s.intent);
  if(!Array.isArray(s.history)||!Array.isArray(s.decisions)||!["active","paused","cancelled","complete"].includes(s.status))throw Error("Invalid workflow snapshot");
  for(const h of s.history){if(h.stage!==plans[s.intent][w.index])throw Error("Invalid history");w.advance(h.note);}
  for(const d of s.decisions){if(w.status==="complete") {w.status="active";} w.addDecision(d.id,d.question,d.requires);if(d.answer!==undefined)w.answer(d.id,d.answer);}
  if((s.status==="complete")!==(w.index===plans[s.intent].length))throw Error("Invalid terminal state");
  w.status=s.status;
  if(w.snapshot().stage!==s.stage)throw Error("Invalid stage");
  return w;
 }
 private active() { if(this.status!=="active") throw Error("Workflow is not active"); }
 addDecision(id:string,question:string,requires:string[]=[]) {
  this.active();
  if(!id.trim()||!question.trim()||this.decisions.has(id)||requires.some(x=>!this.decisions.has(x))) throw Error("Invalid decision or prerequisite");
  this.decisions.set(id,{id,question,requires:[...requires]});
 }
 frontier() { return structuredClone([...this.decisions.values()].filter(d=>d.answer===undefined&&d.requires.every(x=>this.decisions.get(x)?.answer!==undefined))); }
 answer(id:string,answer:string) {
  this.active();
  if(!answer.trim()||!this.frontier().some(d=>d.id===id)) throw Error("Decision is not ready");
  this.decisions.get(id)!.answer=answer;
 }
 advance(note:string) {
  this.active();
  if(!note.trim()) throw Error("Stage note required");
  if([...this.decisions.values()].some(d=>d.answer===undefined)) throw Error("Unresolved decisions");
  this.history.push({stage:plans[this.intent][this.index],note});
  if(++this.index===plans[this.intent].length) this.status="complete";
 }
 pause(){this.active();this.status="paused";}
 resume(){if(this.status!=="paused")throw Error("Not paused");this.status="active";}
 cancel(){if(this.status!=="active"&&this.status!=="paused")throw Error("Already terminal");this.status="cancelled";}
}
