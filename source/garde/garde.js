/* La garde dont vous êtes le héros : peu de situations, beaucoup d'embranchements */
const NIV={1:["Première garde","Une seule affaire, mais elle peut mal tourner.","#1b7350","#fff"],2:["Garde de semaine","Deux affaires qui se croisent.","#7fb2d9","#262624"],3:["Nuit blanche","Trois affaires, du verglas, et vous étiez déjà de garde hier.","#d1342b","#fff"]},PASN={1:7,2:4.6,3:3.4},FAT={1:16,2:28,3:42},LENT={1:1.6,2:1.35,3:1};
Object.assign(STY,{P:["Vous venez","Vous préférez voir. Les équipes le savent, votre voiture aussi."],L:["Vous gérez à distance","Le téléphone est votre meilleur outil. Certaines choses ne s'y entendent pas."],S:["Vous savez dormir","Vous gardez des forces pour le moment où elles servent."],N:["Vous veillez","Vous n'avez rien laissé passer, sauf le sommeil."]});
const PET={},PVUE={noel:"poisson",cafe:"bureau",sanglier:"cour",helico:"cour",fuite:"rea",froid:"salon",dossier:"accueil",bague:"chambre",retrait:"foule"};
for(const k in IMM)for(const i in IMM[k])if(IMM[k][i].plus){const c=IMM[k][i].plus;c[7]={...c[7],su:1};HIST[k].n[i].c.push(c)}
const imm=(h,nd=h.nd)=>IMM[h.id]?.[nd]||null;
const metier=w=>[["sage-femme","sagefemme"],["informatique","info"],["technicien","plombier"],["sécurité","agent"],["standard","agentacc"],["polic","police"],["personnel","syndicat"],["cadre","cadre"],["infirmière","ide"],["infirmier","ide2"],["aide-soignante","renfort"],["interne","interne2"],["pédiatre","medecin"],["médecin","urgentiste"],["manipulateur","biologiste"]].find(x=>w.toLowerCase().includes(x[0]))?.[1]||"generique";
function petite(id){ // un petit appel devient une histoire de deux ou trois scènes
  if(PET[id])return PET[id];const A=AP[id],n={a:{w:A.r,x:A.x,u:A.g>2,c:A.o.map((o,i)=>[o.t,o.m,o.v,o.e,o.x,o.q?"q"+i:"z"+i,o.dl||60,{va:o.s=="v",f:o.f}])}};
  A.o.forEach((o,i)=>{n["z"+i]={f:A.t,x:o.n||"L'affaire est close pour cette nuit.",j:o.j,e:[o.ne,o.je].filter(Boolean).join(" "),v:o.v};if(!o.q)return;const B=AP[o.q];
    n["q"+i]={l:B.l,w:B.r,t:B.t,x:B.x,u:B.g>2,d:B.g>2,rep:B.rep,c:B.o.map((p,k)=>[p.t,p.m,p.v,p.e,p.x,"y"+i+k,45,{va:p.s=="v"}])};B.o.forEach((p,k)=>n["y"+i+k]={f:B.t,x:"L'affaire est close pour cette nuit.",j:p.j,e:p.je,v:Math.min(p.v,o.v+1)})});
  return PET[id]={t:A.t,l:A.l,rep:A.rep,petit:1,n};
}
const conte=h=>HIST[h.id]||petite(h.id),noeud=h=>conte(h).n[h.nd],lieuDe=h=>noeud(h).l||conte(h).l,titreDe=h=>noeud(h).t||conte(h).t;
const route=()=>G.k==3?40:25;
const tou=(L,m=1)=>{const R=typeof L=="string"?lis(L,m):L;for(const[k,n]of R)G.x[k]=Math.max(0,Math.min(100,G.x[k]+n*PASN[G.k]));return R};
const cligne=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
let hasard=()=>{const r=alea(G.gr+G.tir++*7919);r();return r()};

