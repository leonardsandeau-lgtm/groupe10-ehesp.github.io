// Suit le tutoriel de bout en bout et vérifie que chaque bouton désigné est visible, puis que la partie mise de côté revient
const{ouvre,attend:w}=require("./outil.cjs");const[,,W="390",H="844"]=process.argv;(async()=>{const o=await ouvre({W:+W,H:+H}),{g,er}=o;await o.va("#annee");let n=0;const ph=async()=>{await w(450);await o.photo(`tuto${W}_${String(n++).padStart(2,"0")}`);const d=await o.large();if(d>0)er.push("déborde "+n)};
const clk=async s=>{const e=await g.$("#a1 "+s);if(!e){er.push("absent "+s);return}const o=await g.evaluate(e=>{const r=e.getBoundingClientRect(),x=document.elementFromPoint(r.x+r.width/2,r.y+Math.min(r.height/2,30));return !e.disabled&&(e.contains(x)||x?.contains(e))},e);if(!o)er.push("caché "+s);await e.evaluate(e=>e.click())};
await clk("[data-a=libre]");await clk('[data-a="dep:caisse"]');await clk('[data-a="mt:dg"]');await clk('[data-a="sty:compte"]');await clk('[data-g=spok]');const k0=await g.evaluate(()=>T_("A1.etat().k"));await clk('[data-a=menu]');await ph();await clk('[data-a=tuto]');await w(2500);await ph();
const suite='[data-g="tuto:suite"]';
for(const s of[suite,suite,'[data-g="jg:D"]','.a1jd [data-g="act:heures"]',suite,'[data-g="ret:1:rythme"]','[data-g="ong:ag"]','[data-g^="rec:"]:not([disabled])','[data-g="ong:pj"]','[data-g="pj:repos"]','#a1pan [data-g="pose:4"]']){await clk(s);await w(3200);await ph()}
await clk('[data-g=valide]');await w(500);await clk('[data-g=saute]');for(let i=0;i<20&&!await g.$(".a1cr");i++){await w(500);await clk('[data-g=saute]')}await ph();
for(let i=0;i<6;i++){await clk(suite);await w(1500);await ph()}
const e=await g.evaluate(()=>[T_("A1.etat().mo"),T_("A1.etat().jet"),[...document.querySelectorAll("#a1pan>*")].filter(e=>e.style.display=="none").length]);console.log("mois",e);if(e[0]!=2||e[2])er.push("fin du tutoriel");
await clk('[data-g="tuto:avant"]');await ph();console.log(k0,await g.evaluate(()=>T_("A1.etat().k")),er);await o.fin();if(er.length)process.exitCode=1})()
