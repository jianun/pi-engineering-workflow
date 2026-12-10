import {test} from "node:test";
import assert from "node:assert/strict";
import {review} from "../src/reviewer/controller.ts";
const signal=new AbortController().signal;
test("valid independent report remains unconfirmed",async()=>{const r=await review({material:"example"},async()=>JSON.stringify({summary:"ok",specification:"insufficient",findings:[]}),signal);assert.equal(r.verification,"unconfirmed");});
test("reject malformed and unsupported reports",async()=>{await assert.rejects(review({material:"x"},async()=> "bad",signal));await assert.rejects(review({material:"x"},async()=>JSON.stringify({summary:"ok",specification:"reviewed",findings:[]}),signal));});
test("cancel before backend",async()=>{const c=new AbortController();c.abort();await assert.rejects(review({material:"x"},async()=>{throw Error("unexpected call")},c.signal),/cancelled/);});