function commenceN(k,jour){
  const j=jourLocal(),gr=jour?+j:Math.random()*4e9|0,r=alea(gr),fete=/^\d{4}12(2[0-6])$/.test(j);
  const vus=jour?[]:E.z_vus?.l||[],age=id=>vus.lastIndexOf(id),tri=L=>L.map((x,i)=>[x,i]).sort((a,b)=>age(a[0].id||a[0])-age(b[0].id||b[0])||a[1]-b[1]).map(x=>x[0]);
  const tous=melange(HK,r),hs=(jour?tous:melange(tri(tous).slice(0,Math.min(HK.length,k+1)),r)).slice(0,k),pt=tri(melange(Object.values(AP).filter(a=>a.base&&a.g<3&&a.id!="noel"&&a.id!="ascenseur"&&!(a.id=="fuite"&&hs.includes("eau"))),r)).slice(0,2).map(a=>a.id);if(fete&&(jour||r()<.2))pt[jour?0:r()*2|0]="noel";if(!jour)ecrit("z_vus",{l:[...vus,...hs,...pt].slice(-22)});
  const D=[[],[85],[50,170],[40,95,185]][k],H=[...pt.map((id,i)=>({id,t:i?330+(r()*40|0):(jour?12:10+(r()*130|0))+(r()*12|0)})),...hs.map((id,i)=>({id,t:(jour?D[i]:Math.max(12,D[i]-(r()*60|0)))+(r()*25|0)}))].map(h=>({...h,nd:"a",pas:[],mal:0,dit:0}));
  G={v:3,k,gr,tir:0,jour:jour?j:"",date:j,m:0,x:{P:50,E:50,D:50,I:50,B:55},av:null,conf:50,ft:FAT[k],ici:false,faits:[],H,hi:-1,dep:0,dodo:0,veil:0,tour:0,rp:{},snap:[],vue:"debut",mot:""};
  dessine(true);
}
function passe(m,mode){ // le temps passe, éveillé ou endormi
  if(m<=0)return;const v={dodo:-6.5,vib:-9,chambre:-4}[mode]??8.5;G.ft=Math.max(0,Math.min(100,G.ft+m/60*v));if(v<0)G.dodo+=m;else if(mode=="veille")G.veil+=m;G.m+=m;
}
const enSonne=()=>G.H.map((h,i)=>[h,i]).filter(([h])=>!h.fin&&h.t<=G.m),prochain=()=>Math.min(FIN,...G.H.filter(h=>!h.fin).map(h=>h.t));
function suivant(){ // que se passe-t-il maintenant ?
  if(G.m>=FIN)return matinN();
  const A=enSonne(),Z=A.find(([h])=>noeud(h).f);
  if(Z){const h=Z[0];h.fin=h.nd;G.hi=Z[1];const z=noeud(h);if(!conte(h).petit){const c=h.id+"."+h.nd,F=E.z_fins?.l||[];h.neuve=!F.includes(c);if(h.neuve)ecrit("z_fins",{l:[...F,c]})}G.vue="issue";return}
  if(A.length>1){G.vue="choisir";return}
  if(A.length){entre(A[0][1]);return}
  const s=prochain();if(s-G.m<25&&s<FIN){passe(s-G.m);return suivant()}
  G.vue="repos";
}
function entre(i){ // une scène s'ouvre : retard, faits laissés par les autres affaires
  const h=G.H[i],n=noeud(h);G.hi=i;G.vue="scene";if(!h.chap&&!conte(h).petit)G.vue="chapitre";if(h.lu==h.nd)return;h.lu=h.nd;h.ask=[];h.obs=[];h.su=0;h.rep=null;h.act=0;h.notes=[];h.non=null;h.eff=[];
  const plus=(t,e)=>{if(t)h.notes.push(t);if(e)h.eff.push(...tou(e))},tard=G.m-h.t;
  if(h.manque){plus("Le téléphone a vibré dans le vide pendant vingt-cinq minutes.",n.u?"P-2 E-1":"E-1");h.manque=0}
  else if(tard>20)plus(`On vous enSonne depuis ${duree(tard)}.`,n.u?"P-1 E-1":"E-1");
  else if(G.mode=="veille"){plus("Vous décrochez avant la fin de la première sonnerie.","E1");G.mode=""}
  if(h.prevenu){plus("Vous aviez rappelé le service : il a pris de l'avance.","P1");h.prevenu=0}
  for(const f in n.s||{})if(G.faits.includes(f))plus(...n.s[f]);
  if(h.mal>1)plus("Les décisions précédentes pèsent sur l'équipe.","E-1");
}
const epuise=()=>G.ft>=74;
function dispo(h){const n=noeud(h),L=n.c.map((c,i)=>({c,i,o:c[7]||{},non:""})).filter(x=>!(x.o.tel&&G.ici)&&(!x.o.su||h.su));
  for(const x of L){if(x.o.ici&&!G.ici)x.non="Il faudrait être sur place.";else if(h.non==x.i)x.non="Le directeur vous le déconseille.";else if(x.o.luc&&G.ft>=60)x.non="Vous êtes trop fatigué pour y penser."}
  if(epuise()){const ok=L.filter(x=>!x.non);if(ok.length>2)ok.sort((a,b)=>b.c[2]-a.c[2])[0].non="Vous êtes trop fatigué pour y penser."}
  return melange(L,alea(G.gr+h.pas.length*31+h.id.length*7+h.nd.charCodeAt(0)))}
