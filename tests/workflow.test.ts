import {test} from "node:test";
import assert from "node:assert/strict";
import {Workflow,classify,skill} from "../src/workflow/engine.ts";
test("conservative intent routing",()=>{assert.equal(classify("Fix timeout"),"debug");assert.equal(classify("How does this work?"),null);assert.equal(skill("explain"),null);});
test("decision frontier and transition guards",()=>{const w=new Workflow("design");w.addDecision("a","Ownership?");w.addDecision("b","Lifetime?",["a"]);assert.deepEqual(w.frontier().map(d=>d.id),["a"]);assert.throws(()=>w.answer("b","shared"));assert.throws(()=>w.advance("done"));w.answer("a","unique");w.answer("b","bounded");w.advance("accepted");assert.equal(w.snapshot().stage,"explore");});
test("pause resume cancel",()=>{const w=new Workflow("implement");w.pause();assert.throws(()=>w.advance("note"));w.resume();w.cancel();assert.throws(()=>w.resume());});
test("completion never certifies verification",()=>{const w=new Workflow("explain");w.advance("scope");w.advance("explained");assert.equal(w.snapshot().status,"complete");assert.equal(w.snapshot().verification,"unverified");assert.throws(()=>w.advance("extra"));});
