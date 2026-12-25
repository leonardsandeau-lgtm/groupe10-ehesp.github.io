/* Année 1 : moteur. Une semaine = un écho, une scène, quatre demi-journées à placer, une semaine qui passe. */
const A1=(()=>{
const{PERS,S,ECHO,QZ,VIG}=A1T,CLEA="premier-poste-annee",FINS=12,M=A1M;
const UN={urg:["Urgences","#c22d25","#fff"],med:["Médecine","#23479a","#fff"],ger:["Gériatrie","#f0b91e","#262624"],blo:["Bloc","#197754","#fff"]},UK=Object.keys(UN);
const JG={P:["Soins","#197f5a"],E:["Équipes","#3566cc"],D:["Dialogue","#c2409a"],J:["Droit","#c22d25"],K:["Budget","#d06a12"]};
const HUM={};
let N=null,ecr="",minut=0;
const calmeA=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,bn=(x,a=0,b=100)=>Math.max(a,Math.min(b,x)),h=t=>esc(t);
const garde=()=>{try{N?localStorage.setItem(CLEA,JSON.stringify(N)):localStorage.removeItem(CLEA)}catch{}};
/* avant le 25 décembre 2026, acheter l'IRM, la maternité ou la piste ne construisait rien : on construit, et on retire l'ancien effet */
const bat3=n=>{if(!n.libre||n.bat3)return n;n.bat3=1;n.per??={};n.cap2??={};const P=n.per,a=(k,v)=>P[k]=(P[k]||0)+v;for(const[d,i]of n.dch||[]){if(d=="irm"){if(i)(n.non??={}).irm=1;else if(!n.PJ.irm){A1X.donne(n,"irm");n.PJ.irm.ok=1;a("k",-4)}}if(d=="mater"&&!i&&!n.PJ.mat){A1X.donne(n,"mat");n.PJ.mat.ok=1;a("k",-2);n.cap2.med=(n.cap2.med||0)-6}if(d=="helico"&&i<2&&!n.PJ.heli){A1X.donne(n,"heli");n.PJ.heli.ok=1;a("urg",-4);a("blo",-9)}}return n};
const maj3=n=>bat3(maj2(n)),maj2=n=>n.libre&&!n.dv?Object.assign(n,{som:n.som??78,avt:n.avt||0,tut:n.tut||0,tutf:n.tutf||0,rc:n.rc||[],an:1,sty:"terrain",adj:[],fil:[],per:{},cap2:{},dos:[],dv:[]}):n;
const lit1=()=>{try{const n=JSON.parse(localStorage.getItem(CLEA));return n?.v==3&&!(n.libre&&!n.cri)?maj3(n):null}catch{return null}};
const neuf=(libre,id,du,st,gr,mt)=>({v:3,w:1,vue:"titre",m:[],sc:null,nd:"a",i:0,car:[],ech:[],hist:[],vit:1,...M.etat(libre,id,du,st,gr,mt)});
const a1m=f=>N.m.includes(f),cond=c=>!c||(c[0]=="!"?!a1m(c.slice(1)):a1m(c));
Object.defineProperty(JG,"N",{value:["Patients","#6a3f9c"]});
const niv=k=>k=="N"?N.pt.n:k=="K"?bn(N.k/3.5):N.x[k];
let bouge={};
function effet(e){const x0={...N.x};effet1(e);for(const k in x0)if(M.nt)M.nt(N,k,"scenes",N.x[k]-x0[k])}
function effet1(e){bouge={};(e||"").split(" ").filter(Boolean).forEach(z=>{const k=z[0],n=+z.slice(1);if(k=="K")N.k+=n;else N.x[k]=bn(N.x[k]+n*(n>0?3*Math.min(1,(108-N.x[k])/52):3));bouge[k]=(bouge[k]||0)+n;if(k=="E")UK.forEach(u=>N.U[u].us=bn(N.U[u].us-n*.9,5))})}
const memo=m=>(m||"").split(" ").filter(Boolean).forEach(f=>N.m.includes(f)||N.m.push(f));
const scene=w=>Object.keys(S).find(k=>S[k].s==w&&cond(S[k].si));
/* ---------- personnages : le même visage, avec l'humeur du moment */
function fig(k,x,y,s,parle,hu){
  const B={josiane:["#f0c9a8","carre","#9b9b95","#6a3f9c","#fff","lunettes"],bernard:["#e8b28c","ras","#d2d1cc","#44443f","#fff","lunettes"],samira:["#c98d63","chignon","#1e1512","#fff","#f0b91e","montre"],nadia:["#e8b28c","carre","#1e1512","#c22d25","#c22d25","papier"],patrice:["#f0c9a8","barbe","#9b9b95","#8a4b12","#e9e8e4",""],kevin:["#8a5a3c","court","#1e1512","#fff","#7fb2d9","badge"],ines:["#c98d63","queue","#1e1512","#fff","#c22d25","badge"],odile:["#f0c9a8","court","#b5651d","#197754","#fff","badge"],roche:["#8a5a3c","ras","#9b9b95","#fff","#23479a","stetho"],victor:["#e8b28c","court","#3a2418","#262624","#e9e8e4","lunettes"],marthe:["#f0c9a8","chignon","#d2d1cc","#fff","#7fb2d9","montre"],castaing:["#c98d63","long","#3a2418","#23479a","#fff",""],yanis:["#c98d63","afro","#1e1512","#d9641e","#fff",""],francoise:["#f0c9a8","queue","#9b9b95","#1b7350","#1b7350","sac"],thomas:["#e8b28c","court","#6b3f22","#3a5bb5","#fff","montre"]}[k];
  const c="a1_"+k+hu;QUI[c]=[...B,hu||"neutre"];return perso(c,x,y,s,parle);
}
/* ---------- décors, 360 par 300, l'essentiel au centre */
const table=(y,c="#8a4b12")=>dr(-20,y,400,14,c)+dr(-20,y+14,400,120,ombre(c,.72));
const plante=(x,y)=>`<g transform="translate(${x} ${y})">${dp("M-14 0H14L10 30H-10z","#c22d25")}<g class="a1vent">${dp("M0 2C-30-20-34-50-22-58-8-44-2-20 0 2z","#197754")}${dp("M0 2C30-16 36-44 26-56 8-44 2-20 0 2z","#1b7350")}${dp("M0 2C-8-30-4-60 4-70 12-50 8-20 0 2z","#4fae88")}</g></g>`;
const pendule=(x,y,mort)=>dc(x,y,22,"#fff",'stroke="#262624" stroke-width="4"')+`<path d="M${x} ${y}V${y-15}" stroke="#262624" stroke-width="3" ${mort?"":`class="aig" style="transform-origin:${x}px ${y}px"`}/>`+dl(`M${x} ${y}h9`,"#262624",3);
const LIEUX={
bureau:p=>dr(0,0,360,300,"#dfe3ea")+dr(0,210,360,90,"#b9bfcc")+dr(116,28,128,112,p.neige?"#8fa3c4":p.w>8?"#8fc0e4":"#a9c3da",'stroke="#fff" stroke-width="8"')+(p.neige?rep(16,i=>dc(122+(i*37)%116,34,2.4,"#fff",`class="a1neige" style="animation-delay:${-i*.35}s"`)):dc(216,56,12,"#f0b91e",'class="a1sol"'))+dp("M116 140V112H146V92H176V118H206V100H244V140z",p.neige?"#dfe6f0":"#5b6d94")+rep(5,i=>dr([124,154,164,184,216][i],[120,100,124,126,110][i],6,8,"#f0b91e"))+dl("M180 28V140","#fff",5)+
  dr(14,40,78,150,"#8a4b12")+rep(3,k=>dr(20,48+k*46,66,38,"#6b3a0d")+rep(6,i=>dr(23+i*10,[52,56,50,54,58,51][(i+k)%6]+k*46,8,[34,30,36,32,28,35][(i+k)%6],["#c22d25","#fff","#23479a","#f0b91e","#197754","#e9e8e4"][(i*5+k)%6])))+
  dr(268,46,74,52,"#fff",'stroke="#9c9b95" stroke-width="4"')+rep(12,i=>dr(276+(i%4)*15,55+(i/4|0)*13,11,9,i<p.w?"#c22d25":"#d2d1cc"))+plante(318,206),
bureauAv:p=>table(252)+dr(34,232,72,22,"#fff",'transform="rotate(-3 70 243)"')+dr(40,226,72,22,"#f6f6f3",'transform="rotate(2 76 237)"')+`<g transform="translate(300 252)">${dr(-12,-26,24,26,"#c22d25")}${dl("M12-20q12 0 12 8t-12 8","#c22d25",5)}<g class="a1vapeur">${dl("M-5-30q-6-8 0-16t0-16M5-30q6-8 0-16t0-14","#fff",3)}</g></g>`,
geria:p=>dr(0,0,360,300,"#f3d9a4")+dr(0,214,360,86,"#cfae6c")+dr(0,150,360,10,"#c22d25")+rep(3,i=>dr(18+i*122,60,78,154,"#fff")+dr(26+i*122,68,62,146,["#7fb2d9","#4fae88","#f2a7c0"][i])+dc(80+i*122,146,4,"#262624")+dr(38+i*122,80,38,20,"#fff")+dt(47+i*122,95,["10","12","14"][i],"#262624",15))+dr(140,68,62,146,"#0a1536")+dp("M140 68l22 12v134l-22 0z","#4fae88")+dc(182,150,40,"#f0b91e",'opacity=".28" class="lampe"')+rep(5,i=>dr(20+i*76,18,46,8,"#fff",i==3?'class="neon"':"")),
geriaAv:p=>`<g class="a1passe"><g transform="translate(-60 286)">${dc(0,-10,22,"none",'stroke="#262624" stroke-width="5"')}${dc(46,-6,9,"#262624")}${dp("M-6-60H4L10-26H44V-14H-2z","#23479a")}${dc(10,-78,13,"#f0c9a8")}${dp("M-4-82C-4-98 24-98 24-82z","#fff")}${dp("M2-64H24L30-30H4z","#7fb2d9")}</g></g>`,
urgences:p=>dr(0,0,360,300,"#17264f")+dr(0,214,360,86,"#0e1a3b")+dr(70,34,220,180,"#33436f")+dr(80,64,200,150,"#a9c1c9")+dl("M180 64V214","#33436f",6)+dr(80,40,200,22,"#c22d25")+dt(132,57,"URGENCES","#fff",18)+rep(3,i=>dr(94+i*62,96,44,9,"#fff",i==1?'class="neon"':""))+gyro(38,190)+gyro(326,176)+rep(7,i=>dc(24+i*52,14+(i*23)%28,1.8,"#fff")),
urgencesAv:p=>dr(-10,254,380,60,"#e9e8e4")+dr(-10,248,380,10,"#9c9b95")+rep(8,i=>`<g transform="translate(${34+i*42} 244)">${dp("M-9 0V-12h3V-1h2V-15h3V-1h2V-14h3V-1h2V-10h3V0z","#7fb2d9")}</g>`),
entretien:p=>dr(0,0,360,300,"#cfe0ee")+dr(0,210,360,90,"#8fa9c0")+rep(4,i=>dr(20+i*88,26,64,96,i%2?"#f0b91e":"#fff")+(i%2?dc(52+i*88,74,22,"#c22d25"):dp(`M${28+i*88} 114l24-60 24 60z`,"#23479a")))+pendule(180,168),
entretienAv:p=>table(254,"#23479a")+dr(60,236,60,18,"#fff")+dr(226,236,60,18,"#fff")+dp("M170 254l5-26h12l5 26z","#7fb2d9",'opacity=".8"'),
salle:p=>dr(0,0,360,300,"#5f6fa0")+dr(0,206,360,94,"#46557f")+dr(94,26,172,96,"#fff")+dt(108,54,"ORDRE DU JOUR","#262624",15)+rep(5,i=>dr(108,64+i*11,[130,96,118,84,60][i],6,i==2?"#c22d25":"#9c9b95"))+pendule(312,58,1)+rep(7,i=>`<g transform="translate(${12+i*56} 214)">${dc(0,-34,13,["#e8b28c","#8a5a3c","#f0c9a8","#c98d63"][i%4])}${dp("M-14-38C-14-54 14-54 14-38z",["#1e1512","#9b9b95","#b5651d","#3a2418"][(i*3)%4])}${dp("M-19 10V-8C-19-22 19-22 19-8V10z",["#c22d25","#197754","#f0b91e","#e9e8e4","#6a3f9c"][i%5])}</g>`),
salleAv:p=>table(252,"#a35a18")+rep(4,i=>dr(30+i*88,236,44,15,"#fff",`transform="rotate(${[-4,3,-2,5][i]} ${52+i*88} 243)"`)+dp(`M${88+i*88} 252v-18h9v18z`,"#7fb2d9",'opacity=".85"')),
piquet:p=>dr(0,0,360,300,"#0e1a3b")+dr(0,206,360,94,"#dfe6f0")+dr(60,40,240,166,"#26335c")+rep(12,i=>dr(78+(i%6)*36,56+(i/6|0)*40,22,24,(i*7)%5<3?"#f0b91e":"#17264f"))+rep(22,i=>dc((i*53)%360,-6,2.6,"#fff",`class="a1chute" style="animation-delay:${-i*.42}s;animation-duration:${6+i%4}s"`))+dl("M70 10V212M290 10V212","#8a4b12",6)+dp("M62 6H298L290 44H70z","#fff")+dt(86,34,"NUITS EN GRÈVE","#c22d25",22)+rep(6,i=>fig(["samira","ines","kevin","patrice","francoise","marthe"][i],24+i*62,238,.72,0,"dur")),
piquetAv:p=>`<g transform="translate(300 290)">${dp("M-26-34H26L20 0H-20z","#44443f")}${rep(3,i=>dc(-13+i*13,-18,4,"#f0b91e"))}<g class="flamme">${dp("M-22-34C-26-62-6-66-8-92 10-78 12-64 22-62 26-52 24-40 22-34z","#e0752d")}${dp("M-12-34C-14-50-2-54-2-70 8-60 14-50 12-34z","#f0b91e")}</g>${rep(4,i=>dc(0,-96,8+i*3,"#9c9b95",`class="a1fumee" style="animation-delay:${-i*.8}s"`))}</g>`,
nuit:p=>dr(0,0,360,300,"#101a3a")+dp("M110 40H250L360 300H0z","#6f7fae")+dp("M110 40H250V170H110z","#0a1230")+rep(3,i=>dp(`M${96-i*36} ${86+i*22}V${196+i*34}L${66-i*36} ${214+i*40}V${70+i*14}z`,i==1?"#f0b91e":"#2a3a6c",i==1?'class="lampe"':"")+dp(`M${264+i*36} ${86+i*22}V${196+i*34}L${294+i*36} ${214+i*40}V${70+i*14}z`,i==0?"#f0b91e":"#2a3a6c",i==0?'class="lampe"':""))+dp("M60 200L200 300H20z","#f0b91e",'opacity=".14"')+dr(150,20,60,18,"#197754")+dt(158,34,"SORTIE","#fff",12)+dr(166,96,28,74,"#cfe0ee")+dc(182,112,9,"#fff"),
nuitAv:p=>`<g transform="translate(66 292)">${dr(-30,-52,60,40,"#e9e8e4")}${dr(-30,-58,60,8,"#9c9b95")}${rep(3,i=>dr(-24+i*18,-70,10,14,["#c22d25","#fff","#7fb2d9"][i]))}${dc(-22,-6,6,"#262624")}${dc(22,-6,6,"#262624")}</g>`,
finances:p=>dr(0,0,360,300,"#262624")+dr(0,210,360,90,"#1b1b1a")+dr(40,30,280,140,"#0a1536",'stroke="#55554f" stroke-width="6"')+rep(9,i=>dr(58+i*28,160-[40,52,48,66,72,84,90,104,112][i],18,[40,52,48,66,72,84,90,104,112][i],i>5?"#c22d25":"#197754",`class="a1barre" style="animation-delay:${i*.09}s"`))+dl("M52 86H308","#f0b91e",4,'stroke-dasharray="10 7"'),
financesAv:p=>table(256,"#55554f")+dr(54,240,90,16,"#fff")+dr(60,234,90,8,"#e9e8e4")+dr(236,222,52,34,"#262624")+rep(6,i=>dr(242+(i%3)*14,230+(i/3|0)*11,10,7,"#f0b91e")),
pot:p=>dr(0,0,360,300,"#f0b91e")+dr(0,212,360,88,"#d9a514")+rep(12,i=>dp(`M${i*32-6} ${24+Math.sin(i)*8}h26l-13 26z`,["#c22d25","#23479a","#fff","#197754"][i%4],'class="a1vent"'))+dl("M-6 24Q180 50 366 22","#262624",2)+rep(6,i=>fig(["bernard","victor","kevin","ines","odile","patrice"][i],20+i*64,236,.72,0,"gai"))+rep(14,i=>dr((i*47)%350,-8,7,10,["#c22d25","#23479a","#fff","#197754"][i%4],`class="a1chute" style="animation-delay:${-i*.5}s;animation-duration:${4+i%3}s"`)),
potAv:p=>table(254,"#e9e8e4")+`<g transform="translate(76 254)">${dr(-34,-26,68,26,"#f2a7c0")}${dr(-34,-32,68,8,"#fff")}${rep(3,i=>dr(-18+i*16,-46,4,14,"#23479a")+dp(`M${-16+i*16}-46q-5-7 0-13 5 6 0 13z`,"#e0752d",'class="flamme"'))}</g>`+rep(5,i=>dp(`M${220+i*24} 254l-3-20h16l-3 20z`,["#c22d25","#fff","#23479a","#197754","#e0752d"][i]))};
function decorA(sc,q,parle){
  const p={w:N.w,neige:sc.neige},a=q&&q[0],noms=[...new Set(nd().q.map(z=>z[0]).filter(Boolean))],autres=noms.filter(k=>k!=a).slice(0,2);
  return`<svg class="a1scene" viewBox="0 0 360 300" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><g class="a1fond">${LIEUX[sc.l](p)}</g>${sc.l=="piquet"||sc.l=="pot"?"":autres.map((k,i)=>`<g>${fig(k,a?(i?272:88):(autres.length<2?180:i?238:122),a?262:286,a?1.15:1.5,0,HUM[k]||"neutre")}</g>`).join("")}${a?`<g class="a1vient">${fig(a,180,286,1.72,parle,q[2])}</g>`:""}<g class="a1avant">${LIEUX[sc.l+"Av"]?.(p)||""}</g></svg>`;
}
const nd=()=>S[N.sc].n[N.nd],lignes=()=>nd().q.filter(q=>q[3]?cond(q[3]):1);
/* ---------- barres du haut */
const barreH=()=>`<div class="a1haut"><div class="a1sem">${N.libre?`<span>${N.mo>12?"Fin":N.an>1?"An "+N.an:"Mois"}</span>${Math.min(12,N.mo)}`:`<span>Semaine</span>${Math.min(12,N.w)}`}</div><div class="a1jg">${Object.keys(JG).map(k=>`<div role="img" aria-label="${JG[k][0]} : ${Math.round(niv(k))} sur 100" class="${bouge[k]?bouge[k]>0?"plus":"moins":""}"><i style="height:${niv(k)}%;background:${JG[k][1]}"></i><span>${JG[k][0]}</span></div>`).join("")}</div><button data-a="menu" aria-label="Quitter la partie">✕</button></div>`;
const P0=()=>$("a1"),pose=(t,cl)=>{P0().className="a1 "+cl;P0().innerHTML=t};
/* ---------- écrans */
function accueil(){
  ecr="accueil";N=N||lit1();secours();musStop();const f=E.z_an;
  pose(`<div class="a1titre">${`<svg class="a1affiche" viewBox="0 0 360 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${dr(0,0,360,300,"#23479a")}${dc(276,86,64,"#f0b91e",'class="a1sol"')}${dp("M-20 300V190H60V120H150V160H210V84H300V200H380V300z","#d2d1cc")}${rep(20,i=>dr([72,96,120,222,246,270][i%6],[134,158,182,206][i/6|0]||230,12,14,"#f0b91e",`class="led" style="animation-delay:${i*.31}s;animation-duration:3s"`))}${fig("josiane",92,300,1,0,"neutre")}${fig("nadia",150,306,1.12,0,"dur")}${fig("samira",212,304,1.08,0,"las")}${fig("marthe",270,300,1,0,"gai")}</svg>`}<div class="a1txt"><h1>Année 1</h1><p>Vous prenez votre premier poste aux ressources humaines de l'hôpital de Port-Clair. Tout le monde se souviendra de ce que vous avez fait.</p>
  ${N?`<button class="bt a1go" data-a="reprend">Reprendre : ${N.libre?nomP(N).toLowerCase():`semaine ${Math.min(12,N.w)}`}</button>`:""}<div class="a1modes"><button data-a="tuto" class="a1tb0"><strong>Apprendre à jouer</strong><span>Un mois guidé, pas à pas</span></button>${avantT()?`<button data-a="tavant"><strong>Reprendre ma partie</strong><span>Celle que vous aviez avant le tutoriel</span></button>`:""}<button data-a="neuf"><strong>Le trimestre</strong><span>Douze tours, un par semaine. Gestion et histoire</span></button><button data-a="libre"><strong>L'année entière</strong><span>Douze tours, un par mois. Puis les années suivantes</span></button></div>${listeP()}
  ${f?`<p class="a1rec">Dernier trimestre : ${f.s} sur 100, ${f.fins.length} issue${f.fins.length>1?"s":""} découverte${f.fins.length>1?"s":""} sur ${NBFIN}</p>`:""}${E.z_al?`<p class="a1rec">Meilleure année : ${E.z_al.mx} sur 100, ${E.z_al.w} semaines tenues</p>`:""}
  <p class="a1pt">Hôpital, personnages et événements inventés. Règles de droit vérifiées en décembre 2026.</p></div></div>`,"nu");
}
function titreS(){ // la semaine s'annonce
  ecr="titre";N.vue="titre";garde();const s=S[scene(N.w)],c=["#c22d25","#23479a","#f0b91e","#197754"][N.w%4],t=c=="#f0b91e"?"#262624":"#fff";musique(s.th,s.u||.12);
  pose(`<button class="a1carton" data-a="suite" style="--c:${c};--t:${t}"><span class="a1n">${N.w}</span><span class="a1tt">${h(s.t)}</span><i class="a1f f${N.w%3}"></i></button>`,"nu");bruit("page");
  clearTimeout(minut);minut=setTimeout(()=>ecr=="titre"&&apresTitre(),calmeA()?1200:2300);
}
function apresTitre(){
  clearTimeout(minut);if(a1m("promesse")&&N.U.ger.o>=48&&N.w>=9)memo("tenu");
  const L=ECHO.filter(e=>e[0]==N.w&&a1m(e[1])&&!(e[6]&&a1m(e[6])));N.ech=L.map(e=>ECHO.indexOf(e));if(QZ[N.w])N.ech.push(-1);echo();
}
function echo(){
  if(!N.ech.length){N.sc=scene(N.w);N.nd="a";N.i=0;return joue()}
  N.vue="echo";ecr="echo";garde();const k=N.ech[0];
  if(k<0){const q=QZ[N.w];
    return pose(`${barreH()}<svg class="a1scene" viewBox="0 0 360 300" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><g class="a1fond">${LIEUX.bureau({w:N.w})}</g><g class="a1vient">${fig("josiane",180,286,1.72,1,"gai")}</g>${LIEUX.bureauAv({})}</svg><div class="a1bas"><p class="a1qui">Josiane Pellerin</p><p class="a1rep">${mots(q[0])}</p><div class="a1choix">${q[1].map((o,i)=>`<button data-qz="${i}">${h(o)}</button>`).join("")}</div></div>`,"jeu")}
  const e=ECHO[k];if(N.ef!==k){N.ef=k;effet(e[5]);garde()}
  pose(`${barreH()}<svg class="a1scene" viewBox="0 0 360 300" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${dr(0,0,360,300,"#152a63")}${rep(4,i=>dc(180,150,60+i*44,"none",`stroke="#fff" stroke-width="4" class="son" style="animation-delay:${i*.35}s"`))}<g class="a1vient">${fig(e[2],180,300,1.9,1,e[4])}</g></svg><div class="a1bas" data-a="suite"><p class="a1qui">${PERS[e[2]][0]}</p><p class="a1rep">${mots(e[3])}</p>${signes(e[5])}<button class="a1ok" data-a="suite">Suite</button></div>`,"jeu");bruit(/-/.test(e[5])?"mal":"bien");
}
const signes=e=>e?`<div class="a1sig">${e.split(" ").map(z=>`<span style="background:${JG[z[0]][1]}">${JG[z[0]][0]} ${+z.slice(1)>0?"▲":"▼"}</span>`).join("")}</div>`:"";
let sigA="";
function joue(){
  const s=S[N.sc],n=nd(),L=lignes();N.vue="scene";ecr="scene";
  if(N.i==0&&!N.fx){N.fx=1;sigA=n.e||"";effet(n.e);memo(n.m);if(n.e)bruit(/-/.test(n.e)?"mal":"bien")}
  garde();
  if(N.i<L.length){const q=L[N.i];if(q[0])HUM[q[0]]=q[2];musique(s.th,tensionA());
    const sg=sigA;sigA="";
    return pose(`${barreH()}${decorA(s,q,1)}<div class="a1bas" data-a="suite">${q[0]?`<p class="a1qui">${PERS[q[0]][0]}<small>${PERS[q[0]][1]}</small></p>`:""}<p class="a1rep${q[0]?"":" recit"}">${mots(q[1])}</p>${signes(sg)}<button class="a1ok" data-a="suite">Suite</button></div>`,"jeu")}
  if(n.j)return mini(n.j);
  if(n.c)return pose(`${barreH()}${decorA(s,null,0)}<div class="a1bas"><div class="a1choix">${n.c.map((c,i)=>`<button data-c="${i}">${c.p?`<svg viewBox="-30 -140 60 62" aria-hidden="true">${fig(c.p,0,0,1,0,"neutre")}</svg>`:""}<span>${h(c.t)}</span></button>`).join("")}</div></div>`,"jeu");
  if(n.v)return va1(n.v);
  carnet();
}
const tensionA=()=>bn((S[N.sc].u||.12)+(48-Math.min(N.x.D,N.x.E,N.x.P))/140,0,1);
const va1=v=>{N.nd=v;N.i=0;N.fx=0;joue()};
function carnet(){ // ce que la scène apprend
  const k=S[N.sc].k;if(!N.car.includes(N.sc))N.car.push(N.sc);N.hist.push(N.sc+"."+N.nd);N.vue="carnet";ecr="carnet";garde();bruit("page");
  pose(`<div class="a1page"><div class="a1feuille"><svg viewBox="0 0 120 120" aria-hidden="true">${[dr(10,10,100,100,"#c22d25"),dc(60,60,52,"#23479a"),dp("M60 8L114 110H6z","#f0b91e")][N.w%3]}<text x="60" y="${N.w%3==2?88:76}" text-anchor="middle" font-family="Jost,sans-serif" font-weight="800" font-size="46" fill="${N.w%3==2?"#262624":"#fff"}">${N.car.length}</text></svg><h2>${h(k[0])}</h2><p>${h(k[1])}</p><p class="a1ref">${h(k[2])}</p></div><button class="bt a1go" data-a="suite">Organiser la semaine</button></div>`,"nu");
}