const photo=()=>{const{snap,...g}=G;G.snap.push({m:G.m,hi:G.hi,g:JSON.stringify(g)})};
function choisitN(i){
  const h=G.H[G.hi],n=noeud(h),c=n.c[i],o=c[7]||{},m0=G.m;let va=o.va&&!G.ici;photo();G.av={...G.x};
  if(va){passe(route());G.ft=Math.min(100,G.ft+5);G.ici=true;G.dep++}
  passe(c[1]);h.ef=tou(lis(c[3],epuise()?.5:1).map(([k,n])=>[k,n+(o.ici&&n>0?1:0)]));if(h.su&&c[2]==3&&!o.su)h.ef=[...h.ef,...tou("P1")];if(o.ici)h.vu=1;if(c[2]<2)h.mal++;if(o.f)G.faits.push(o.f);
  h.pas.push({nd:h.nd,c:i,m:m0,v:c[2],s:G.snap.length-1});h.mot=c[4];h.nd=c[5];h.t=G.m+Math.round(c[6]*LENT[G.k]);
  G.vue="suite";bruit(c[2]>1?"bien":c[2]?"":"mal");va?interlude("route",m0,G.m):dessine(true);
}
function roule(vers){const m0=G.m;passe(route());G.ft=Math.min(100,G.ft+5);G.ici=vers;if(vers)G.dep++;return m0}
function fouille(genre,i){ // poser une question ou examiner un objet prend du temps
  const h=G.H[G.hi],n=noeud(h),M=imm(h),x=genre=="q"?M.q[i]:M.o[i];G.av={...G.x};(genre=="q"?h.ask:h.obs).push(i);h.act++;h.eff=[];h.notes=[];
  const av=dispo(h).length;passe(2);if(genre=="q"?x[2]:x[4])h.su=1;h.rep=genre=="q"?{q:x[0],...(typeof x[1]=="string"?{r:x[1]}:{doc:x[1]})}:{o:x[2],r:x[3]};
  if(dispo(h).length>av)h.notes.push("Cette information vous donne une autre idée.");
  if(n.u&&h.act>2){h.notes.push("Pendant ce temps, on attend votre décision.");h.eff=tou("P-1")}bruit("page");dessine();$("gp").querySelector(".bul,.doc")?.scrollIntoView({block:"nearest",behavior:cligne()?"auto":"smooth"});
}
function vient(){ // se déplacer au milieu d'une scène
  const h=G.H[G.hi],n=noeud(h),m0=roule(true);G.av={...G.x};
  h.eff=[];h.notes=n.u?["Pendant votre trajet, l'équipe a dû commencer sans vous."]:G.dep<3?["On ne vous attendait pas. On vous fait une place."]:["On ne s'étonne plus de vous voir."];h.eff.push(...tou(n.u?"P-1 E1":G.dep<3?"E1":""));interlude("route",m0,G.m);
}
function repose(d){
  const m0=G.m,s=prochain(),H=G.H.filter(h=>!h.fin&&h.t==s&&!noeud(h).f);G.av={...G.x};G.mode="";
  if(d=="rappel"){passe(6);G.rp.rappel=G.m;const M=G.H.filter(h=>!h.fin&&h.mal&&h.pas.at(-1)?.v<2);if(M.length){M.forEach(h=>h.prevenu=1);G.mot="Le service avait une question et n'osait pas vous déranger. Vous y répondez avant qu'elle devienne un problème."}else{tou("E-1");G.mot="Tout va bien. Vous venez surtout de réveiller le cadre."}return dessine(true)}
  if(d=="tour"){passe(Math.min(40,s-G.m));G.tour++;if(G.tour==1){tou("E2");G.H.filter(h=>!h.fin&&h.pas.length).forEach(h=>h.prevenu=1);G.mot="On vous montre une porte qui ferme mal, un tableau à jour et une photo de chien. Vous apprenez deux choses utiles."}else{tou("E-1");G.mot="On vous a déjà vu. On vous le fait sentir gentiment."}G.rp.tour=1;if(G.m>=s)suivant();return dessine(true)}
  G.mot="";G.rp={};
  if(d=="aller"||d=="rentrer"){roule(d=="aller");if(d=="aller"){if(prochain()<=G.m)suivant();return interlude("route",m0,G.m)}
    const m1=G.m;passe(Math.max(0,s-G.m),"dodo");suivant();return interlude("route",m0,m1,()=>interlude("nuit",m1,G.m))}
  const mode={dormir:"dodo",vibreur:"vib",chambre:"chambre"}[d]||"veille";passe(s-G.m,mode);G.mode=mode;
  if(mode=="vib"&&H.length&&hasard()<.55){H.forEach(h=>h.manque=1);G.m=Math.min(FIN,G.m+25)}
  if(mode!="veille"&&G.m-m0>40)G.ft=Math.min(100,G.ft+3);suivant();interlude(mode=="veille"?"veille":"nuit",m0,G.m);
}
function matinN(){
  G.m=FIN;G.H.filter(h=>!h.fin).forEach(h=>{h.fin="?";h.ouvert=1;if(!noeud(h).f)tou("E-1 D-1")});
  const q=G.H.findIndex(h=>!conte(h).petit&&!h.dem&&(finDe(h)?.v??1)<2);if(q>=0){G.hi=q;G.vue="question";return}
  demainN();
}
const finDe=h=>h.fin&&h.fin!="?"?conte(h).n[h.fin]:noeud(h).f?noeud(h):null;
function demainN(){
  G.av={...G.x};for(const h of G.H){const z=finDe(h);h.jx=z?z.j:"L'équipe de jour reprend l'affaire là où vous l'avez laissée.";h.jl=z?tou(z.e):[];
    if(!conte(h).petit){const su=h.pas.some(p=>conte(h).n[p.nd].d);if(su&&!h.dit){G.conf-=7;h.jx+=" Le directeur a découvert l'affaire en arrivant."}G.conf+=z?[-6,-2,4,8][z.v]:-3}}
  G.apres=[];if(G.ft>=74){G.conf-=8;tou("E-1 P-1");G.apres.push("Vous vous êtes endormi pendant la relève. Le directeur vous a fait raccompagner, et votre journée est perdue.")}else if(G.ft<35)G.apres.push("Vous avez assez dormi pour enchaîner sur la réunion de neuf heures.");
  const loin=G.H.filter(h=>!conte(h).petit&&h.pas.filter(p=>conte(h).n[p.nd].d).length);if(!G.dep&&loin.length){tou(loin.length>1?"E-3 P-1":"E-2 P-1");G.apres.push("Aux urgences comme dans les étages, on demande qui était de garde. Personne ne vous a vu.")}
  if(G.dep>G.k+1){tou("B-1 E-1");G.apres.push("Le cadre de nuit fait remarquer que vous êtes venu pour tout. Il se demande à quoi il sert.")}
  G.conf=Math.max(0,Math.min(100,G.conf));G.vue="lendemain";
}

