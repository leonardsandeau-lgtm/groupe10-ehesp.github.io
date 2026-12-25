
{
const $=i=>document.getElementById(i),esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const FAM={fin:"Finances et performance",med:"Affaires médicales et recherche",rh:"Ressources humaines",str:"Stratégie et affaires générales",qua:"Qualité, usagers, juridique",ach:"Achats et logistique",ops:"Opérations, sites et pôles",num:"Systèmes d'information"};
const TYP={CHU:"CHU ou CHR",CH:"Centre hospitalier",PSY:"Santé mentale"};
const Q={
fin:["Quel est le résultat du budget principal sur trois ans ?","Où en est le plan global de financement pluriannuel, et l'ARS suit-elle l'établissement de près ?","Quelle est la situation de trésorerie ?","Comment les pôles participent-ils au dialogue de gestion ?"],
med:["Combien de postes médicaux sont vacants, et dans quelles spécialités ?","Quelle part de l'activité repose sur l'intérim médical ?","Comment travaillent ensemble la direction et le président de la CME ?","Quels projets de recherche ou d'équipes de territoire sont en cours ?"],
rh:["Quels sont les taux d'absentéisme et de rotation des soignants ?","Quel est le climat social, et quels accords sont en négociation ?","Combien de lits sont fermés faute de personnel ?","Quelle part du poste revient au dialogue social ?"],
str:["Quels projets doivent aboutir dans les deux ans ?","Où en est le projet d'établissement ?","Comment fonctionne le GHT au quotidien ?","Quel accès le poste donne-t-il au chef d'établissement ?"],
qua:["Quel est le dernier résultat de certification, et quand vient la prochaine visite ?","Quelle place la commission des usagers et les patients partenaires ont-ils dans les décisions ?","Comment les événements indésirables graves sont-ils analysés ?","Quels contentieux sont en cours ?"],
ach:["Quels gains d'achat sont attendus cette année ?","Comment la fonction achat du GHT est-elle organisée ?","Quels gros marchés arrivent à échéance ?","Quels travaux ou projets logistiques sont lancés ?"],
ops:["Quelle délégation de signature accompagne le poste ?","Quel est le rôle du directeur face au chef de pôle ?","Quelle présence sur site est attendue ?","Quelles décisions restent au siège ?"],
num:["Quel est le niveau de préparation aux cyberattaques ?","Où en est la convergence des systèmes d'information du GHT ?","Quelle équipe technique entoure le poste ?","Quels logiciels métiers vont changer ?"]};
const COMMUN=["Combien de directeurs adjoints sont partis en trois ans, et pourquoi ?","Comment se répartissent les gardes de direction ?"];
const TACHES=[["duels","Trancher 30 duels"],["suivre","Suivre au moins 10 postes"],["appels","Appeler trois directeurs adjoints déjà en poste dans une fonction qui vous attire"],["cv","Mettre à jour votre CV et une lettre de motivation"],["sept","Début septembre 2027 : lire l'avis au Journal officiel, puis guetter les additifs"],["cand","Dans les trois semaines : envoyer CV et lettre aux établissements et au CNG"],["entr","Avant début octobre : passer les entretiens"]];
const L=POSTES.filter(p=>FAM[p.f]),TEINTE={fin:["#23479a","#fff"],med:["#197754","#fff"],rh:["#c22d25","#fff"],str:["#6a3f9c","#fff"],qua:["#f0b91e","#262624"],ach:["#e0752d","#262624"],ops:["#7fb2d9","#262624"],num:["#55554f","#fff"]},teint=f=>`--c:${TEINTE[f][0]};--t:${TEINTE[f][1]};--deux:${TEINTE[f][0]}`,deux=p=>p.s?.[0]&&TEINTE[p.s[0]][0],teint2=(p,n=0)=>`--c:${TEINTE[p.f][0]};--t:${TEINTE[p.f][1]};--nb:${n?(p.s||[]).slice(0,2).length:0};--pr:${deux(p)?16:0}px;--deux:${deux(p)?`linear-gradient(90deg,${TEINTE[p.f][0]} calc(100% - 16px),${deux(p)} 0)`:TEINTE[p.f][0]}`,bandes=p=>(p.s||[]).slice(0,2).map((f,i,a)=>`<i class="bande" aria-hidden="true" style="right:${(a.length-1-i)*44}px;background:${TEINTE[f][0]}"></i>`).join(""),ID=Object.fromEntries(L.map(p=>[p.id,p])),REG=[...new Set(L.map(p=>p.r))];
const ETOILE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2h16v20l-8-6-8 6z"/></svg>';
Object.assign(VILLES,Object.fromEntries(L.filter(p=>p.x!=null&&!VILLES[p.v]).map(p=>[p.v,[p.x,p.y]])));

/* Stockage : un document par élément, dans l'espace privé de la personne */
const E={};let col=null,filtre={f:"",r:"",h:"",g:"",q:""},duel=null,M=null,rang=[],rang26=[],combien=40;
const local=()=>{try{localStorage.setItem("premier-poste",JSON.stringify(E))}catch{alerte("Enregistrement impossible sur cet appareil.")}};
const alerte=t=>{$("etat").textContent=t;$("etat").hidden=!t};
const file={};let attend=new Set();
const marque=(k,o)=>{o?attend.add(k):attend.delete(k);try{localStorage.setItem("premier-poste-attente",JSON.stringify([...attend]))}catch{}};
try{attend=new Set(JSON.parse(localStorage.getItem("premier-poste-attente")||"[]"))}catch{}
function ecrit(k,v){
  if(v===null)delete E[k];else E[k]=v;
  marque(k,1);local();if(!col)return;
  file[k]=(file[k]||Promise.resolve()).then(()=>v===null?col.doc(k).delete():col.doc(k).set(v)).then(()=>{marque(k,0);alerte("")},()=>alerte("Enregistrement impossible. Vos réponses restent sur cet appareil."));
}
const reg=()=>E.reglages||{},an=()=>+(reg().an||0),LA=()=>an()?L.filter(p=>p.an==an()):L;
const duels=()=>Object.keys(E).filter(k=>k.startsWith("d_")).map(k=>({k,...E[k]})).filter(d=>ID[d.a]&&ID[d.b]).sort((a,b)=>a.k<b.k?-1:1);
const poste=id=>E["p_"+id]||{};
const suivis=()=>L.filter(p=>poste(p.id).suivi);

/* Trains : durée la plus courte d'un mardi type, entre les 273 villes de l'appli */
const TK=new Map(TI.map((q,i)=>[q.join(),i])),A64="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_",NT=TI.length;
const trainIJ=(i,j)=>{if(i==null||j==null)return null;const k=(i*NT+j)*2;return TM[k]=="_"&&TM[k+1]=="_"?null:A64.indexOf(TM[k])*64+A64.indexOf(TM[k+1])};
const refV=()=>VILLES[reg().ville]||VILLES.Paris,minutes=p=>p.x==null?null:trainIJ(TK.get(refV().join()),TK.get(p.x+","+p.y)),aTrain=()=>refV()[0]<1050&&TK.has(refV().join()),hTrain=m=>duree(Math.max(5,Math.round(m/5)*5));
function calcule(){
  Modele.regle(REG,refV(),aTrain()?minutes:null);
  M=Modele.ajuste(duels().map(d=>({a:ID[d.a],b:ID[d.b],y:d.y})));
  rang=[...LA()].sort((a,b)=>M.score(b)-M.score(a));rang26=an()==2026?rang:L.filter(p=>p.an==2026).sort((a,b)=>M.score(b)-M.score(a));
}
const place=p=>rang.indexOf(p)+1,assez=()=>duels().length>=10;
const paris=()=>{const c=duels().filter(d=>d.c&&d.p!=null&&d.y!=.5);return{n:c.length,ok:c.filter(d=>(d.p>.5)==(d.y==1)).length}};

/* Duels */
function tire(){const D=duels(),t=Modele.paire(M,LA(),new Set(D.map(d=>[d.a,d.b].sort().join())),D.length);duel={a:t.p[0],b:t.p[1],c:t.c,p:D.length>=8?M.proba(...t.p):null}}
function vDuels(){
  if(!duel)tire();
  const h=(p,b)=>{b.setAttribute("style",teint2(p,1));b.innerHTML=`${bandes(p)}<span class="fcts">${[p.f,...p.s||[]].map(f=>FAM[f]).join(" + ")}</span><strong>${esc(p.i)}</strong><span>${esc(p.e)}</span><span>${esc(p.v)}${p.n==p.v?"":", "+esc(p.n)}, ${p.an}</span>`};
  h(duel.a,$("ta"));h(duel.b,$("tb"));$("an1").value=an()||"";
  const n=duels().length;$("cpt").textContent=n;$("undo").disabled=!n;
}
function fil(b){ // la couleur choisie file jusqu'au compteur
  if(!b||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  const a=b.getBoundingClientRect(),c=$("cpt").getBoundingClientRect(),x0=a.left+a.width/2,y0=a.top+a.height/2,x1=c.left+c.width/2,y1=c.top+c.height/2,s=document.createElementNS("http://www.w3.org/2000/svg","svg");
  s.setAttribute("class","filet");s.setAttribute("aria-hidden","true");const p=document.createElementNS(s.namespaceURI,"path");p.setAttribute("d",`M${a.left} ${y0}H${x0}V${y0+(y1-y0)*.5}H${x1}V${y1}`);p.setAttribute("stroke",getComputedStyle(b).backgroundColor);s.append(p);document.body.append(s);
  const l=p.getTotalLength();p.style.strokeDasharray=`${l*.5} ${l*2}`;p.animate([{strokeDashoffset:l*.5},{strokeDashoffset:-l}],{duration:620,easing:"ease-in-out",fill:"both"}).onfinish=()=>s.remove();
}
function tranche(y){
  if(y!=.5)fil(y?$("ta"):$("tb"));
  ecrit("d_"+String(Date.now()).padStart(14,"0"),{a:duel.a.id,b:duel.b.id,y,c:duel.c,p:duel.p});
  duel=null;calcule();vDuels();
  if(duels().length==10)location.hash="#profil";
}
$("ta").onclick=()=>tranche(1);$("tb").onclick=()=>tranche(0);$("egal").onclick=()=>tranche(.5);
$("undo").onclick=()=>{const d=duels().pop();if(!d)return;ecrit(d.k,null);calcule();duel={a:ID[d.a],b:ID[d.b],c:d.c,p:d.p};vDuels()};

/* Postes */
const carte=p=>{const s=!!poste(p.id).suivi,n=assez()?place(p)||"":"";return `<li class="poste" style="${teint2(p)}"><b>${n}</b><button class="ouvre" data-o="${p.id}"><strong>${esc(p.i)}</strong><span>${esc(p.e)}, ${esc(p.v)} (${p.d}), ${p.an}</span></button><button class="suit" data-s="${p.id}" aria-pressed="${s}" aria-label="Suivre ce poste">${ETOILE}</button></li>`};
const sansA=t=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const dedans=sauf=>(filtre.f=="suivis"?L:assez()?rang:LA()).filter(p=>(!filtre.g||p.g==2)&&(!filtre.q||sansA([p.v,p.n,p.e,p.i,p.r,FAM[p.f],ETAB[p.k].n].join(" ")).includes(filtre.q))&&(!filtre.f||(filtre.f=="suivis"?poste(p.id).suivi:p.f==filtre.f||p.s?.includes(filtre.f)))&&(!filtre.r||p.r==filtre.r)&&(sauf||!filtre.h||p.h==filtre.h||p.x!=null&&"v:"+p.v==filtre.h||cleOM(p)==filtre.h));
/* Carte en temps de train : chaque ville garde sa direction, son éloignement devient sa durée de trajet */
const ANNEAUX=FRANCE.slice(1,-1).split("ZM").map(a=>a.split("L").map(q=>q.split(" ").map(Number)));let CT=null,tt=0,animT=0;
function champ(){
  const R=refV(),i0=TK.get(R.join()),D=TI.map((q,j)=>({x:q[0],y:q[1],m:trainIJ(i0,j)})).filter(q=>q.m!=null&&q.x<1050),dist=q=>Math.hypot(q.x-R[0],q.y-R[1]);
  const s=D.reduce((a,q)=>a+dist(q),0)/D.reduce((a,q)=>a+q.m,0);
  const mini=(x,y,o)=>{let a=0,b=0;for(const q of D){if(q==o)continue;const d=(q.x-x)**2+(q.y-y)**2,w=1/(d+150)**1.6;a+=w*q.m;b+=w}return a/b};
  const pose=(x,y,m)=>{const d=Math.hypot(x-R[0],y-R[1])||1,k=m*s/d;return[R[0]+(x-R[0])*k,R[1]+(y-R[1])*k]};
  const B=ANNEAUX.map(a=>a.map(([x,y])=>x>1040?[x,y]:pose(x,y,mini(x,y)))),V=new Map(D.map(q=>[q.x+","+q.y,pose(q.x,q.y,q.m)]));
  const T=[...B.flat(),...V.values()],X=T.map(p=>p[0]),Y=T.map(p=>p[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y),z=Math.min(1120/(x1-x0),1050/(y1-y0)),f=([x,y])=>[585+(x-(x0+x1)/2)*z,535+(y-(y0+y1)/2)*z];
  const S=D.map(q=>[[q.x,q.y],f(pose(q.x,q.y,mini(q.x,q.y,q))),f(V.get(q.x+","+q.y))]);for(const[k,v]of V)V.set(k,f(v));
  return{S,B:B.map(a=>a.map(f)),c:f(R),h:60*s*z,va(x,y){const k=x+","+y;if(!V.has(k))V.set(k,x>1040?f([x,y]):f(pose(x,y,mini(x,y))));return V.get(k)}};
}
const OU=(p,h)=>{if(p.x==null)return[p.ox,p.oy];const x=h?p.hx:p.x,y=h?p.hy:p.y;if(!tt||!CT)return[x,y];const v=CT.va(x,y);return[x+(v[0]-x)*tt,y+(v[1]-y)*tt]};
function contour(){
  $("fond").setAttribute("d",!tt?FRANCE:ANNEAUX.map((a,i)=>"M"+a.map(([x,y],j)=>{const v=CT.B[i][j];return(x+(v[0]-x)*tt).toFixed(1)+" "+(y+(v[1]-y)*tt).toFixed(1)}).join("L")+"Z").join(""));
  // une langue de terre relie chaque ville à la côte déformée
  $("fond2").setAttribute("d",tt?CT.S.map(([o,a,b])=>`M${(o[0]+(a[0]-o[0])*tt).toFixed(1)} ${(o[1]+(a[1]-o[1])*tt).toFixed(1)}L${(o[0]+(b[0]-o[0])*tt).toFixed(1)} ${(o[1]+(b[1]-o[1])*tt).toFixed(1)}`).join(""):"");$("fond2").setAttribute("stroke-width",44*tt);
}
function bouleT(on){
  cancelAnimationFrame(animT);if(on)CT=champ();const a=tt,b=+on,t0=performance.now();$("tps").setAttribute("aria-pressed",on);$("tps").textContent=on?"Carte normale":"Temps de train";entiere();
  const fini=()=>{tt=b;contour();if(!on)CT=null;vPlan()};
  if(matchMedia("(prefers-reduced-motion:reduce)").matches)return fini();
  const pas=t=>{const e=Math.min(1,Math.max(0,(t-t0)/1100)),q=e<.5?4*e**3:1-(2-2*e)**3/2;tt=a+(b-a)*q;contour();vPlan();if(e<1)animT=requestAnimationFrame(pas);else fini()};animT=requestAnimationFrame(pas);
}
/* Carte : vue = coin haut gauche et facteur de zoom. Au-delà de 2,2, les agglomérations s'ouvrent ville par ville. */
const W0=1170,H0=1330,KM=14,vue={x:0,y:-20,k:1},lieu=k=>k.replace(/^(v:|o:\d+)/,""),cleOM=p=>p.x==null?"o:"+p.d+p.v:"";let anim=0,trame=0;
const borne=v=>{v.k=Math.min(KM,Math.max(1,v.k));v.x=Math.min(W0-W0/v.k,Math.max(0,v.x));v.y=Math.min(H0-20-H0/v.k,Math.max(-20,v.y));return v};
const redessine=()=>{trame||=requestAnimationFrame(()=>{trame=0;vPlan()})};
function va(c){
  cancelAnimationFrame(anim);borne(c);const d={...vue},t0=performance.now();
  if(matchMedia("(prefers-reduced-motion:reduce)").matches){Object.assign(vue,c);vPlan();return}
  const cx=v=>v.x+W0/v.k/2,cy=v=>v.y+H0/v.k/2;
  const pas=t=>{const e=Math.min(1,(t-t0)/260),q=e*(2-e),k=d.k*(c.k/d.k)**q,m=Math.abs(c.k-d.k)<.01?q:(1/k-1/d.k)/(1/c.k-1/d.k);
    Object.assign(vue,borne({k,x:cx(d)+(cx(c)-cx(d))*m-W0/k/2,y:cy(d)+(cy(c)-cy(d))*m-H0/k/2}));vPlan();if(e<1)anim=requestAnimationFrame(pas)};
  anim=requestAnimationFrame(pas);
}
const zoome=(f,x=vue.x+W0/vue.k/2,y=vue.y+H0/vue.k/2)=>{const k=Math.min(KM,Math.max(1,vue.k*f)),r=vue.k/k;va({k,x:x-(x-vue.x)*r,y:y-(y-vue.y)*r})};
function cadre(a){ // montre tous ces postes
  if(!a.length)return entiere();const Q=a.map(p=>OU(p)),X=Q.map(q=>q[0]),Y=Q.map(q=>q[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y);
  const k=Math.min(9,W0/((x1-x0)*1.45+30),H0/((y1-y0)*1.45+30));va({k,x:(x0+x1)/2-W0/k/2,y:(y0+y1)/2-H0/k/2});
}
function vPlan(){
  const svg=$("plan"),k=vue.k,larg=Math.max(280,Math.min(svg.clientWidth||366,(svg.clientHeight||350)*W0/H0)),u=W0/larg/k,ouvert=k>=2.2,m={};
  if(!$("fond").getAttribute("d")){contour();$("om").innerHTML=`<path d="M-600 1096H1800V1400H-600Z" fill="#1b3a80"/>`+OUTREMER.map(o=>`<path d="${o.p}" fill="#f6f6f3"/><text x="${o.x}" y="${o.y}" fill="#fff">${o.n}</text>`).join("");$("fond").setAttribute("fill","#f6f6f3");$("fond").setAttribute("stroke","#c9ced9")}
  $("fond").setAttribute("stroke-width",1*u);$("om").setAttribute("font-size",Math.min(32,12.5*u));$("tps").hidden=!aTrain();$("cercles").innerHTML=tt>.02&&CT?[1,2,3,4,5,6,7,8,9,10,11,12].filter(h=>CT.h>60||h%2==0).map(h=>`<circle cx="${CT.c[0]}" cy="${CT.c[1]}" r="${CT.h*h*tt}" fill="none" stroke="#23479a" stroke-opacity=".45" stroke-width="${2.2*u}"/><text x="${CT.c[0]}" y="${CT.c[1]-CT.h*h*tt}" fill="#23479a" stroke="#f6f6f3" paint-order="stroke" stroke-width="${5*u}" font-size="${13*u}">${CT.c[1]-CT.h*h>-5?h+" h":""}</text>`).join(""):"";svg.setAttribute("viewBox",[vue.x,vue.y,W0/k,H0/k].join(" "));svg.style.touchAction=k>1.01?"none":"pan-y";
  dedans(1).forEach(p=>(m[cleOM(p)||(ouvert?"v:"+p.v:p.h)]??=[]).push(p));
  const g=Object.entries(m).map(([h,a])=>{const p=a[0],om=p.x==null,z=OU(p,!ouvert),gr=om||p.g==2&&(!ouvert||p.v==p.h),fs=new Set(a.map(x=>x.f));return{h,c:fs.size==1?TEINTE[p.f]:["#262624","#fff"],n:a.length,gr,om,c2:a.length==1&&deux(p),x:z[0],y:z[1],on:filtre.h==h||filtre.h==p.h||!ouvert&&a.some(q=>"v:"+q.v==filtre.h)}});
  const dense=!ouvert&&g.length>70;g.forEach(q=>q.R=(q.gr?(dense?11:13)+Math.min(9,Math.sqrt(q.n)*(dense?1.4:2.4)):dense?4+Math.min(3,q.n*.7):q.n>1?11:7)*(ouvert?1.15:1)*(q.om&&!ouvert?.78:1)*u);
  g.sort((a,b)=>b.gr-a.gr||b.n-a.n||a.x-b.x);
  const pris=g.filter(q=>q.gr||ouvert).map(q=>[q.x-q.R,q.y-q.R,q.x+q.R,q.y+q.R]),T=14*u;
  g.forEach(q=>{if(!(q.gr&&!q.om||ouvert||q.on))return;const t=lieu(q.h),L=t.length*7.6*u,e=q.R+3*u;
    for(const[x,y]of[[q.x-L/2,q.y+e],[q.x-L/2,q.y-e-T],[q.x+e,q.y-T/2],[q.x-e-L,q.y-T/2]]){const z=[x,y,x+L,y+T];
      if(pris.some(p=>p[0]<z[2]&&p[2]>z[0]&&p[1]<z[3]&&p[3]>z[1]))continue;pris.push(z);q.t=[x+L/2,y+T/2,t];break}});
  $("pts").innerHTML=[...g].reverse().map(q=>`<g data-h="${esc(q.h)}" data-x="${q.x}" data-y="${q.y}" data-r="${q.R}" tabindex="0" role="button" aria-label="${esc(lieu(q.h))}, ${q.n} poste${q.n>1?"s":""}" class="${q.on?"on":""}"><circle cx="${q.x}" cy="${q.y}" r="${q.R}" fill="${q.c[0]}" stroke="${q.on?"#f0b91e":"#f6f6f3"}" stroke-width="${(q.on?5:1.5)*u}"/>${q.c2?`<path d="M${q.x} ${q.y-q.R}A${q.R} ${q.R} 0 0 1 ${q.x} ${q.y+q.R}Z" fill="${q.c2}"/>`:""}${(q.gr||q.n>1&&!dense)&&!q.c2?`<text x="${q.x}" y="${q.y}" fill="${q.c[1]}" font-size="${(q.gr?17:13)*u}">${q.n}</text>`:""}</g>`).join("")
    +g.filter(q=>q.t).map(q=>`<text x="${q.t[0]}" y="${q.t[1]}" fill="#262624" stroke="#f6f6f3" stroke-width="${4*u}" paint-order="stroke" font-size="${14*u}">${esc(q.t[2])}</text>`).join("");
  $("zm").disabled=k<=1.01;$("zp").disabled=k>=KM-.01;$("tout").hidden=k<=1.01&&!filtre.h;
}
function vPostes(){
  const a=dedans();
  $("fv").value=filtre.g;$("ff").value=filtre.f;$("fr").value=filtre.r;for(const i of["fv","ff","fr"])$(i).classList.toggle("actif",!!$(i).value);
  $("ou").textContent=`${a.length} poste${a.length>1?"s":""}${filtre.h?" à "+lieu(filtre.h)+(!/^[vo]:/.test(filtre.h)&&a.some(p=>p.v!=p.h)?" et alentour":""):""}`;
  vPlan();
  $("lp").innerHTML=a.slice(0,combien).map(carte).join("")||"<li>Aucun poste ici. Élargissez les filtres.</li>";$("encore").hidden=a.length<=combien;
  $("an2").value=an()||"";$("an2").classList.toggle("actif",!!an());
}
const choisit=h=>{
  filtre.h=filtre.h==h?"":h;vPostes();if(!filtre.h)return;
  const a=dedans();if(!/^[vo]:/.test(h)&&new Set(a.map(p=>p.v)).size>1)cadre(a);
};
const doigts=new Map();let geste=null,bouge=false,dernier=0;
const monde=(x,y)=>new DOMPoint(x,y).matrixTransform($("plan").getScreenCTM().inverse());
const mesure=()=>{const d=[...doigts.values()],x=d.reduce((s,p)=>s+p.x,0)/d.length,y=d.reduce((s,p)=>s+p.y,0)/d.length;return{x,y,e:d.length>1?Math.hypot(d[0].x-d[1].x,d[0].y-d[1].y):0}};
{const P=$("plan");
P.onpointerdown=e=>{if(!doigts.size)bouge=false;cancelAnimationFrame(anim);doigts.set(e.pointerId,{x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY});geste=mesure()};
P.onpointermove=e=>{const d=doigts.get(e.pointerId);if(!d)return;d.x=e.clientX;d.y=e.clientY;
  if(Math.hypot(d.x-d.x0,d.y-d.y0)>8||doigts.size>1){if(!bouge){bouge=true;try{P.setPointerCapture(e.pointerId)}catch{}}}
  if(!bouge||doigts.size<2&&vue.k<=1.01){geste=mesure();return}
  const n=mesure(),a=monde(geste.x,geste.y),b=monde(n.x,n.y),k=doigts.size>1&&geste.e?Math.min(KM,Math.max(1,vue.k*n.e/geste.e)):vue.k,f=vue.k/k;
  // le point tenu sous les doigts reste sous les doigts
  Object.assign(vue,borne({k,x:a.x-(b.x-vue.x)*f,y:a.y-(b.y-vue.y)*f}));$("plan").setAttribute("viewBox",[vue.x,vue.y,W0/k,H0/k].join(" "));geste=n;redessine()};
const fin=e=>{doigts.delete(e.pointerId);if(doigts.size)geste=mesure()};P.onpointerup=P.onpointercancel=fin;
P.addEventListener("pointerleave",e=>{if(e.pointerType=="mouse"&&!P.hasPointerCapture(e.pointerId))fin(e)});
P.addEventListener("touchmove",e=>{if(e.cancelable&&(e.touches.length>1||vue.k>1.01))e.preventDefault()},{passive:false});
P.addEventListener("gesturestart",e=>e.preventDefault());
P.addEventListener("wheel",e=>{if(!e.ctrlKey)return;e.preventDefault();const p=monde(e.clientX,e.clientY),k=Math.min(KM,Math.max(1,vue.k*Math.exp(-e.deltaY/120))),f=vue.k/k;Object.assign(vue,borne({k,x:p.x-(p.x-vue.x)*f,y:p.y-(p.y-vue.y)*f}));redessine()},{passive:false});
P.onclick=e=>{if(bouge){bouge=false;return}
  const p=monde(e.clientX,e.clientY),ech=P.getScreenCTM().a;let q=null,d=26/ech;
  P.querySelectorAll("[data-h]").forEach(g=>{const z=Math.hypot(g.dataset.x-p.x,g.dataset.y-p.y)-g.dataset.r*.6;if(z<d){d=z;q=g.dataset.h}});
  const t=performance.now();if(q){dernier=0;return choisit(q)}
  if(t-dernier<350){dernier=0;zoome(2.2,p.x,p.y)}else dernier=t};
P.onkeydown=e=>{const g=e.target.closest("[data-h]");if(g&&(e.key=="Enter"||e.key==" ")){e.preventDefault();choisit(g.dataset.h)}}}
addEventListener("resize",()=>{if(!$("postes").hidden)redessine()});
$("zp").onclick=()=>zoome(1.9);$("zm").onclick=()=>zoome(1/1.9);
const entiere=()=>va({x:0,y:-20,k:1});$("tps").onclick=()=>{filtre.h="";vPostes();bouleT(!CT)};
$("tout").onclick=()=>{filtre.h="";vPostes();entiere()};
const remetT=()=>{if(CT){CT=null;tt=0;contour();$("tps").setAttribute("aria-pressed",false);$("tps").textContent="Temps de train"}};
const annees=e=>{ecrit("reglages",{...reg(),an:+e.target.value});filtre.h="";duel=null;calcule();rendu()};
for(const i of["an1","an2"]){$(i).innerHTML=`<option value="">${"Années"}</option>`+[2026,2025,2024,2023,2022,2021,2020,2019].map(a=>`<option>${a}</option>`).join("");$(i).onchange=annees}
$("q").oninput=e=>{filtre.q=sansA(e.target.value.trim());filtre.h="";combien=40;vPostes()};$("encore").onclick=()=>{combien+=40;vPostes()};
$("fv").onchange=e=>{filtre.g=e.target.value;filtre.h="";vPostes()};
$("ff").innerHTML=`<option value="">Fonction</option><option value="suivis">Mes postes suivis</option>`+Object.entries(FAM).map(([k,v])=>`<option value="${k}">${v}</option>`).join("");
$("fr").innerHTML=`<option value="">Région</option>`+[...REG].sort((a,b)=>a.localeCompare(b,"fr")).map(r=>`<option>${esc(r)}</option>`).join("");
$("ff").onchange=e=>{filtre.f=e.target.value;filtre.h="";vPostes()};$("fr").onchange=e=>{filtre.r=e.target.value;filtre.h="";vPostes();filtre.r?cadre(dedans()):entiere()};
const bascule=id=>ecrit("p_"+id,{...poste(id),suivi:!poste(id).suivi});
document.addEventListener("click",e=>{
  const s=e.target.closest("[data-s]"),o=e.target.closest("[data-o]"),h=e.target.closest("[data-e]");
  if((o||h)&&fermeAvant)fermeAvant();
  if(h)return ficheE(h.dataset.e);
  if(s){bascule(s.dataset.s);s.setAttribute("aria-pressed",!!poste(s.dataset.s).suivi)}
  else if(o)fiche(ID[o.dataset.o]);
});
let attente=null;
const SRC={2026:'Poste offert, <a href="https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054791501">avis du 3 septembre 2026</a>.',2025:'Poste pourvu au 1er janvier 2026. <a href="https://www.cng.sante.fr/documents/edh-2024-2025postes-affectations">Le document du CNG</a> dit qui l\'occupe.',2024:'Poste pourvu au 1er janvier 2025. <a href="https://www.cng.sante.fr/documents/titularisations-affectations-edh-2023-2024">Le document du CNG</a> dit qui l\'occupait.',2023:'Poste offert, <a href="https://www.cng.sante.fr/sites/default/files/media/2023-09/SPRN2323488V_JORF%20n%C2%B00203_Texte%20n%C2%B0%2073_Pub%20EDH%2002-09-23.pdf">avis du 2 septembre 2023</a>.',2022:'Poste offert, <a href="https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000046249463">avis du 2 septembre 2022</a>.',2021:'Poste offert, <a href="https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000044011751">avis du 2 septembre 2021</a>.',2020:'Poste offert, <a href="https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000042297525">avis de 2020</a>.',2019:'Poste offert, <a href="https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000039017350">avis du 3 septembre 2019</a>.'};
const ligneP=a=>`<li class="ligne" style="${teint2(a)}"><button data-o="${a.id}"><b>${a.an}</b><span>${esc(a.i)}</span></button></li>`;
/* Dessins des fiches : un trajet en train et un hôpital construit d'après ses données */
const calme=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
function trajet(rv,p,m){
  const c=TEINTE[p.f][0]=="#23479a"?"#f0b91e":TEINTE[p.f][0],mont=[...Array(9)].map((_,i)=>`<path d="M${i*95-60} 176l${60+i%3*14} ${-(46+(i*37)%50)}l${60+i%3*14} ${46+(i*37)%50}z" fill="${i%2?"#2f55ad":"#1b3a80"}"/>`).join("");
  return`<svg class="trajet" id="trajet" viewBox="0 0 640 262" data-m="${m}" role="img" aria-label="${hTrain(m)} de train entre ${esc(rv)} et ${esc(p.v)}"><path d="M0 0H640V262H0Z" fill="#23479a"/><circle cx="548" cy="58" r="34" fill="#f0b91e"/><g id="tmont">${mont}</g><path d="M0 176H640V262H0Z" fill="#262624"/>
  <path d="M46 186H594" stroke="#55554f" stroke-width="12"/><path id="tvoie" d="M46 186H594" stroke="${c}" stroke-width="12" stroke-dasharray="548" stroke-dashoffset="0"/><path d="M34 174h24v24h-24z" fill="#c22d25"/><circle cx="594" cy="186" r="14" fill="#f0b91e"/>
  <text id="tmin" x="34" y="82" fill="#fff" font-size="64">${hTrain(m)}</text>
  <text x="34" y="234" fill="#fff" font-size="24">${esc(rv)}</text><text x="606" y="234" fill="#fff" font-size="24" text-anchor="end">${esc(p.v)}</text>
  <g id="ttrain" transform="translate(470 0)"><path d="M0 142h92q26 4 34 30v8H0z" fill="#fff"/><path d="M0 164h124l2 8v4H0z" fill="${c}"/>${[8,28,48,68].map(x=>`<path d="M${x} 149h13v10h-13z" fill="#23479a"/>`).join("")}<path d="M93 149h7q10 2 15 10h-22z" fill="#262624"/></g></svg>`;
}
function animeT(){
  const s=$("trajet");if(!s||calme())return;const m=+s.dataset.m,t0=performance.now(),D=900+Math.min(1500,m*3.5),v=$("tvoie"),tr=$("ttrain"),tx=$("tmin"),mo=$("tmont");
  const pas=t=>{if(!s.isConnected)return;const e=Math.min(1,Math.max(0,(t-t0)/D)),q=e<.5?2*e*e:1-(2-2*e)**2/2;v.setAttribute("stroke-dashoffset",548*(1-q));tr.setAttribute("transform",`translate(${46+424*q} ${e<1?Math.sin(t/38)*.8:0})`);mo.setAttribute("transform",`translate(${-50*q} 0)`);tx.textContent=e<1?duree(Math.round(m*q/5)*5):hTrain(m);if(e<1)requestAnimationFrame(pas)};pas(t0);
}
const ACT=[["urgences","Urgences","#c22d25","#fff",1],["obstétrique","Maternité","#f2a7c0","#262624",1.4],["chirurgie","Chirurgie","#197754","#fff",2],["soins critiques","Soins critiques","#6a3f9c","#fff",1.4],["traitement du cancer","Cancer","#e0752d","#262624",1.7],["dialyse","Dialyse","#4fae88","#262624",1],["psychiatrie","Psychiatrie","#7fb2d9","#262624",1],["réadaptation","Réadaptation","#f0b91e","#262624",1.2],["longue durée","Longue durée","#9c9b95","#262624",1],["domicile","À domicile","#d2d1cc","#262624",.7]];
const ombre=(h,k)=>"#"+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*k).toString(16).padStart(2,"0")).join("");
function batir(h){ // une fenêtre éclairée pour dix lits, un bâtiment par activité autorisée
  if(!h.at)return"";const A=ACT.filter(a=>h.at.toLowerCase().includes(a[0])),U=17,I=(x,y,z=0)=>[320+(x-y)*U*.9,150+(x+y)*U*.46-z*U],P=a=>a.map(q=>I(...q).map(v=>v.toFixed(1)).join(" ")).join("L");
  const cube=(x,y,w,d,z,c)=>`<path d="M${P([[x,y+d,0],[x+w,y+d,0],[x+w,y+d,z],[x,y+d,z]])}Z" fill="${ombre(c,.86)}"/><path d="M${P([[x+w,y,0],[x+w,y+d,0],[x+w,y+d,z],[x+w,y,z]])}Z" fill="${ombre(c,.7)}"/><path d="M${P([[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z]])}Z" fill="${c}"/>`;
  const arbre=(x,y)=>{const[a,b]=I(x,y);return`<g class="mont"><path d="M${a-2} ${b}h4v-9h-4z" fill="#6b4a2f"/><circle cx="${a}" cy="${b-17}" r="11" fill="#197754"/></g>`};
  let o="";const G=[];
  const n=h.l?Math.max(1,Math.round(h.l/10)):0,et=n?Math.max(1,Math.ceil(n/12)):0;
  if(n){const H=et*1.05+.5;let f="",k=0;for(let e=0;e<et;e++)for(let i=0;i<12;i++){const l=k++<n,z=.45+e*1.05,a=(i%6)*.95+.3,b=a+.55,c=l?"#f0b91e":"#8f8e88";
      f+=i<6?`<path d="M${P([[a,6,z],[b,6,z],[b,6,z+.6],[a,6,z+.6]])}Z" fill="${c}"/>`:`<path d="M${P([[6,6-a,z],[6,6-b,z],[6,6-b,z+.6],[6,6-a,z+.6]])}Z" fill="${l?"#d9a514":"#74736d"}"/>`}
    G.push([0,`<g class="mont">${cube(0,0,6,6,H,"#e9e8e4")}${f}</g>`])}
  const S=n?[[.2,7.4],[3.9,7.4],[7.4,.2],[7.4,3.9],[7.4,7.4],[.2,11],[11,.2],[3.9,11],[11,3.9],[11,7.4]]:[[1,1],[6,1],[1,6],[6,6],[11,1],[1,11],[11,6],[6,11],[11,11],[14,1]];
  A.forEach((a,i)=>{const[x,y]=S[i];G.push([x+y,`<g class="mont" data-b="${i}">${cube(x,y,3,3,a[4]*1.3,a[2])}${a[0]=="urgences"?`<path d="M${P([[x+1.2,y+3,0],[x+1.8,y+3,0],[x+1.8,y+3,1],[x+1.2,y+3,1]])}Z" fill="#fff"/>`:""}</g>`])});
  if(!n)[[4.6,4.6],[4.8,2],[2,4.8],[9.6,4.6],[4.6,9.6]].forEach(q=>G.push([q[0]+q[1],arbre(...q)]));
  G.push([19.5,arbre(-1.2,13)],[13,arbre(14.5,-1.2)]);
  G.sort((a,b)=>a[0]-b[0]);
  const z0=n?et*1.05*U:20,haut=Math.min(0,150-z0-34),amb=A.some(a=>a[0]=="urgences")&&n;
  o=`<svg class="batir" id="batir" viewBox="20 ${haut.toFixed(0)} 600 ${(440-haut).toFixed(0)}" role="img" aria-label="Dessin de l'hôpital : ${h.l?h.l+" lits, ":""}${esc(h.at)}"><path d="M0 ${haut-20}H640V460H0Z" fill="#dfe8f3"/><path d="M${P([[-3,-3],[16.5,-3],[16.5,16.5],[-3,16.5]])}Z" fill="#b7cfa6"/>${amb?`<path d="M${P([[-3,14.6],[16.5,14.6],[16.5,16],[-3,16]])}Z" fill="#8f8e88"/>`:""}${G.map(g=>g[1]).join("")}${amb?`<g id="amb"><path d="M-24 -8l24 12v-16l-24-12z" fill="#fff"/><path d="M0 4l12-6v-12l-12-2z" fill="#d2d1cc"/><path d="M-24 -20l12-6l24 12l-12 2z" fill="#f6f6f3"/><path d="M-20 -8l14 7v-4l-14-7z" fill="#c22d25"/></g>`:""}</svg>`;
  return o+`${n?`<p>Une fenêtre éclairée pour dix lits. Touchez une activité pour la situer.</p>`:""}<div class="act">${A.map((a,i)=>`<button data-act="${i}" style="--c:${a[2]};--t:${a[3]}">${a[1]}</button>`).join("")}</div><div style="height:16px"></div>`;
}
function animeB(){
  const s=$("batir");if(!s)return;const G=[...s.querySelectorAll(".mont")];G.forEach(g=>{g.style.transformBox="fill-box";g.style.transformOrigin="50% 100%"});
  const saut=i=>{const g=s.querySelector(`[data-b="${i}"]`);if(!g)return;s.querySelectorAll("[data-b]").forEach(x=>x.style.opacity=x==g?1:.35);clearTimeout(s.t);s.t=setTimeout(()=>s.querySelectorAll("[data-b]").forEach(x=>x.style.opacity=1),1600);if(!calme())g.animate([{transform:"none"},{transform:"translateY(-26px)"},{transform:"none"},{transform:"translateY(-10px)"},{transform:"none"}],{duration:700,easing:"ease-out"})};
  $("fiche").querySelectorAll("[data-act]").forEach(b=>b.onclick=()=>{saut(b.dataset.act);s.scrollIntoView({block:"nearest",behavior:calme()?"auto":"smooth"})});s.querySelectorAll("[data-b]").forEach(g=>g.onclick=()=>saut(g.dataset.b));
  const a=$("amb"),U=17,at=x=>`translate(${320+(x-15.3)*U*.9}px,${150+(x+15.3)*U*.46}px)`;if(a)a.style.transform=at(2.5);
  if(calme())return;
  G.forEach((g,i)=>g.animate([{transform:"scaleY(0)"},{transform:"scaleY(1.06)",offset:.75},{transform:"scaleY(1)"}],{duration:520,delay:80+i*85,easing:"ease-out",fill:"backwards"}));
  if(a)a.animate([{transform:at(16)},{transform:at(2.5)}],{duration:1900,delay:400,easing:"ease-out",fill:"backwards"});
}
const avisP=h=>h.st?`<h3>L'avis des patients</h3><div class="avis"><div style="--c:${h.st[0]>=h.st[1]?"#197754":"#c22d25"};--w:${h.st[0]}%"><i></i><span style="color:#fff">Cet hôpital<b>${String(h.st[0]).replace(".",",")}</b></span></div><div style="--c:#55554f;--w:${h.st[1]}%"><i></i><span style="color:#fff">France<b>${String(h.st[1]).replace(".",",")}</b></span></div></div><p style="margin-top:8px">Note sur 100 des patients hospitalisés plus de 48 heures${h.sy?`, ${h.sy}`:""}.${h.rc?` ${Math.round(h.rc)} % recommandent certainement l'hôpital.`:""}</p>`:"";
const voisins=(h,k)=>{const V=h.g?Object.entries(ETAB).filter(([q,e])=>q!=k&&e.g==h.g):[];return V.length?`<h3>Dans le même GHT</h3><div class="voisins">${V.map(([q,e])=>`<button data-e="${esc(q)}">${esc(e.n)}</button>`).join("")}</div>`:""};

/* Fiche d'hôpital */
function ficheE(k){
  const h=ETAB[k],P=L.filter(p=>p.k==k).sort((a,b)=>b.an-a.an),g=t=>"https://www.google.com/search?q="+encodeURIComponent(t),nom=`${h.n} ${h.n.includes(h.v)||k=="aphp"?"":h.v}`.trim(),ref=reg().ville||"Paris",n=esc;
  const lien=(u,t,d="")=>`<a href="${n(u)}" target="_blank" rel="noopener" class="${d}">${t}</a>`,vu=P.find(p=>p.x!=null);
  const C={"Certifié":"#197754","Certifié avec mention":"#197754","Certifié sous conditions":"#f0b91e","Non certifié":"#c22d25"}[h.c];
  $("fiche").innerHTML=`<div class="dt" style="--c:#262624;--t:#fff"><button class="bt" data-x>Fermer</button><div class="plaque"><b>${{CHU:/CHR /.test(h.n)?"CHR":"CHU",CH:"CH",PSY:"PSY"}[h.t]}</b><span>${n(h.v)}</span></div>${LOGOS[k]?`<img class="logo" src="${LOGOS[k].i}" alt="Logo ${n(h.n)}">`:""}<h2>${n(h.n)}</h2><p>${TYP[h.t]}${h.g?`, GHT ${n(h.g)}${h.sup?", dont il est l'établissement support":""}`:""}</p></div>
  <div class="dc">${batir(h)}<div class="faits">${h.l?`<div><b>${h.l.toLocaleString("fr")}</b>lits sur le site principal</div>`:""}${h.pl?`<div><b>${h.pl.toLocaleString("fr")}</b>places de jour</div>`:""}${h.sj?`<div><b>${h.sj.toLocaleString("fr")}</b>séjours par an</div>`:""}${h.ac?`<div><b>${h.ac.toLocaleString("fr")}</b>accouchements par an</div>`:""}</div>
  ${h.c?`<p class="cert" style="background:${C};color:${C=="#f0b91e"?"#262624":"#fff"}"><strong>${n(h.c)}</strong> par la HAS, décision du ${n(h.cd)}</p>`:""}
  ${avisP(h)}<h3>Liens</h3><div class="liens">${h.s?lien(h.s,"Site officiel","fort"):lien(g(nom+" site officiel"),"Chercher le site officiel")}${h.u?lien(`https://atlas-des-soins.irreductix.fr/etablissement/${h.u}.html`,"Activités, qualité et satisfaction"):""}${vu?lien(`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(ref+", France")}&destination=${encodeURIComponent(h.n+", "+h.v)}&travelmode=transit`,`Trajet en train depuis ${n(ref)}`):lien(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h.n+", "+h.v)}`,"Voir sur Google Maps")}${vu?lien(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h.n+", "+h.v)}`,"Voir sur Google Maps"):""}${lien("https://news.google.com/search?q="+encodeURIComponent(`"${h.n}"`)+"&hl=fr&gl=FR&ceid=FR:fr","Actualités")}${lien(g(`site:ccomptes.fr "${h.n}"`),"Rapports de la chambre des comptes")}${lien(g(`site:emploi.fhf.fr "${h.n}"`),"Offres d'emploi FHF")}${h.tel?`<a href="tel:${n(h.tel)}">Appeler le ${n(h.tel.replace(/(\d\d)(?=\d)/g,"$1 "))}</a>`:""}</div>
  <h3>Mes notes sur l'hôpital</h3><textarea id="note" rows="4" aria-label="Mes notes sur l'hôpital">${n(E["h_"+k]?.note)}</textarea>
  ${voisins(h,k)}<h3>${P.length} poste${P.length>1?"s":""} pour les élèves depuis 2019</h3><div class="ans">${[2019,2020,2021,2022,2023,2024,2025,2026].map(a=>{const c=P.filter(p=>p.an==a).length;return`<div class="${c?"oui":""}"><b>${c||"·"}</b>${a}</div>`}).join("")}</div><ul>${P.map(ligneP).join("")}</ul>
  ${h.u?"<p style=\"margin-top:20px\">Lits, certification et GHT : HAS et répertoire FINESS, relevés via l'atlas des soins en décembre 2026.</p>":""}</div>`;
  const D=$("fiche");if(!D.open)D.showModal();D.scrollTop=0;animeB();
  const sauve=()=>{if(!attente)return;clearTimeout(attente);attente=null;ecrit("h_"+k,{note:$("note").value})};fermeAvant=sauve;
  $("note").oninput=()=>{clearTimeout(attente);attente=setTimeout(sauve,700)};
  D.querySelector("[data-x]").onclick=()=>D.close();D.onclose=()=>{sauve();fermeAvant=null;rendu()};
}
let fermeAvant=null;
function fiche(p){
  const x=poste(p.id),av=L.filter(a=>a.k==p.k&&a.id!=p.id).sort((a,b)=>b.an-a.an),km=Math.round(Modele.km(p)/10)*10,H=ETAB[p.k],mn=minutes(p),rv=reg().ville||"Paris";
  $("fiche").innerHTML=`<div class="dt" style="${teint2(p,1)}">${bandes(p)}<button class="bt" data-x>Fermer</button><h2>${esc(p.i)}</h2><p>${esc(p.e)}</p><p>${esc(p.v)}, ${esc(p.n)}, avis de ${p.an}</p></div>
  <div class="dc">${mn!=null&&p.v!=rv?trajet(rv,p,mn):""}<p>${[p.f,...p.s||[]].map(f=>FAM[f]).join(" + ")}. ${TYP[p.t]}${p.v==rv?`, dans votre ville de référence`:mn!=null?`, à ${hTrain(mn)} de ${esc(rv)} en train`:p.x==null?", outre-mer":refV()[0]<1050?", en Corse":`, à environ ${km} km de ${esc(rv)}`}.${assez()&&place(p)?` ${place(p)}<sup>e</sup> sur ${rang.length} selon vos duels.`:""}</p>
  <div class="deuxb"><button class="bt" data-suivre aria-pressed="${!!x.suivi}">${x.suivi?"Ne plus suivre":"Suivre ce poste"}</button><button class="bt gris" data-e="${esc(p.k)}">Voir l'hôpital</button></div><div class="liens" style="margin-top:6px"><a href="https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(rv+", France")}&destination=${encodeURIComponent(H.n+", "+H.v)}${p.x!=null?"&travelmode=transit":""}" target="_blank" rel="noopener">Itinéraire Google Maps</a><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(H.n+", "+H.v)}" target="_blank" rel="noopener">Voir sur Google Maps</a></div>
  <h3>Mes notes</h3><textarea id="note" rows="4" aria-label="Mes notes">${esc(x.note)}</textarea>
  <h3>À demander en entretien</h3><ul>${[...Q[p.f],...COMMUN].map(q=>`<li>${q}</li>`).join("")}</ul>
  <h3>Autres postes d'élèves dans cet hôpital</h3>${av.length?`<ul>${av.map(ligneP).join("")}</ul>`:"<p>Aucun autre depuis 2019.</p>"}
  <p style="margin-top:20px">${p.av?`Poste offert, <a href="https://www.legifrance.gouv.fr/jorf/id/${{"05":"JORFTEXT000054797455","12":"JORFTEXT000054834351","19":"JORFTEXT000054861179"}[p.av]}">avis du ${+p.av} septembre 2026</a>.`:SRC[p.an]}</p></div>`;
  const D=$("fiche");if(!D.open)D.showModal();D.scrollTop=0;animeT();
  const sauve=()=>{if(!attente)return;clearTimeout(attente);attente=null;ecrit("p_"+p.id,{...poste(p.id),note:$("note").value})};fermeAvant=sauve;
  $("note").oninput=()=>{clearTimeout(attente);attente=setTimeout(sauve,700)};
  D.querySelector("[data-x]").onclick=()=>D.close();
  D.querySelector("[data-suivre]").onclick=e=>{sauve();bascule(p.id);const s=!!poste(p.id).suivi;e.target.textContent=s?"Ne plus suivre":"Suivre ce poste";e.target.setAttribute("aria-pressed",s)};
  D.onclose=()=>{sauve();rendu()};
}

/* Profil */
function vProfil(){
  const n=duels().length,v=$("pv");
  if(!assez()){v.innerHTML=`<div class="verdict"><p>Encore ${10-n} duel${10-n>1?"s":""} avant un premier résultat</p></div><p style="margin-top:20px"><a class="bt" style="display:inline-block;text-decoration:none" href="#duels">Reprendre les duels</a></p>`;return}
  const N=Modele.noms(),w=Object.fromEntries(N.map((k,i)=>[k,M.w[i]])),mf=Modele.F.reduce((s,k)=>s+w["f:"+k],0)/8;
  const vues={};duels().forEach(d=>new Set([d.a,d.b].flatMap(i=>[ID[i].f,...ID[i].s||[]])).forEach(f=>vues[f]=(vues[f]||0)+1));
  const H0=Modele.chances(M),H1=H0.filter(h=>vues[h.f]>2),H=H1.length>2?H1:H0,T3=[...H].sort((a,b)=>b.trois-a.trois).slice(0,3),dit=reg().dit||[];
  const mt=(w["t:CHU"]+w["t:CH"]+w["t:PSY"])/3,ville=reg().ville||"Paris";
  const B=[...Modele.F.map(k=>[FAM[k],w["f:"+k]-mf]),...Modele.T.map(k=>[TYP[k],w["t:"+k]-mt]),[aTrain()?`Loin de ${ville} (2 h de train de plus)`:`Loin de ${ville} (250 km de plus)`,w.dist],["Poste d'adjoint à un directeur",w.adj],["Grande ville",w.gv],["Gros établissement",w.taille]].sort((a,b)=>b[1]-a[1]);
  const mx=Math.max(.6,...B.map(b=>Math.abs(b[1]))),pa=paris();
  const [h1,h2,h3]=H.map(h=>FAM[h.f]),sur=x=>Math.min(9,Math.max(1,Math.round(x*10)));
  const ph=H[0].un>=.6?`${h1} : la fonction se détache`:H[0].un+H[1].un>=.6?`Ça se joue entre ${h1} et ${h2}`:`Pour l'instant, plutôt ${h1}, puis ${h2} et ${h3}`;
  v.innerHTML=`<div class="verdict" style="${teint(H[0].f)}"><p>${esc(ph)}</p></div>
  ${dit.length?`<h2>Dit et choisi</h2><div class="deux"><div><h3>Vous aviez dit</h3><ul>${dit.map(k=>`<li style="${teint(k)}">${FAM[k]}</li>`).join("")}</ul></div><div><h3>Vous choisissez</h3><ul>${T3.map(h=>`<li style="${teint(h.f)}">${FAM[h.f]}<br>${sur(h.trois)} chances sur 10</li>`).join("")}</ul></div></div>`:""}
  ${dit.length?"<p style=\"margin-top:12px\">Les chances sont celles de faire partie de vos trois fonctions préférées. Elles se précisent avec les duels. Une fonction compte à partir de trois duels.</p>":""}
  <h2>Ce qui pèse</h2>${B.map(([t,x])=>{const l=Math.abs(x)/mx*50;return `<div class="barre"><span>${esc(t)}</span><div role="img" aria-label="${x>0?"attire":"repousse"}"><i class="${x<0?"moins":""}" style="width:${l}%;left:${x<0?50-l:50}%"></i></div></div>`}).join("")}<p>Bleu : attire. Rouge : repousse.</p>
  <h2>Vos dix premiers</h2><div class="cote2"><div id="mur">${plan()}</div><ul>${rang.slice(0,10).map(carte).join("")}</ul></div>
  <h2 id="amis">Avec vos amis</h2><div id="am"></div>
  <h2>Peut-on s'y fier&nbsp;?</h2><div class="pari"><b>${pa.n?`${pa.ok}/${pa.n}`:"0"}</b><p>${pa.n?"choix devinés avant votre réponse, sur des duels tirés au hasard. Au hasard pur, ce serait un sur deux.":"L'appli commence à parier sur vos choix après huit duels."}${pa.n&&pa.n<10?" Trop peu de paris pour conclure.":""}</p></div>
  <h2>Réglages</h2><label>Ville de référence<select id="v1">${opts(ville)}</select></label>`;
  vAmis();
  $("v1").onchange=e=>{ecrit("reglages",{...reg(),ville:e.target.value});remetT();duel=null;calcule();vProfil()};
}
/* Comparaison : un code texte par personne, aucun serveur. Seuls le prénom et les dix premiers postes circulent. */
const NOM=n=>n.replace(/[|\n\r]/g," ").trim().slice(0,20),CLE=n=>"a_"+(NOM(n).normalize("NFD").replace(/[^A-Za-z0-9]/g,"").toLowerCase()||"x");
const monCode=()=>`PP1|${NOM(reg().prenom||"")}|${rang26.slice(0,10).map(p=>p.id.slice(3)).join("-")}|`;
function lisCodes(t){
  const moi=CLE(reg().prenom||"");let n=0,soi=0;
  for(const m of t.matchAll(/PP1\|([^|\n]{1,20})\|(\d{2,3}(?:-\d{2,3}){0,9})\|/g)){
    const l=[...new Set(m[2].split("-").map(x=>"26-"+x))].filter(i=>ID[i]);if(!l.length||!NOM(m[1]))continue;
    if(reg().prenom&&CLE(m[1])==moi){soi++;continue}
    ecrit(CLE(m[1]),{n:NOM(m[1]),l});n++}
  return{n,soi}}
