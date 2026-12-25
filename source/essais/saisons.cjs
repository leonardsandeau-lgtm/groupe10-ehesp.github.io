// La carte aux douze mois de l'année
const{ouvre,attend}=require("./outil.cjs");const[,,W="1440",H="900"]=process.argv;(async()=>{const o=await ouvre({W:+W,H:+H}),{g,er,a1}=o;await o.va("#annee");await a1("[data-a=libre]");await a1('[data-a="dep:port"]');await a1('[data-a="sty:compte"]');
for(let m=1;m<=12;m++){await g.evaluate(m=>{const N=T_("A1.etat()");N.mo=m;N.w=[1,5,9,14,18,22,27,31,35,40,44,48][m-1];N.obj=null;N.sp=[];N.vue="plan";T_("A1.vue()")},m);if(process.argv[4]=="carte")await a1('[data-g="ong:ca"]');await attend(700);await o.photo(`saison${W}_${String(m).padStart(2,"0")}`);if(await o.large()>0)er.push("déborde "+m)}
console.log("saisons :",er);await o.fin();if(er.length)process.exitCode=1})()