/* Décor : votre maison, la route, l'hôpital, et le fil du téléphone entre les deux */
const FEN={urg:[232,104],mat:[262,78],psy:[322,104],srv:[262,104],tec:[232,78],dir:[292,56]};
function decor(o={}){
  const m=Math.min(G.m,FIN),p=m/FIN,mx=30+300*p,my=62-44*Math.sin(Math.PI*p),A=G.H.filter(h=>!h.fin&&(h.pas.length||h.t<=G.m)),act=o.l,chez=!G.ici,eve=!o.dort;
  const f=act&&FEN[act],L={};A.forEach(h=>L[lieuDe(h)]=1);if(act)L[act]=1;
  return`<svg id="decor" class="${o.dort?"dort":""}" viewBox="0 0 360 150" role="img" aria-label="${chez?"Vous êtes chez vous":"Vous êtes à l'hôpital"}"><rect width="360" height="150" fill="#0d1c47"/><rect width="360" height="150" fill="#c9647e" opacity="${Math.max(0,(p-.86)*4.6).toFixed(2)}"/>
  <circle id="lune" cx="${mx}" cy="${my}" r="11" fill="#f6f6f3"/>${Array.from({length:16},(_,i)=>`<circle class="neige" cx="${(i*67)%360}" cy="-6" r="${1.4+i%3*.6}" fill="#fff" style="animation-delay:${-(i*.83)%7}s;animation-duration:${6+i%4}s"/>`).join("")}
  <path d="M0 136H360" stroke="#24408a" stroke-width="28"/><path d="M4 136H360" stroke="#fff" stroke-width="2" stroke-dasharray="14 14" opacity=".6"/>
  <path d="M14 78 46 52 78 78z" fill="#d1342b"/><rect x="20" y="78" width="52" height="44" fill="#e9e8e4"/><rect id="fen" x="30" y="88" width="16" height="16" fill="${chez&&eve?"#f0b91e":"#152a63"}"/><rect x="54" y="98" width="12" height="24" fill="#152a63"/>
  <rect x="216" y="66" width="132" height="56" fill="#e9e8e4"/><rect x="276" y="42" width="46" height="24" fill="#e9e8e4"/>
  ${LK.map(k=>`<rect x="${FEN[k][0]-9}" y="${FEN[k][1]-7}" width="18" height="14" fill="${L[k]?LIEU[k][1]:"#152a63"}"${k==act&&o.sonne?' class="clig"':""} stroke="#152a63" stroke-width="${L[k]?2:0}"/>`).join("")}<rect x="313" y="71" width="18" height="14" fill="#f0b91e" opacity="${G.ici?1:.12}"/>
  ${f&&chez?`<path class="tel" d="M${f[0]} ${f[1]}C${f[0]-50} 6 90 6 38 96" fill="none" stroke="${LIEU[act][1]}" stroke-width="5"/>`:""}
  ${o.dort?'<g class="zz" fill="#fff"><text x="80" y="66">z</text><text x="92" y="52">z</text><text x="106" y="36">z</text></g>':""}
  <g id="auto" transform="translate(${G.ici?176:84} 0)"><path d="M34 124 74 118V136L34 132z" fill="#f7cf5a" opacity=".0" id="phare"/><path d="M0 130V120H7L12 112H26L31 120H36V130z" fill="#f0b91e"/><circle cx="9" cy="131" r="4.5" fill="#262624"/><circle cx="28" cy="131" r="4.5" fill="#262624"/></g></svg>`;
}
let saute=null;
function interlude(quoi,m0,m1,apres){ // le temps qui file, à l'écran
  gardeG();const suite=()=>{saute=null;apres?apres():dessine(true)};
  if(cligne()||m1<=m0)return suite();
  const fin=quoi=="route",vraiM=G.m,vraiI=G.ici;G.m=m0;if(fin)G.ici=!vraiI;
  const mots={route:[vraiI?"Vous prenez la route.":"Vous rentrez chez vous.",G.k==3?"Le verglas vous fait rouler au pas.":""],nuit:[["dodo","vib"].includes(G.mode)||!G.ici?"Vous vous rendormez.":"Vous vous allongez dans la chambre de garde.",""],veille:["Vous attendez.",""]}[quoi];
  $("gp").innerHTML=`<div class="inter" data-saute>${decor({dort:quoi=="nuit"})}<output id="hinter">${hh(m0)}</output><p>${mots[0]} ${mots[1]}</p>${quoi=="nuit"?'<i class="paup h"></i><i class="paup b"></i>':""}</div>`;scrollTo(0,0);
  G.m=vraiM;G.ici=vraiI;const D=quoi=="veille"?1300:2000,t0=performance.now(),au=$("auto"),lu=$("lune");let fini=false;saute=()=>{fini=true;suite()};
  const pas=t=>{if(fini||!$("hinter"))return;const q=Math.min(1,Math.max(0,(t-t0)/D)),e=q<.5?2*q*q:1-(2-2*q)**2/2,m=m0+(m1-m0)*e,p=Math.min(m,FIN)/FIN;$("hinter").textContent=hh(Math.min(FIN,Math.round(m)));lu.setAttribute("cx",30+300*p);lu.setAttribute("cy",62-44*Math.sin(Math.PI*p));
    if(fin){const x=vraiI?84+92*e:176-92*e;au.setAttribute("transform",`translate(${x} ${Math.sin(t/60)*.8})${vraiI?"":" translate(36 0) scale(-1 1)"}`);$("phare").setAttribute("opacity",.55)}
    if(q<1)requestAnimationFrame(pas);else setTimeout(()=>{if(!fini)saute()},180)};requestAnimationFrame(pas);
}
/* Fil de la nuit : une ligne par affaire, qui monte ou descend selon vos choix */
function filN(grand){
  const h0=grand?150:84,X=m=>8+344*Math.min(m,FIN)/FIN,mil=h0/2;let dern="";
  const s=G.H.filter(h=>h.pas.length||h.fin).map((h,k)=>{let y=mil+(k-(G.H.length-1)/2)*(grand?9:6),d=`M${X(h.pas[0]?.m??h.t)} ${y}`;const pts=[[X(h.pas[0]?.m??h.t),y]];
    h.pas.forEach((p,i)=>{const x=X(p.m)+6;y=Math.max(7,Math.min(h0-7,y+[17,8,-4,-11][p.v]*(grand?1.5:1)));const xn=X(h.pas[i+1]?.m??(h.fin?h.t:p.m+40));d+=`H${x}L${x+9} ${y}H${Math.max(x+9,xn)}`;pts.push([x+9,y])});
    const c=LIEU[conte(h).l][1],nv=G.H.indexOf(h)==G.hi&&!grand;return`<path${nv?' class="neuf" pathLength="1"':""} d="${d}" fill="none" stroke="${c}" stroke-width="${grand?8:6}" stroke-linejoin="round"/>${pts.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="${grand?5.5:4.5}" fill="#fff"/>`).join("")}`}).join("");
  return`<svg id="filn" viewBox="0 0 360 ${h0+(grand?18:0)}" role="img" aria-label="Le fil de la nuit : une ligne monte quand la situation s'améliore, descend quand elle se dégrade"><rect width="360" height="${h0}" fill="#0d1c47"/>${s}${grand?["20 h","0 h","4 h","8 h"].map((t,i)=>`<text x="${[8,122.7,237.3,352][i]}" y="${h0+14}" fill="#fff" font-size="12" text-anchor="${["start","middle","middle","end"][i]}">${t}</text>`).join(""):""}</svg>`;
}
/* Sons, seulement si le joueur les active */
let ctxA=null;
function bruit(q){if(reg().son===false||!q)return;try{ctxA=musCtx();const t=ctxA.currentTime,N={tel:[[660,0],[830,.09],[660,.18],[830,.27],[660,.75],[830,.84],[660,.93],[830,1.02]],bien:[[523,0],[784,.11]],page:[[880,0],[1175,.05]],mal:[[196,0],[147,.16]],fin:[[392,0],[523,.14],[659,.28]],alarme:[[880,0],[587,.22],[880,.44],[587,.66],[880,.88],[587,1.1]]}[q];
  for(const[f,d]of N){const o=ctxA.createOscillator(),g=ctxA.createGain();o.type="square";o.frequency.value=f;g.gain.setValueAtTime(.0001,t+d);g.gain.exponentialRampToValueAtTime(.16,t+d+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d+(q=="tel"?.08:.25));o.connect(g).connect(ctxA.destination);o.start(t+d);o.stop(t+d+.3)}}catch{}}

