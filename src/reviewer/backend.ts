import type {ReviewReport} from "./report.ts";
export type ReviewRequest={schemaVersion:1;reviewId:string;mode:"code"|"design"|"architecture";material:string;requirements?:string;standards?:string;model?:string;timeoutMs:number};
export type BackendRequest={reviewId:string;prompt:string;model?:string};
export type BackendResponse={text:string;model?:string};
export interface ReviewerBackend {readonly id:string;execute(request:BackendRequest,signal:AbortSignal):Promise<BackendResponse>}
export type ReviewResult={schemaVersion:1;reviewId:string;backend:string;model?:string}&({status:"completed";report:ReviewReport}|{status:"failed"|"cancelled"|"timeout";error:string});