function vAmis(msg=""){
  const A=Object.keys(E).filter(k=>k.startsWith("a_")&&Array.isArray(E[k].l)).map(k=>({k,n:String(E[k].n||""),l:E[k].l.filter(i=>ID[i])})).sort((a,b)=>a.n.localeCompare(b.n,"fr"));
  const tous=[{n:"Vous",l:rang26.slice(0,10).map(p=>p.id)},...A],m={};tous.forEach(a=>a.l.forEach(i=>(m[i]??=[]).push(a.n)));
  const C=Object.entries(m).filter(([,q])=>q.length>1).sort((a,b)=>b[1].length-a[1].length||rang26.indexOf(ID[a[0]])-rang26.indexOf(ID[b[0]]));
  const top=(l,f)=>{const c={};l.forEach(i=>{const x=f(ID[i]);c[x]=(c[x]||0)+1});return Object.entries(c).sort((a,b)=>b[1]-a[1])[0]};
  $("am").innerHTML=`<p>La comparaison porte sur les postes de 2026, les mêmes pour tout le monde.</p><label>Votre prénom<input id="prenom" maxlength="20" autocomplete="given-name" value="${esc(reg().prenom||"")}"></label>
  <button class="bt" id="part" style="width:100%;margin-top:6px">Partager mon classement</button>
  <label style="display:block;margin-top:20px">Coller les codes de vos amis<textarea id="codes" rows="3" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea></label>
  <button class="bt" id="lire" style="width:100%;margin-top:6px">Comparer</button><p id="amsg" role="status" style="margin:12px 0">${esc(msg)}</p>
  ${A.length?`<h3 style="margin:20px 0 8px">${C.length?`${C.length} poste${C.length>1?"s visés":" visé"} à plusieurs`:"Aucun poste en commun"}</h3><ul>${C.map(([i,q])=>{const p=ID[i];return `<li class="poste haut" style="grid-template-columns:52px minmax(0,1fr)"><b>${q.length}</b><button class="ouvre" data-o="${i}"><strong>${esc(p.i)}</strong><span>${esc(p.e)}, ${esc(p.v)}</span><span style="display:block;font-weight:700;color:var(--fer)">${esc(q.join(", "))}</span></button></li>`}).join("")}</ul>
  <h3 style="margin:26px 0 8px">Ce que chacun vise le plus</h3><ul>${tous.map(a=>{const f=top(a.l,p=>FAM[p.f]),v=top(a.l,p=>p.h);return `<li class="poste" style="grid-template-columns:minmax(0,1fr) auto"><div style="padding:12px"><strong>${esc(a.n)}</strong><br>${f?`${esc(f[0])} (${f[1]} sur ${a.l.length}), ${esc(v[0])} (${v[1]} sur ${a.l.length})`:""}</div>${a.k?`<button class="suit" style="padding:0 12px;text-decoration:underline" data-ra="${esc(a.k)}">Retirer</button>${a.l.length>2?`<button class="bt" style="grid-column:1/-1" data-dv="${esc(a.k)}">Deviner ses choix</button>`:""}`:""}</li>`}).join("")}</ul>`:""}`;
  $("prenom").onchange=e=>ecrit("reglages",{...reg(),prenom:NOM(e.target.value)});
  $("part").onclick=async()=>{const n=NOM($("prenom").value);if(!n){$("amsg").textContent="Indiquez d'abord votre prénom.";$("prenom").focus();return}
    if(n!=reg().prenom)ecrit("reglages",{...reg(),prenom:n});const t=monCode();
    if(navigator.share)try{await navigator.share({text:t});return}catch(e){if(e.name=="AbortError")return}
    try{await navigator.clipboard.writeText(t);$("amsg").textContent="Code copié. Collez-le dans votre conversation."}
    catch{$("codes").value=t;$("codes").select();$("amsg").textContent="Copiez à la main le code sélectionné."}};
  $("lire").onclick=()=>{const x=lisCodes($("codes").value);if(!x.n){$("amsg").textContent=x.soi?"C'est votre propre code. Collez ceux de vos amis.":"Aucun code trouvé dans ce texte. Un code commence par PP1.";return}
    vAmis(`${x.n} classement${x.n>1?"s ajoutés":" ajouté"}.`)};
  $("am").querySelectorAll("[data-dv]").forEach(b=>b.onclick=()=>devine(b.dataset.dv));
  $("am").querySelectorAll("[data-ra]").forEach(b=>b.onclick=()=>{ecrit(b.dataset.ra,null);vAmis()});
}
const opts=s=>Object.keys(VILLES).sort((a,b)=>a.localeCompare(b,"fr")).map(v=>`<option${v==s?" selected":""}>${esc(v)}</option>`).join("");
function plan(){
  const pris=[],pt=rang.slice(0,10).map((p,i)=>[p,i]).map(([p,i])=>{const X=p.x??p.ox,Y=p.y??p.oy;let x=X,y=Y,k=0;while(pris.some(q=>Math.hypot(q[0]-x,q[1]-y)<74)&&k<40){k++;x=X+Math.cos(k*.9)*k*9;y=Y+Math.sin(k*.9)*k*9}pris.push([x,y]);
    return [`<line x1="${X}" y1="${Y}" x2="${x}" y2="${y}" stroke="#262624" stroke-width="4"/>`,`<circle cx="${x}" cy="${y}" r="${deux(p)?31:36}" fill="${TEINTE[p.f][0]}"${deux(p)?` stroke="${deux(p)}" stroke-width="12"`:""}/><text x="${x}" y="${y}" fill="${TEINTE[p.f][1]}" font-family="Jost,sans-serif" font-weight="800" font-size="42" text-anchor="middle" dominant-baseline="central">${i+1}</text>`]});
  return `<svg viewBox="0 -20 1170 1330" role="img" aria-label="Carte de vos dix premiers postes"><path d="${FRANCE}" fill="#f6f6f3" stroke="#c9ced9" stroke-width="2"/>${OUTREMER.map(o=>`<path d="${o.p}" fill="#f6f6f3"/><text x="${o.x}" y="${o.y}" fill="#fff" font-size="32" font-family="Jost,sans-serif" font-weight="800" text-anchor="middle" dominant-baseline="central">${o.n}</text>`).join("")}${pt.map(a=>a[0]).join("")}${pt.map(a=>a[1]).join("")}</svg>`;
}

