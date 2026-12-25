// Les bâtiments à débloquer : carte complète, étage en chantier, onglet Projets, niveau, patients et crises liés aux bâtiments
const{ouvre,attend}=require("./outil.cjs");(async()=>{const W=+process.argv[2]||390,H=+process.argv[3]||844,o=await ouvre({W,H,calme:true}),{g,er,a1}=o,p="/tmp/c"+W+"_";let mal=0;const ok=(n,v)=>{console.log(v?"oui":"NON",n);if(!v)mal=1};
const clk=s=>g.evaluate(s=>{const e=document.querySelector("#a1 "+s);e?.click();return!!e},s);
await o.va("#annee");await a1("[data-a=libre]");await a1('[data-a="dep:port"]');await a1('[data-a="sty:terrain"]');for(let i=0;i<4;i++)await clk("[data-g=spok]");
await g.evaluate(()=>{const N=T_("A1").etat(),X=T_("A1X");N.PJ={};N.k=400;N.jet=5;N.mo=4;N.tt=8;["repos","sortie","jour","garde"].forEach((i,k)=>N.PJ[i]={f:0,w:0,ok:1,pl:k});N.PJ.med10={f:0,w:0,ok:1,pl:4};N.PJ.uhcd={f:0,w:0,ok:1,pl:5};N.nve=2;N.sp=[["niv",3]];N.evq=[];I_("special")()});await attend(1800);await g.screenshot({path:p+"niv.png"});ok("scène du niveau",await g.evaluate(()=>document.querySelectorAll("#a1 .a1deb li").length>3));await g.evaluate(()=>{T_("A1").etat().sp=[];I_("semaine()")});
await clk('[data-g="ong:pj"]');await attend(200);await g.screenshot({path:p+"pj.png",fullPage:true});
await clk('[data-g="pli:pj"]');ok("projets proposés : IRM, dialyse, étage",await g.evaluate(()=>["irm","dial","etmed","labo"].every(i=>document.querySelector(`#a1 [data-g="pj:${i}"]`))));ok("niveaux supérieurs absents",await g.evaluate(()=>!document.querySelector('#a1 [data-g="pj:cancer"]')));
ok("bâtir un étage",await clk('[data-g="pj:etmed"]'));ok("chantier lancé",await g.evaluate(()=>!!T_("A1").etat().PJ.etmed));
const pose=async(L,w)=>{await g.evaluate(([L,w])=>{const N=T_("A1").etat(),X=T_("A1X");N.PJ={};N.w=20;let k=0;for(const i of L){const P=T_("A1M").PJ[i];N.PJ[i]={f:w?24:0,w:w?16:0,ok:w?0:1,pl:P[5]?k++:undefined}}if(w)N.PJ.coins={f:0,w:0,ok:1};},[L,w])};
const carte=async n=>{await g.evaluate(()=>I_("ong='si';semaine()"));await attend(500);await g.screenshot({path:p+n+".png"})};
await pose(["coins","labo","mmg","irm","dial","smr","mat","cardio","rea","cancer","rech","fac","statue","heli","etmed","etger","eturg","etblo","pharma"]);await carte("carte");
await pose(["labo","mat","cancer","etmed","etger","eturg","etblo"],1);await carte("chantier");
for(const[k,b]of Object.entries(await g.evaluate(()=>T_("A1Q").NEUF))){await g.evaluate(([k,b])=>{const N=T_("A1").etat();N.PJ[b]={f:0,w:0,ok:1};N.pt.cas=[k];I_("casS")(k)},[k,b]);await attend(1300);await g.screenshot({path:p+"pat_"+k+".png"})}
await g.evaluate(()=>{const N=T_("A1").etat();N.PJ.rea={ok:1,f:0,w:0};N.PJ.pharma={ok:1,f:0,w:0};N.cri[0].id="noir";I_("alerteK")(N.cri[0],()=>{})});await attend(300);await g.screenshot({path:p+"crise.png"});ok("la crise parle des bâtiments",await g.evaluate(()=>document.querySelectorAll("#a1 .kai li").length==2));
console.log(er);await o.fin();if(er.length||mal)process.exitCode=1})()
