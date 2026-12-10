export const risks=["public_contract","concurrency","ownership","lifecycle","state_machine","security","architecture","communication","recovery","cross_module"] as const;
export type Depth="quick"|"standard"|"deep";
export function classify(input:any){
 if(!input||input.schemaVersion!==1||!["implement","debug","design","refactor","review","test"].includes(input.intent)||!["yes","no","unknown"].includes(input.localOnly)||!["yes","no","unknown"].includes(input.behaviorChange)||!input.risks||typeof input.risks!=="object"||Array.isArray(input.risks)||Object.keys(input.risks).some(k=>!(risks as readonly string[]).includes(k))||Object.values(input.risks).some(v=>!["yes","no","unknown"].includes(v as string))||!(input.minimumDepth===undefined||["quick","standard","deep"].includes(input.minimumDepth)))throw Error("Invalid classification input");
 const high=risks.filter(k=>input.risks[k]==="yes"),unknown=risks.filter(k=>!input.risks[k]||input.risks[k]==="unknown");
 const reasons:string[]=[];
 let depth:Depth="quick";
 if(high.length){depth="deep";reasons.push(...high.map(k=>"risk:"+k));}
 else if(unknown.length||input.localOnly!=="yes"||input.behaviorChange!=="no"||input.intent==="design"){depth="standard";reasons.push(...unknown.map(k=>"unknown:"+k),"not_proven_trivial");}
 else reasons.push("local_nonbehavioral_no_identified_risk");
 const levels=["quick","standard","deep"];
 if(input.minimumDepth&&levels.indexOf(input.minimumDepth)>levels.indexOf(depth)){depth=input.minimumDepth;reasons.push("requested_minimum");}
 const readOnly=["review","design"].includes(input.intent);
 const deep=depth==="deep",quick=depth==="quick";
 return {schemaVersion:1,depth,reasons,unknownRisks:unknown,readOnly,methods:{
 requirements:quick?"brief":"explicit",
 risk:"required",
 alternatives:input.intent==="review"?"not_applicable":deep?"required":quick?"not_required":"conditional",
 designApproval:input.intent==="review"?"not_applicable":deep?"required":"conditional",
 tdd:readOnly?"not_applicable":quick?"conditional":"required_when_behavior_changes",
 core:readOnly?"not_applicable":quick?"conditional":"required_by_project_policy",
 selfReview:"required",
 independentReview:deep?"required":quick?"not_required":"conditional",
 parallelReview:deep?"scope_dependent":quick?"not_required":"conditional",
 findingAssessment:"required_for_reported_findings",
 qualityGate:readOnly?"not_applicable":deep?"required_for_delivery":"policy_dependent"
 },authorization:"not_granted",factsTrust:"caller_attested"};
}