/* Parcours */
const plus=(m,a)=>{const[y,k]=m.split("-");return{an:+y+a,m:new Intl.DateTimeFormat("fr",{month:"long"}).format(new Date(2000,k-1,1))}};
function vParcours(){
  const d0=reg().d0||"2026-01",d1=reg().d1||"2028-01";if(document.activeElement!=$("d0"))$("d0").value=d0;if(document.activeElement!=$("d1"))$("d1").value=d1;
  $("tach").innerHTML=TACHES.map(([k,t])=>{const auto=k=="duels"?duels().length>=30:k=="suivre"?suivis().length>=10:null;return `<label class="tache"><input type="checkbox" data-t="${k}" ${auto!==null?"disabled":""} ${auto??E["t_"+k]?.fait?"checked":""}><span>${t}${k=="duels"?` (${Math.min(30,duels().length)} sur 30)`:k=="suivre"?` (${suivis().length} sur 10)`:""}</span></label>`}).join("");
  const J=[[plus(d1,0),"Prise de poste","Titularisation au premier grade."],
  [plus(d1,4),"Changer d'établissement au plus tard","Pour avoir deux ans de mobilité à la date du deuxième grade. La mobilité géographique suppose de changer à la fois de département, de direction commune et de GHT."],
  [plus(d1,6),"Deuxième grade possible","Six ans de services et deux ans de mobilité. L'avancement se fait au choix. Les emplois fonctionnels demandent aussi six ans d'activités professionnelles diversifiées."],
  [plus(d0,10),"Fin de l'engagement de servir","Dix ans depuis l'entrée en formation. Le CNG peut autoriser à en faire une partie dans l'État ou une collectivité."],
  [plus(d1,16),"Troisième grade possible","Seize ans de services et deux ans de mobilité sur un emploi du plus haut niveau."]].map(([d,t,x])=>({an:d.an,m:d.m,t,x}));
  Object.keys(E).filter(k=>k.startsWith("j_")).forEach(k=>J.push({an:+E[k].an,t:E[k].t,k}));
  J.sort((a,b)=>a.an-b.an);
  $("frise").innerHTML=J.map(j=>`<li class="${j.k?"moi":""}"><b>${j.an}</b><div><h3>${esc(j.t)}</h3>${j.x?`<p>${j.m[0].toUpperCase()+j.m.slice(1)}. ${j.x}</p>`:`<button data-j="${esc(j.k)}">Retirer</button>`}</div></li>`).join("");
  const s=suivis(),c=s.length?s:assez()?rang.slice(0,10):[];const cur=c.some(p=>p.id==reg().p1)?reg().p1:c[0]?.id;
  $("p1").innerHTML=c.map(p=>`<option value="${p.id}"${p.id==cur?" selected":""}>${esc(p.v)} : ${esc(p.i)}</option>`).join("")||"<option>Suivez d'abord un poste</option>";$("p1").disabled=!c.length;
  const a=ID[cur];
  $("apres").innerHTML=!a?"":!assez()?"<p>Tranchez dix duels pour voir des suites possibles.</p>":`<p>Trois suites à votre goût, dans un autre département et une autre fonction. Ce sont des postes déjà publiés, à prendre comme exemples. Vérifiez le GHT.</p><ul>${rang.filter(p=>p.d!=a.d&&p.f!=a.f&&p.k!=a.k).slice(0,3).map(carte).join("")}</ul>`;
}
$("tach").onchange=e=>ecrit("t_"+e.target.dataset.t,{fait:e.target.checked});
$("d0").onchange=$("d1").onchange=e=>{if(/^\d{4}-\d\d$/.test(e.target.value)){ecrit("reglages",{...reg(),[e.target.id]:e.target.value});vParcours()}};
$("p1").onchange=e=>{ecrit("reglages",{...reg(),p1:e.target.value});vParcours()};
$("jplus").onclick=()=>{const an=$("ja").value.trim(),t=$("jt").value.trim();if(!/^20\d\d$/.test(an)){$("ja").focus();return}if(!t){$("jt").focus();return}ecrit("j_"+Date.now(),{an:+an,t});$("ja").value=$("jt").value="";vParcours()};
$("frise").onclick=e=>{const b=e.target.closest("[data-j]");if(b){ecrit(b.dataset.j,null);vParcours()}};