const etatN=()=>`<div class="etatn"><div>${G.ici?"À l'hôpital":"Chez vous"}</div><div class="fatigue" role="img" aria-label="Fatigue : ${Math.round(G.ft)} sur 100"><i style="width:${G.ft}%;background:${G.ft>=74?"#d1342b":G.ft>=60?"#8a4b12":"#3a5bb5"}"></i><span>Fatigue</span></div></div>`;
const teteN=()=>`<div class="gtete"><output aria-label="Heure">${hh(Math.min(G.m,FIN))}</output>${jauges()}</div>${etatN()}`;
const boutN=(a,t,s="")=>`<button data-n="${a}"><span>${t}${s?`<small>${s}</small>`:""}</span></button>`;
let vueAv="";
const mots=t=>t.split(" ").map((m,i)=>`<span class="mot" style="animation-delay:${Math.min(i*.045,2.6).toFixed(2)}s">${m}</span>`).join(" ");
const cadreV=(v,p,q,sur,parle)=>`<svg viewBox="0 0 360 240" aria-hidden="true">${q.length||!sur?tableauV(v,p,q,sur,parle):(VUE[v]||VUE.accueil)(p||{})}</svg>`;
const coin=()=>`<div class="coin"><output aria-label="Heure">${hh(Math.min(G.m,FIN))}</output><span>${G.ici?"À l'hôpital":"Chez vous"}</span><span class="fatigue" role="img" aria-label="Fatigue : ${Math.round(G.ft)} sur 100"><i style="width:${G.ft}%;background:${G.ft>=74?"#d1342b":G.ft>=60?"#8a4b12":"#3a5bb5"}"></i><em>Fatigue</em></span><button data-n="mus" aria-pressed="${musOK()}">${musOK()?"Musique":"Muet"}</button></div>`;
// tension de 0 (tout va bien) à 1 (tout lâche) : elle commande la vitesse et l'épaisseur de la musique
function tension(){
  const h=G.H[G.hi],actifs=G.H.filter(x=>!x.fin&&x.pas.length),bas=(G.x.P<35?.12:0)+(G.x.E<30?.05:0)+(G.ft>=74?.08:0);let q=.08;
  if(G.vue=="repos"||G.vue=="debut")q=.02+.07*actifs.reduce((s,x)=>s+x.mal,0);
  else if(G.vue=="choisir")q=.62;
  else if(G.vue=="issue")q=[.7,.4,.12,0][noeud(h).v]??.1;
  else if(h){const n=noeud(h),d=h.pas.at(-1);q=(conte(h).petit?.14:.24)+.15*h.mal+(n.u&&G.vue!="suite"?.18:0)+(n.u?.05*(h.act||0):0)+(d?[.16,.06,-.05,-.12][d.v]:0)}
  return Math.max(0,Math.min(1,q+(G.vue=="issue"?0:bas)));
}
function ambiance(){
  if(!G||G.v!=3||$("garde").hidden)return;const h=G.H[G.hi],a=h&&IMM[h.id]?.amb,urg=G.vue=="scene"&&!!noeud(h).u;
  if(urg&&MUS.urg!=h.id+h.nd)MUS.depuis=performance.now();MUS.urg=urg?h.id+h.nd:0;
  musique(h&&["scene","chapitre","suite","issue"].includes(G.vue)?h.id=="noel"?"noel":a||{urg:"urgences",mat:"pediatrie",psy:"nuit",tec:"serveur"}[conte(h).l]||"nuit":"calme",["bilan","lendemain","question"].includes(G.vue)?.05:tension());
}
function dessN(haut){
  const p=$("gp"),h=G.H[G.hi];ambiance();const cle=G.vue+G.hi+(h?.nd||"")+G.ici,neuf=cle!=vueAv;vueAv=cle;
  if(G.vue=="debut"){p.innerHTML=duo(decor(),`<h1>${NIV[G.k][0]}</h1><p style="font-size:20px;margin:16px 0">Il est 20 h. Vous êtes chez vous, le téléphone de garde est sur la table. L'hôpital est à ${route()} minutes.</p><p style="font-size:18px">Pour chaque appel, vous décidez à distance ou vous prenez la route. Entre deux appels, vous choisissez de dormir ou de veiller. Au-delà d'un certain point, la fatigue vous retire des options.</p><button class="bt fort" data-n="go">Commencer la nuit</button>`)}
  else if(G.vue=="repos"){const s=prochain(),actifs=G.H.filter(x=>!x.fin&&x.pas.length).length,attente=G.H.filter(x=>!x.fin&&x.pas.length).map(x=>`« ${conte(x).t} »`);
    p.innerHTML=duo(decor()+teteN(),`<h2>${G.mot?"Et maintenant ?":G.ici?"Plus rien ne sonne":"Le téléphone se tait"}</h2>${G.mot?`<p class="repere">${G.mot}</p>`:`<p style="font-size:18px">${attente.length?`Vous attendez des nouvelles : ${attente.join(" et ")}. Le service vous rappellera.`:"Pour l'instant, tout est calme."}${G.ft>=74?" Vous relisez la même ligne pour la troisième fois.":G.ft>=60?" Vos yeux piquent.":""}</p>`}<div class="choixg">${G.ici?
      boutN("chambre","Dormir dans la chambre de garde","Le lit grince, mais vous êtes sur place.")+boutN("rentrer","Rentrer dormir chez vous",`${route()} minutes de route, puis un vrai sommeil.`)+(G.rp.tour?"":boutN("tour","Faire le tour des services","Vous verrez ce qu'on ne vous dit pas au téléphone."))+boutN("veiller","Rester éveillé au bureau","Vous décrocherez tout de suite."):
      boutN("dormir","Vous recoucher","Vous récupérez. La sonnerie vous réveillera.")+boutN("vibreur","Vous recoucher, téléphone en vibreur","Vous récupérez mieux, si vous l'entendez.")+(G.rp.rappel?"":boutN("rappel","Rappeler le service avant de dormir","Utile s'il reste un doute. Agaçant sinon."))+boutN("veiller","Rester debout, le téléphone à la main","Vous décrocherez tout de suite.")+(actifs?boutN("aller","Partir pour l'hôpital sans attendre",`${route()} minutes de route.`):"")}</div>`)}
  else if(G.vue=="choisir"){const A=enSonne();p.innerHTML=duo(decor({l:lieuDe(A[0][0]),sonne:1})+teteN(),`<h2>${A.length} appels en même temps</h2><p style="font-size:18px">Le second attendra que le premier soit réglé.</p>${A.map(([x,i])=>`<button class="appel${neuf?" pire":""}" style="${peint(lieuDe(x))}" data-h="${i}"><span><strong>${titreDe(x)}</strong>${LIEU[lieuDe(x)][0]}, ${noeud(x).w}</span><b><small>${x.pas.length?"suite":"nouveau"}</small></b></button>`).join("")}`);if(neuf)bruit("tel")}
  else if(G.vue=="chapitre"){const M=imm(h),c=conte(h);p.innerHTML=duo(`<div class="tab">${cadreV(M.vue,M.p,[],1)}${coin()}</div>`,`<div class="chapi" style="${peint(c.l)}"><p>${G.ici?"On vous cherche dans le couloir":"Le téléphone sonne"}</p><h1>${c.t}</h1></div><button class="bt fort sonne" data-n="decroche">${G.ici?"Aller voir":"Décrocher"}</button>`);if(neuf)bruit("tel")}
  else if(G.vue=="scene"){h.ask??=[];h.obs??=[];h.notes??=[];const n=noeud(h),M=imm(h),L=dispo(h),pre=h.pas.at(-1),l=lieuDe(h),W=n.w[0].toUpperCase()+n.w.slice(1),peut=!G.ici&&!conte(h).petit,R=h.rep,parle=neuf||R?.r&&!R.o;
    const V=M||{vue:PVUE[h.id]||LVUE[l],p:{n:3},qui:[metier(n.w)],q:[],o:[],dit:""},qs=G.ici?V.qui:[V.tel||V.qui[0]],QR=V.q.map((q,i)=>[q,i]).filter(([q,i])=>!h.ask.includes(i)),OR=G.ici?V.o.map((o,i)=>[o,i]).filter(([o,i])=>!h.obs.includes(i)):[];
    p.innerHTML=duo(`<div class="tab${neuf&&!G.ici?" sonne":""}">${cadreV(V.vue,V.p,qs,G.ici,parle)}${coin()}${OR.map(([o,i])=>`<button class="point" data-ob="${i}" style="left:${o[0]}%;top:calc((100% - 36px)*${o[1]/100})" aria-label="Examiner : ${o[2]}"><i></i></button>`).join("")}</div>`,`${R?R.doc?`<div class="doc"><strong>${R.doc.t}</strong>${R.doc.l.map(x=>`<p>${x}</p>`).join("")}</div>`:`<div class="bul${R.o?" vu":""}" style="${peint(l)}"><b>${R.o||R.q}</b><p>${mots(R.r)}</p></div>`:V.dit?`<div class="bul" style="${peint(l)}"><b>${W}${G.ici?"":", au téléphone"}</b><p>${neuf?mots("« "+V.dit+" »"):"« "+V.dit+" »"}</p></div>`:""}
    <div class="recit"><h2>${titreDe(h)}</h2>${pre&&!R?`<p class="avant">À ${hh(pre.m)}, vous avez choisi de ${de(conte(h).n[pre.nd].c[pre.c][0])}.</p>`:""}${R?`<details><summary>Relire la situation</summary>`:""}<p>${V.dit?"":`${W}${G.ici?"":", au téléphone"} : `}${V.dit?n.x:mini(n.x)}${G.ici&&n.ici?" "+n.ici:""}</p>${R?"</details>":""}</div>
    ${h.notes.map(t=>`<p class="repere">${t}</p>`).join("")}${effets(h.eff||[])}${h.dm?`<p class="repere">${h.dm}</p>`:""}
    ${QR.length||OR.length?`<div class="quest"><h3>Avant de décider</h3>${QR.map(([q,i])=>`<button data-qu="${i}">${q[0]}</button>`).join("")}${OR.map(([o,i])=>`<button data-ob="${i}">Examiner : ${mini(o[2])}</button>`).join("")}</div>`:""}
    <h3 class="dec">Votre décision</h3><div class="choixg">${L.map(x=>`<button data-c="${x.i}"${x.non?" disabled":""}${x.o.su?' class="idee"':""}><span>${x.c[0]}${x.non?`<small>${x.non}</small>`:""}</span><b>${duree(x.c[1]+(x.o.va&&!G.ici?route():0))}</b></button>`).join("")}</div>
    <div class="outils">${peut?`<button class="bt" data-n="venir">Prendre la route (${route()} min)</button>`:""}${h.dit?"":`<button class="bt" data-n="chef">Réveiller le directeur</button>`}</div>`);if(neuf&&!G.ici&&(h.nd!="a"||conte(h).petit))bruit("tel");h.dm=""}
  else if(G.vue=="suite"){const d=h.pas.at(-1),v=d.v,M=imm(h,d.nd),nn=conte(h).n[d.nd],l=nn.l||conte(h).l;p.innerHTML=duo(`<div class="tab ${neuf&&!v?"choc":""}">${cadreV(M?.vue||PVUE[h.id]||LVUE[l],M?M.p:{n:3},M?G.ici?M.qui:[M.tel||M.qui[0]]:[metier(nn.w)],G.ici)}${coin()}</div>`,`<div class="scene ${neuf&&v?"entre":""}" style="${peint(l)};margin-top:0"><p class="suite" style="margin:0">${h.mot}</p></div>${effets(h.ef)}${jauges()}<div style="height:8px"></div>${filN()}<button class="bt fort" data-n="suite">Continuer</button>`)}
  else if(G.vue=="issue"){const z=noeud(h),pt=conte(h).petit,d=h.pas.at(-1),M=d&&imm(h,d.nd);p.innerHTML=duo(M?`<div class="tab">${cadreV(M.vue,z.v>1?{...M.p,etin:0,alarme:0,gyro:0,chute:0,eau:Math.min(1,M.p.eau||0)}:M.p,[],1)}${coin()}</div>`:decor({l:conte(h).l})+teteN(),`<div class="fin ${neuf?"entre":""}" style="--c:${COUL[z.v]};--t:${z.v?"#262624":"#fff"}"><p>${pt?conte(h).t:`Fin de « ${conte(h).t} »`}</p><h2>${pt?["L'affaire laisse des traces","Un peu juste","C'est réglé","Bien vu"][z.v]:z.f}</h2><p>${z.x}</p></div>${h.neuve?`<p class="repere">Fin découverte. Vous en connaissez ${E.z_fins?.l.length||1} sur ${NBF}.</p>`:""}${filN()}<button class="bt fort" data-n="suite">Continuer</button>`);if(neuf)bruit(z.v>1?"fin":"mal")}
  else if(G.vue=="question"){p.innerHTML=duo(decor(),`<h1>8 h, le directeur</h1><div class="scene" style="${peint(conte(h).l)};margin-top:16px"><h2>${conte(h).t}</h2><p>« ${h.dit?"Vous m'aviez appelé, je m'en souviens. Comment en est-on arrivé là ?":"J'ai appris cela dans l'ascenseur. Que s'est-il passé ?"} »</p></div><div class="choixg">${melange([0,1,2],alea(G.gr+99+G.hi)).map(i=>`<button data-rn="${i}"><span>${["Donner les faits, les heures et votre part, puis dire ce qui reste à faire","Répondre que la situation est sous contrôle et que tout figurera dans le rapport écrit","Expliquer que l'équipe de nuit a mal transmis les informations"][i]}</span></button>`).join("")}</div>`)}
  else if(G.vue=="lendemain"){p.innerHTML=duo(`<h1>Le lendemain</h1><div class="scene" style="--c:#f0b91e;--t:#262624;margin-top:16px"><p>Le directeur</p><p class="suite" style="margin:8px 0 0">${G.conf>=75?"« Je dors mieux quand c'est vous. »":G.conf>=55?"« Merci. Rien ne m'a surpris ce matin. »":G.conf>=35?"« J'aurais aimé en savoir plus, et plus tôt. »":"« Nous allons reparler de cette nuit. »"}</p></div>${[G.rx,...G.apres||[]].filter(Boolean).map(t=>`<p class="repere">${t}</p>`).join("")}${jauges()}`,`<h2>Ce que votre nuit a changé</h2>${G.H.map(x=>`<div class="nouv" style="${peint(conte(x).l)}"><b style="font-size:12.5px;letter-spacing:-.01em">${LIEU[conte(x).l][0]}</b><div><strong>${conte(x).t}${finDe(x)&&!conte(x).petit?` : ${mini(finDe(x).f)}`:""}</strong><p>${x.jx}</p>${effets(x.jl)}</div></div>`).join("")}<button class="bt fort" data-n="fin">Voir le bilan</button>`)}
  else bilanN();
  gardeG();if(haut)scrollTo(0,0);
}
const de=t=>{t=mini(t);return t.replace(/,.*$/s,"").replace(/^(.{70}[^ ]*).*$/s,"$1…")};
const NBF=HK.reduce((s,k)=>s+Object.values(HIST[k].n).filter(n=>n.f).length,0);
const styN=()=>G.dep>2?"P":G.dodo>=300?"S":G.veil>150||G.ft>75?"N":G.dep==0?"L":"P",pasN=()=>G.H.flatMap(h=>h.pas).sort((a,b)=>a.m-b.m);
function bilanN(){
  const s=G.s,st=styN(),F=E.z_fins?.l.length||0;
  $("gp").innerHTML=`${duo(`<h1>${s>=78?"Belle garde":s>=60?"Garde tenue":s>=42?"Nuit agitée":"Quelle nuit"}</h1><div class="note">${s}</div>${filN(1)}<div class="total" style="margin-top:12px">${[...Object.keys(ASP).map(k=>[ASP[k],G.x[k],POIDS[k],ACOUL[k]]),["Directeur",G.conf,.15,"#55554f"]].map(([n,v,p,c])=>`<div><i style="--c:${v<35?"#d1342b":c};width:${Math.round(v)}%"></i><span>${n}</span><b>${Math.round(v)}<small> compte pour ${Math.round(p*100)} %</small></b></div>`).join("")}</div>`,
  `<div class="scene" style="--c:#f0b91e;--t:#262624"><h2 style="margin-top:0!important">${STY[st][0]}</h2><p>${STY[st][1]}</p></div><p style="font-size:18px">${G.dep?`Vous avez pris la route ${G.dep} fois`:"Vous n'avez pas pris la route"} et dormi ${duree(Math.round(G.dodo))}. ${F?`Vous connaissez ${F} fin${F>1?"s":""} sur ${NBF}.`:""}</p>
  <button class="bt fort" data-g="part">Partager ma nuit</button><div class="deuxb" style="margin-top:6px"><button class="bt" data-g="copie">Copier le rapport</button><button class="bt" data-n="encore">Une autre nuit</button></div><p id="gmsg" role="status" style="margin-top:12px"></p>`)}
  <h2>Et si vous aviez choisi autrement ?</h2>${G.H.filter(h=>h.pas.length).map(h=>`<details class="filq" name="fil"${conte(h).petit?"":" open"}><summary style="${peint(conte(h).l)}"><b>${hh(h.pas[0].m)}</b><strong>${conte(h).t}${finDe(h)&&!conte(h).petit?` : ${mini(finDe(h).f)}`:""}</strong><i style="background:${COUL[finDe(h)?.v??1]}"></i></summary><div>${h.pas.map(p=>{const n=conte(h).n[p.nd],c=n.c[p.c];return`<div class="pasn"><i style="background:${COUL[p.v]}"></i><div><strong>${hh(p.m)}, ${n.t||conte(h).t}</strong><p>${c[0]}. ${c[4]}</p></div><button class="bt" data-sn="${p.s}">Rejouer d'ici</button></div>`}).join("")}${conte(h).rep?`<p>${conte(h).rep}</p>`:""}</div></details>`).join("")}<button class="bt" style="width:100%;margin-top:12px" data-g="accueil">Fermer</button>`;
}
function rapportN(){
  const d=new Date(+G.date.slice(0,4),+G.date.slice(4,6)-1,+G.date.slice(6)),d2=new Date(+d+864e5),f=x=>x.toLocaleDateString("fr",{day:"numeric",month:"long",year:"numeric"});
  return`Rapport de garde administrative (exercice)\nNuit du ${f(d)} au ${f(d2)}, de 20 h à 8 h\n\n${G.H.filter(h=>h.pas.length).map(h=>`${conte(h).t} (${LIEU[conte(h).l][0]})\n${h.pas.map(p=>{const n=conte(h).n[p.nd],c=n.c[p.c];return`${hh(p.m)}. ${n.x}\nDécision : ${mini(c[0])}.\nSuite : ${c[4]}`}).join("\n")}\n${finDe(h)?`Situation à 8 h : ${finDe(h).x}`:"Affaire transmise à l'équipe de jour."}\nDirecteur prévenu dans la nuit : ${h.dit?"oui":"non"}.`).join("\n\n")}`;
}
function clicN(b){
  const d=b.dataset;
  if(d.sn){const s=G.snap[+d.sn],S=G.snap.slice(0,+d.sn);G=JSON.parse(s.g);G.snap=S;G.jour="";G.rejoue=1;vueAv="";return dessine(true)}
  if(d.qu)return fouille("q",+d.qu);if(d.ob)return fouille("o",+d.ob);if(d.c)return choisitN(+d.c);if(d.h){entre(+d.h);return dessine(true)}
  if(d.rn){const i=+d.rn,h=G.H[G.hi];h.dem=1;G.conf+=[7,-9,-12][i];if(i==2)tou("E-2");G.rx=["Il a noté vos heures et vos raisons. Il vous a remercié d'avoir été clair.","Il avait déjà eu le service au téléphone. Il a noté l'écart.","L'équipe de nuit l'a su avant midi."][i];matinN();return dessine(true)}
  switch(d.n){
    case"go":passe(prochain());suivant();return interlude("veille",0,G.m);
    case"suite":G.mot="";suivant();return dessine(true);
    case"venir":return vient();case"decroche":G.H[G.hi].chap=1;G.vue="scene";vueAv="";return dessine(true);case"mus":ecrit("reglages",{...reg(),mus:!musOK()});ambiance();return dessine();
    case"chef":{const h=G.H[G.hi],n=noeud(h);h.dit=1;passe(4);const grave=n.d||h.mal>0&&!conte(h).petit;G.conf+=grave?8:conte(h).petit?-10:-3;const L=n.c.map((c,i)=>[c[2],i,c[7]||{}]).filter(x=>!(x[2].ici&&!G.ici)).sort((a,b)=>a[0]-b[0]);h.non=L[0][1];
      h.dm=grave?"Le directeur : « Vous avez bien fait. » Il écarte une option.":conte(h).petit?"Le directeur dormait. « Pour ça ? » Il écarte une option et raccroche.":"Le directeur écoute, puis vous rappelle que vous avez une délégation. Il écarte une option.";return dessine()}
    case"fin":G.s=note();G.vue="bilan";if(G.jour&&E["g_"+G.jour]?.n!=3)ecrit("g_"+G.jour,{n:3,s:G.s,v:pasN().map(p=>p.v).join(""),st:styN()});return dessine(true);
    case"encore":return commenceN(G.k,0);
    default:if(d.n)repose(d.n)}
}

