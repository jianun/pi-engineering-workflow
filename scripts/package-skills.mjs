import {readFileSync,mkdirSync,writeFileSync,existsSync} from "node:fs";
import {resolve,dirname,join} from "node:path";
import {fileURLToPath} from "node:url";
const root=fileURLToPath(new URL("../",import.meta.url));
const check=process.argv.includes("--check");
const read=p=>readFileSync(resolve(root,p),"utf8");
const lock=JSON.parse(read("upstream/skills.lock.json"));
const refs=["design.md","runtime.md",...["requirements","design","tdd","debug","review","evidence","adaptive"].map(x=>"methods/"+x+".md"),...["INDEX","cpp","concurrency","lifecycle","state-machine","android-hal","mqtt-soa","recovery","testing","architecture"].map(x=>"domain/"+x+".md")].map(x=>"references/"+x);
const resources=[...refs,...lock.files.map(e=>"upstream/matt/"+e.path)];
for(const name of ["implement","debug","design","refactor","review","test"].map(n=>"engineering-"+n)){
 const dir=resolve(root,"skills",name);
 const expected=new Map([["SKILL.md",read("shared/skills/"+name+".md").replaceAll("../../references/","references/").replaceAll("../../upstream/","upstream/")],...resources.map(p=>[p,read(p)])]);
 for(const [p,content] of expected){const target=join(dir,p);if(check){if(!existsSync(target)||readFileSync(target,"utf8")!==content)throw Error("Stale or missing skill resource: "+target);}else{mkdirSync(dirname(target),{recursive:true});writeFileSync(target,content);}}
}