/* Sauvegarde : un texte à copier dans Notes ou dans l'autre version de l'appli */
$("copie").onclick=async()=>{const t=JSON.stringify({premierPoste:1,donnees:E});
  try{await navigator.clipboard.writeText(t);$("svmsg").textContent="Sauvegarde copiée. Collez-la dans Notes ou dans l'autre appli."}
  catch{$("colle").value=t;$("colle").focus();$("colle").select();$("svmsg").textContent="Copie refusée par l'appareil. Copiez à la main le texte sélectionné."}};
$("reprend").onclick=()=>{let d;try{d=JSON.parse($("colle").value.trim())}catch{}
  const o=d?.premierPoste==1&&d.donnees&&typeof d.donnees=="object"?Object.entries(d.donnees).filter(([k,v])=>/^(reglages|[dptjaghz]_[\w-]+)$/.test(k)&&v&&typeof v=="object"&&!Array.isArray(v)):[];
  if(!o.length){$("svmsg").textContent="Ce texte n'est pas une sauvegarde de Premier poste.";return}
  o.forEach(([k,v])=>ecrit(k,v));$("colle").value="";duel=null;calcule();vParcours();
  const s=suivis().length;$("svmsg").textContent=`Sauvegarde reprise : ${duels().length} duels, ${s} poste${s>1?"s":""} suivi${s>1?"s":""}.`};

$("credits").innerHTML=Object.entries(LOGOS).map(([k,l])=>`<a href="${esc(l.s)}">${esc(ETAB[k].n)}</a> (${esc(l.a)}, ${esc(l.l)})`).join(", ")+".";

/* Départ */
let dit=[];
function vDebut(){
  $("dit").innerHTML=Object.entries(FAM).map(([k,v])=>`<button data-d="${k}" aria-pressed="${dit.includes(k)}">${v}</button>`).join("");
  if(!$("v0").options.length)$("v0").innerHTML=opts("Paris");$("go").disabled=!dit.length;
}
$("dit").onclick=e=>{const k=e.target.closest("button")?.dataset.d;if(!k)return;dit=dit.includes(k)?dit.filter(x=>x!=k):[...dit,k].slice(-3);vDebut()};
$("go").onclick=()=>{ecrit("reglages",{...reg(),dit,ville:$("v0").value});calcule();location.hash="#duels";rendu();scrollTo(0,0)};

