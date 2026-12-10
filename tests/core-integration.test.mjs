import {test} from "node:test";
import assert from "node:assert/strict";
import {readFileSync,readdirSync} from "node:fs";
const root=new URL("../",import.meta.url);
const read=p=>readFileSync(new URL(p,root),"utf8");
test("portable evidence guidance distributed to all skills",()=>{const e=read("references/methods/evidence.md");for(const name of readdirSync(new URL("skills/",root)))assert.equal(read("skills/"+name+"/references/methods/evidence.md"),e);for(const phrase of ["Never switch to CLI","never run eng trust","explicit per-run approval","not an atomic","never latest","do not poll","schema_version 1","managed verification unavailable"])assert.ok(e.includes(phrase),phrase);});
