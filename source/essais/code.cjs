// Relit tout le JavaScript assemblé : noms inconnus, doublons, code inaccessible, variables et styles sans usage
const fs=require("fs"),path=require("path"),{Linter}=require("eslint"),globals=require("globals");const R=path.join(__dirname,"..");
const L=[...fs.readFileSync(path.join(R,"page.html"),"utf8").matchAll(/\{\{([a-z0-9\/.-]+\.(js|css))\}\}/g)],js=L.filter(m=>m[2]=="js").map(m=>m[1]);let t="",deb=[];for(const f of js){deb.push([t.split("\n").length,f]);t+=fs.readFileSync(path.join(R,f),"utf8")}
const r={"no-unused-vars":[2,{args:"none",caughtErrors:"none"}],"no-undef":2,"no-dupe-keys":2,"no-unreachable":2,"no-dupe-else-if":2,"no-const-assign":2,"no-duplicate-case":2,"no-redeclare":2};
const M=new Linter().verify(t,[{languageOptions:{ecmaVersion:2024,sourceType:"script",globals:globals.browser},rules:r}]);let mal=0;
for(const m of M){const f=deb.filter(d=>d[0]<=m.line).pop();if(f[1].startsWith("garde/")&&m.ruleId=="no-unused-vars")continue;mal++;console.log(f[1],"ligne",m.line-f[0]+1,":",m.message)}
for(const[,f,x]of L)if(x=="css"){const c=fs.readFileSync(path.join(R,f),"utf8").replace(/\/\*[\s\S]*?\*\//g,"");for(const k of new Set([...c.matchAll(/([^{}@]+)\{/g)].flatMap(m=>[...m[1].matchAll(/\.([a-z][\w-]*)/gi)].map(z=>z[1]))))if(!new RegExp("(?<![\\w-])"+k+"(?![\\w-])").test(t+fs.readFileSync(path.join(R,"page.html"),"utf8"))&&!/^f\d$/.test(k)&&f!="css/garde.css"){mal++;console.log(f,": style sans usage .",k)}}
const pres=new Set(L.map(m=>m[1]));for(const d of["appli","annee","garde","donnees","css"])for(const f of fs.readdirSync(path.join(R,d)))if(!pres.has(d+"/"+f)){mal++;console.log("fichier jamais utilisé :",d+"/"+f)}
console.log(mal?mal+" problèmes":"code propre");process.exitCode=mal?1:0
