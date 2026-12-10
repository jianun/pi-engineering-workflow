import {createHash} from "node:crypto";
import {parseRequest} from "./request.ts";
import type {ReviewRequest} from "./backend.ts";
export function reviewSnapshot(input:ReviewRequest,scope:string){
 const r=parseRequest(JSON.stringify(input));
 if(!["standards","specification","full"].includes(scope))throw Error("Invalid scope");
 const material=JSON.stringify(["review-material-v1",scope,r.mode,r.material,r.requirements??null,r.standards??null]);
 return {algorithm:"sha256",kind:"review-material-v1",digest:createHash("sha256").update(material).digest("hex")};
}
export function checkFreshness(snapshot:unknown,current:ReviewRequest|undefined,scope:string){
 if(snapshot===undefined||current===undefined)return "not_checked";
 const s=snapshot as ReturnType<typeof reviewSnapshot>;
 if(!s||s.algorithm!=="sha256"||s.kind!=="review-material-v1"||typeof s.digest!=="string"||!/^[a-f0-9]{64}$/.test(s.digest))throw Error("Invalid snapshot");
 return reviewSnapshot(current,scope).digest===s.digest?"material_matches":"stale";
}
