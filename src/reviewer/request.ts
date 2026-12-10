import type {ReviewRequest} from "./backend.ts";
export function parseRequest(raw:string):ReviewRequest{
 const r=JSON.parse(raw);
 if(!r||typeof r!=="object"||Array.isArray(r)||Object.keys(r).some(k=>!["schemaVersion","reviewId","mode","material","requirements","standards","model","timeoutMs"].includes(k))||r.schemaVersion!==1||typeof r.reviewId!=="string"||!r.reviewId.trim()||r.reviewId.length>128||!["code","design","architecture"].includes(r.mode)||typeof r.material!=="string"||!r.material.trim()||r.material.length>100000||!Number.isInteger(r.timeoutMs)||r.timeoutMs<1||r.timeoutMs>600000||[r.requirements,r.standards,r.model].some(v=>v!==undefined&&(typeof v!=="string"||v.length>20000)))throw Error("Invalid request");
 return r;
}
