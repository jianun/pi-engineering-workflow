import type {ReviewerBackend,BackendResponse} from "../backend.ts";
export function mockBackend(response:BackendResponse):ReviewerBackend{
 return {id:"mock",async execute(_request,signal){if(signal.aborted)throw Error("Cancelled");return response;}};
}
