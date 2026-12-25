/* La garde : une nuit où chaque décision a une suite, dans la nuit puis le lendemain */
const LIEU={urg:["Urgences","#d1342b","#fff"],mat:["Maternité","#f2a7c0","#262624"],psy:["Psychiatrie","#7fb2d9","#262624"],srv:["Services","#4fae88","#1b2a22"],tec:["Technique","#f0b91e","#262624"],dir:["Standard","#e9e8e4","#262624"]},LK=Object.keys(LIEU);
const ASP={P:"Patients",E:"Équipes",D:"Droit",I:"Image",B:"Budget"},ACOUL={P:"#1d8460",E:"#4f7fc4",D:"#7a5bb0",I:"#a8527c",B:"#8a6d10"},EQ={T:["Technique","Le technicien",80],S:["Sécurité","La sécurité",60],C:["Cadre","Le cadre",70],M:["Médecin","Le médecin",60]};
const lettres=a=>a.map((n,i)=>n?"PEX"[i]+n:"").filter(Boolean).join(" ");
const AP={};
for(const a of APPELS){const s=SUITES[a[0]];AP[a[0]]={id:a[0],l:a[1],g:a[2],d:a[3],r:a[4],t:a[5],x:a[6],w:a[7],rep:a[9],base:true,o:a[8].map((o,i)=>{const z=s[i+1];return{t:o[0],m:o[1],v:o[2],s:o[3],e:lettres(o[4]).replace("X",s[0]),x:o[5],eq:z[0],dl:z[1],n:z[2],ne:z[3],j:z[4],je:z[5],f:z[6]?.f,q:z[6]?.q}})}}
for(const a of NES)AP[a[0]]={id:a[0],l:a[1],g:a[2],d:a[3],r:a[4],t:a[5],x:a[6],w:a[7],rep:a[9],o:a[8].map(o=>({t:o[0],m:o[1],v:o[2],s:o[3],e:o[4],x:o[5],eq:o[6],j:o[7],je:o[8]}))};
const jourLocal=(d=new Date())=>`${d.getFullYear()}${String(d.getMonth()+1).padStart(2,"0")}${String(d.getDate()).padStart(2,"0")}`;
const alea=g=>{let s=g>>>0;return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const melange=(a,r)=>{a=[...a];for(let i=a.length;i>1;){const j=r()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const hh=m=>{m=(20*60+m)%1440;return`${String(m/60|0).padStart(2,"0")}:${String(m%60).padStart(2,"0")}`},duree=m=>m<60?`${m} min`:`${m/60|0} h${m%60?" "+String(m%60).padStart(2,"0"):""}`,mini=t=>t[0].toLowerCase()+t.slice(1);
const FIN=720,PAS=2.6;let G=null;
const ordreH=()=>G.L.map((q,i)=>i).sort((a,b)=>(G.L[a].tc??G.L[a].t)-(G.L[b].tc??G.L[b].t)),filH=()=>ordreH().map(i=>G.L[i]);
const enc=()=>G.L[G.iq],opt=q=>q.c==null?null:q.a.o[q.c];
// une partie en cours survit à la fermeture de l'appli
const gardeG=()=>{try{G&&G.vue!="bilan"?localStorage.setItem("premier-poste-garde",JSON.stringify(G,(k,v)=>k=="a"&&v?.id?v.id:v)):localStorage.removeItem("premier-poste-garde")}catch{}};
const reprendG=()=>{try{const g=JSON.parse(localStorage.getItem("premier-poste-garde"));if(!g||![2,3].includes(g.v)||g.jour&&g.jour!=jourLocal())return null;if(g.v==3)return g.H.every(h=>HIST[h.id]||AP[h.id])?g:null;g.L.forEach(q=>q.a=AP[q.a]);return g.L.every(q=>q.a)?g:null}catch{return null}};
function nuit(graine,jour){ // minutes depuis 20 h ; la vague de 3 h fait tomber cinq appels
  const r=alea(graine),j=jour||jourLocal(),fete=/^\d{4}12(2[0-6])$/.test(j);
  let L=melange(Object.values(AP).filter(a=>a.base&&a.id!="noel"&&!(fete&&a.id=="ascenseur")),r);
  const prend=f=>{const i=L.findIndex(f);return i<0?null:L.splice(i,1)[0]},vus=new Set(),neuf=f=>{const a=prend(a=>f(a)&&!vus.has(a.l))||prend(f)||prend(()=>1);vus.add(a.l);return a};
  const soir=[neuf(a=>a.g==2),neuf(a=>a.g==1),neuf(a=>a.g==3),neuf(a=>a.g==2)];vus.clear();
  if(fete&&(graine==+j||r()<.2))soir[0]=AP.noel;
  const vague=[neuf(a=>a.g==3),neuf(a=>a.g==3),neuf(a=>a.g==2),neuf(a=>a.g==2),neuf(a=>a.g==1)],matin=[neuf(a=>a.g==3),neuf(a=>a.g==1),neuf(a=>a.g>1)];
  const A=[];soir.forEach((a,i)=>A.push([a,15+i*62+(r()*35|0)]));melange(vague,r).forEach(a=>A.push([a,420]));matin.forEach((a,i)=>A.push([a,560+i*22+(r()*12|0)]));
  const amis=melange(Object.keys(E).filter(k=>k.startsWith("a_")).map(k=>String(E[k].n||"")).filter(Boolean),Math.random);
  return A.map(([a,t],i)=>({a,t,qui:i%2==0&&amis.length?amis[(i/2)%amis.length]:"",ord:melange([0,1,2],r),etat:"futur",pire:false,tot:{}}));
}
function commence(jour){
  const j=jourLocal(),gr=jour?+j:Math.random()*4e9|0;
  G={v:2,gr,jour:jour?j:"",date:j,m:0,x:{P:48,E:48,D:48,I:48,B:52},av:null,libre:{T:0,S:0,C:0,M:0},renf:2,faits:[],conf:50,nd:0,L:nuit(gr,j),prevu:[],nouv:[],cr:[],dodo:0,st:{v:0,a:0,d:0,t:0},vue:"tableau",iq:-1,rel:[]};
  avance();dessine(true);
}
const lis=(e,m=1)=>(e||"").split(" ").filter(Boolean).map(x=>{const n=+x.slice(1);return[x[0],n>0?Math.floor(n*m):n]}).filter(x=>x[1]);
function touche(L,q){for(const[k,n]of L){G.x[k]=Math.max(0,Math.min(100,G.x[k]+n*PAS));if(q)q.tot[k]=(q.tot[k]||0)+n}return L}
const patience=q=>q.a.d+(q.sup||0)+LIENS.filter(l=>G.faits.includes(l[0])&&(l[1].includes(q.a.id)||l[1].includes(q.a.l))).reduce((s,l)=>s+l[4],0);
function nouveau(id,t,parent){const q={a:AP[id],t,qui:parent>=0?G.L[parent].qui:"",ord:melange([0,1,2],alea(G.gr+G.L.length*7919)),etat:"futur",pire:false,tot:{},parent,neuf:true};G.L.push(q)}
function avance(){
  for(const p of G.prevu.filter(p=>!p.ok&&p.t<=Math.min(G.m,FIN))){
    p.ok=true;const q=G.L[p.i];
    if(p.q&&G.L.filter(x=>x.parent!=null).length<6&&!G.L.some(x=>x.a.id==p.q)){nouveau(p.q,p.t,p.i);q.nt=p.t;q.nx=`Un nouvel appel : « ${AP[p.q].t} ».`;continue}
    q.nt=p.t;q.nx=p.n;q.ne=touche(lis(p.e,rate(q)),q);if(p.n)G.nouv.push(p.i);
  }
  for(const k of"PEDI")if(G.x[k]<32&&G.cr.length<2&&!G.cr.includes(k)&&G.m<650&&G.m>60){G.cr.push(k);nouveau("c_"+k,G.m+15,-1)}
  for(const q of G.L){if(q.etat=="futur"&&q.t<=G.m)q.etat="la";
    if(q.etat=="la"&&!q.pire&&G.m>q.t+patience(q)){q.pire=true;q.neuf=true;touche(lis(q.a.g>2?"P-3 E-1":q.a.g>1?"P-2 E-1":"I-1"),q)}}
  if(G.m>=FIN)for(const q of G.L)if(q.etat!="fait"&&q.etat!="rate"){q.etat="rate";touche(lis(q.a.g>2?"P-3 E-2":"P-1 E-1"),q)}
}
const att=()=>G.L.filter(q=>q.etat=="la").sort((x,y)=>y.pire-x.pire||x.t-y.t),reste=()=>[...G.L.filter(q=>q.etat=="futur").map(q=>q.t),...G.prevu.filter(p=>!p.ok&&p.q&&p.t<FIN).map(p=>p.t)];
const lien=q=>LIENS.filter(l=>G.faits.includes(l[0])&&(l[1].includes(q.a.id)||l[1].includes(q.a.l)));
const temps=(q,o)=>Math.max(1,o.m+lien(q).reduce((s,l)=>s+l[3],0)+(G.x.E<35?5:0));
const pris=(q,o)=>{const aide=lien(q).map(l=>l[5]||"").join("");return[...o.eq].filter(k=>G.libre[k]>G.m&&!aide.includes(k))};
const rate=q=>q.pire0||q.demi?.5:1;
function decide(i){
  const q=enc(),o=q.a.o[i],m=temps(q,o),P=pris(q,o),aide=P.length&&q.renf&&G.renf>0;
  G.av={...G.x};q.c=i;q.tc=G.m;q.etat="fait";q.demi=P.length>0&&!aide;q.pire0=q.pire;G.st[o.s]++;
  if(aide){G.renf--;touche([["B",-1]],q)}
  G.m+=m;for(const k of o.eq)if(!P.includes(k))G.libre[k]=G.m+EQ[k][2];
  q.im=touche(lis(o.e,rate(q)),q);if(q.demi)q.im=[...q.im,...touche(lis(q.a.g>2?"P-2 E-1":"P-1 E-1"),q)];
  if(o.f)G.faits.push(o.f);
  if(o.dl)G.prevu.push({t:G.m+o.dl,i:G.iq,n:o.n,e:o.ne,q:o.q});
  G.nouv=[];avance();G.vue="suite";dessine(true);
}

/* Plan : un faisceau de lignes part du bureau de garde, comme au sol d'un couloir */
const YL=i=>18+i*36,chemin=i=>{const y0=108+(i-2.5)*10,y1=YL(i),x=150-Math.abs(i-2.5)*16;return`M34 ${y0}H${x}V${y1}H232`};
function planG(actif,petit){
  const n={};att().forEach(q=>n[q.a.l]=(n[q.a.l]||0)+1);
  return`<svg id="gplan"${petit?' class="petit"':""} viewBox="0 0 360 216" role="img" aria-label="Plan de l'hôpital"><rect x="0" y="74" width="34" height="68" fill="#fff"/><text x="17" y="108" fill="#152a63" style="fill:#152a63;text-anchor:middle;font-weight:800">ADG</text>
  ${LK.map((k,i)=>`<path class="ligne${n[k]||actif==k?" la":""}" d="${chemin(i)}" stroke="${LIEU[k][1]}"/>`).join("")}${actif?`<path class="fil" id="gfil" d="${chemin(LK.indexOf(actif))}" stroke="${LIEU[actif][1]}"/>`:""}
  ${LK.map((k,i)=>`<circle cx="244" cy="${YL(i)}" r="13" fill="${n[k]||actif==k?LIEU[k][1]:"#24408a"}"/>${n[k]?`<text class="n" x="244" y="${YL(i)+.5}" style="fill:${LIEU[k][2]}">${n[k]}</text>`:""}<text x="265" y="${YL(i)}" opacity="${n[k]||actif==k?1:.55}">${LIEU[k][0]}</text>`).join("")}${actif?'<circle id="gpt" r="8" fill="#fff"/>':""}</svg>`;
}
function deroule(){ // le fil se déroule du bureau jusqu'au service
  const f=$("gfil"),p=$("gpt");if(!f)return;const L=f.getTotalLength(),pose=q=>{f.style.strokeDasharray=L;f.style.strokeDashoffset=L*(1-q);const c=f.getPointAtLength(L*q);p.setAttribute("cx",c.x);p.setAttribute("cy",c.y)};
  if(matchMedia("(prefers-reduced-motion:reduce)").matches){pose(1);return}
  const t0=performance.now(),pas=t=>{if(!f.isConnected)return;const e=Math.min(1,Math.max(0,(t-t0)/750));pose(e<.5?2*e*e:1-(2-2*e)**2/2);if(e<1)requestAnimationFrame(pas)};pose(0);requestAnimationFrame(pas);
}
const jauges=()=>{const o=G.av||G.x;G.av=null;return`<div class="jauges">${Object.keys(ASP).map(k=>{const v=Math.round(G.x[k]);return`<div role="img" aria-label="${ASP[k]} : ${v} sur 100"><i style="--c:${v<35?"#d1342b":ACOUL[k]};--o:${Math.round(o[k])}%;width:${v}%"></i><span>${ASP[k]}</span></div>`}).join("")}</div>`};
const moyens=()=>`<div class="moyens">${Object.keys(EQ).map(k=>{const p=G.libre[k]>G.m;return`<div${p?' class="pris"':""}><b>${EQ[k][0]}</b>${p?hh(G.libre[k]):"libre"}</div>`}).join("")}<div${G.renf?"":' class="pris"'}><b>Renforts</b>${G.renf}</div></div>`;
const tete=()=>`<div class="gtete"><output aria-label="Heure">${hh(Math.min(G.m,FIN))}</output>${jauges()}</div>${moyens()}`;
const peint=l=>`--c:${LIEU[l][1]};--t:${LIEU[l][2]}`,qui=q=>q.qui?`${esc(q.qui)}, ${q.a.r}`:q.a.r[0].toUpperCase()+q.a.r.slice(1);
const effets=M=>{const o={};for(const[k,n]of M)o[k]=(o[k]||0)+n;const L=Object.entries(o).filter(x=>x[1]);return L.length?`<div class="effets">${L.map(([k,n])=>`<span class="${n>0?"plus":"moins"}">${ASP[k]} ${n>0?"+":"−"}${Math.abs(n)}</span>`).join("")}</div>`:""};
const duo=(a,b)=>`<div class="duo"><div>${a}</div><div>${b}</div></div>`;

function vGarde(){if(!G)G=reprendG();if(G)return dessine();
  const j=jourLocal(),d=E["g_"+j]?.n==3?E["g_"+j]:null,H=Object.keys(E).filter(k=>/^g_\d{8}$/.test(k)&&E[k].n==3),mx=H.length?Math.max(...H.map(k=>E[k].s)):0,F=E.z_fins?.l.length||0;
  G={v:3,m:200,H:[],ici:false,x:{},k:2};const dec=decor();G=null;
  $("gp").innerHTML=duo(`<h1>La garde</h1>${dec}<p style="font-size:18px;margin-top:14px">Une histoire dont vous êtes le héros. Chaque décision ouvre une suite et en ferme une autre.</p>${F?`<div class="repere"><strong>${F} fin${F>1?"s":""} découverte${F>1?"s":""} sur ${NBF}</strong></div>`:""}`,`${d?`<div class="repere"><strong>Garde du jour : ${d.s} sur 100</strong>${H.length>1?` Record : ${mx}.`:""}</div><button class="bt" style="width:100%;margin-bottom:16px" data-g="part">Partager ma garde du jour</button>`:`<button class="bt fort" data-g="jour">Prendre la garde du jour</button><p style="margin:10px 0 16px">Une garde de semaine, la même pour tout le monde aujourd'hui. Seule votre première partie compte.</p>`}
  <div class="niveaux">${[1,2,3].map(k=>`<button data-niv="${k}" style="background:${NIV[k][2]};color:${NIV[k][3]}"><strong>${NIV[k][0]}</strong>${NIV[k][1]}</button>`).join("")}<button data-g="libre" style="background:#e9e8e4;color:#262624"><strong>Afflux</strong>Douze appels, des équipes à partager. Il faut trier vite.</button></div>
  <button class="bt" style="width:100%;margin-top:6px" data-g="mus" aria-pressed="${musOK()}">Musique 8 bits : ${musOK()?"oui":"non"}</button><button class="bt" style="width:100%;margin-top:4px" data-g="son" aria-pressed="${reg().son!==false}">Bruitages : ${reg().son!==false?"oui":"non"}</button><button class="bt" style="width:100%;margin-top:4px" data-g="testson">Tester le son</button><p id="gmsg" role="status" style="margin:8px 0 0"></p>
  <p style="margin-top:22px">C'est un jeu : à l'hôpital, suivez la procédure de votre établissement. Les histoires et leurs suites sont inventées.</p>`);
}
const PLANVIDE=()=>{const g=G;G={L:[]};const s=planG();G=g;return s};
function dessine(haut){
  if(G.v==3)return dessN(haut);
  const p=$("gp"),A=att();
  if(G.vue=="tableau"){
    if(!A.length&&!reste().length||G.m>=FIN){G.m=Math.max(G.m,FIN);avance();G.vue="releve";return dessine(true)}
    const N=G.nouv.map(i=>G.L[i]);
    p.innerHTML=duo(tete()+planG(N[0]?.a.l),`${N.length?`<h2>Des nouvelles</h2>${N.map(q=>`<div class="nouv" style="${peint(q.a.l)}"><b>${hh(q.nt)}</b><div><strong>${q.a.t}</strong><p>${q.nx}</p>${effets(q.ne||[])}</div></div>`).join("")}`:""}
    ${A.length?`<h2>${A.length>1?`${A.length} appels. Lequel d'abord ?`:"Un appel"}</h2>${A.map(q=>{const r=G.m-q.t,n=q.neuf;q.neuf=false;return`<button class="appel${n?" pire":""}" style="${peint(q.a.l)}" data-q="${G.L.indexOf(q)}"><span><strong>${q.a.t}</strong>${q.pire?q.a.w:LIEU[q.a.l][0]+", "+(q.qui?esc(q.qui):q.a.r)}</span><b>${q.pire?"!":r||""}<small>${q.pire?"aggravé":r?"min d'attente":"à l'instant"}</small></b></button>`}).join("")}`:`<h2>Tout est calme</h2><button class="bt fort" data-g="dormir">Dormir un peu</button>`}`);
    if(N.length)deroule();
  }else if(G.vue=="appel"){const q=enc(),X=q.ord.map(i=>[i,q.a.o[i],pris(q,q.a.o[i])]),occ=X.some(x=>x[2].length),par=q.parent>=0?G.L[q.parent]:null;
    p.innerHTML=duo(tete()+planG(q.a.l,1),`<div class="scene" style="${peint(q.a.l)}"><p>${qui(q)}</p><h2>${q.a.t}</h2><p>${q.a.x}${q.pire?" "+q.a.w:""}</p></div>
    ${par?`<p class="repere">Suite de votre décision de ${hh(par.tc)} : ${mini(opt(par).t)}.</p>`:q.a.id[1]=="_"?`<p class="repere">Cet appel vient de l'ensemble de vos décisions de la nuit.</p>`:""}${lien(q).map(l=>`<p class="repere">${l[2]}</p>`).join("")}${q.dm?`<p class="repere">${q.dm}</p>`:""}
    <div class="choixg">${X.map(([i,o,P])=>`<button data-o2="${i}"${q.non==i?' class="non"':""}><span>${o.t}${P.length?`<small>${P.map(k=>`${EQ[k][1]} est pris${k=="S"?"e":""} jusqu'à ${hh(G.libre[k])}`).join(". ")}.${q.renf&&G.renf?" Renfort rappelé.":""}</small>`:""}</span><b>${duree(temps(q,o))}</b></button>`).join("")}</div>
    <div class="outils">${occ&&G.renf?`<button class="bt" data-g="renfort" aria-pressed="${!!q.renf}">${q.renf?"Renfort prévu":"Rappeler un renfort"}</button>`:""}${!q.sup&&!q.pire&&G.libre.C<=G.m?`<button class="bt" data-g="cadre">Envoyer le cadre en attendant</button>`:""}${q.dm?"":`<button class="bt" data-g="directeur">Appeler le directeur</button>`}<button class="bt" data-g="retour">Voir les autres appels</button></div>`);deroule();
  }else if(G.vue=="suite"){const q=enc(),o=opt(q),s=G.prevu.find(x=>x.i==G.iq&&!x.ok);
    p.innerHTML=duo(tete()+planG(q.a.l,1),`<div class="scene" style="${peint(q.a.l)}"><p>${q.a.t}</p><p class="suite" style="margin:8px 0 0">${o.x}</p></div>${effets(q.im)}${q.demi?`<p class="repere">Une équipe manquait : votre décision a eu moins d'effet.</p>`:""}${q.pire0?`<p class="repere">L'appel avait déjà mal tourné : votre décision a eu moins d'effet.</p>`:""}${s?`<p class="repere">Des nouvelles sont attendues vers ${hh(Math.round(s.t/10)*10)}.</p>`:""}<button class="bt fort" data-g="suite">Reprendre la garde</button>`);deroule();
  }else if(G.vue=="releve"){
    p.innerHTML=`<h1>8 h, le rapport</h1><p style="font-size:18px;margin-top:16px">Le directeur vous reçoit. Vous avez le temps de quatre sujets. Ce que vous lui transmettez, il peut encore le rattraper.</p><div class="choixg">${ordreH().map(i=>[G.L[i],i]).map(([q,i])=>`<button data-r="${i}" aria-pressed="${G.rel.includes(i)}"><span>${q.a.t}<small>${q.c==null?"Vous n'avez pas répondu.":q.nx&&!/^Un nouvel/.test(q.nx)?q.nx:opt(q).x}</small></span><b>${hh(q.tc??q.t)}</b></button>`).join("")}</div><button class="bt fort" data-g="rapport"${G.rel.length<4?" disabled":""}>Faire mon rapport (${G.rel.length} sur 4)</button>`;
  }else if(G.vue=="question"){const q=enc();
    p.innerHTML=`<h1>« Et ceci ? »</h1><div class="scene" style="${peint(q.a.l)};margin-top:16px"><h2>${q.a.t}</h2><p>Le directeur l'a appris avant vous. Il attend votre réponse.</p></div><div class="choixg">${melange([0,1,2],alea(G.gr+99)).map(i=>`<button data-rep="${i}"><span>${["Donner les faits, les heures et votre décision, puis dire ce qui reste à faire","Répondre que la situation est réglée et que vous l'auriez mentionnée dans le rapport écrit","Expliquer que le cadre de nuit a suivi ce dossier et qu'il pourra lui répondre"][i]}</span></button>`).join("")}</div>`;
  }else if(G.vue=="lendemain"){
    const F=G.L.filter(q=>q.jx).sort((a,b)=>poidsJ(b)-poidsJ(a)).slice(0,6);
    p.innerHTML=duo(`<h1>Le lendemain</h1><div class="scene" style="--c:#f0b91e;--t:#262624;margin-top:16px"><p>Le directeur</p><p class="suite" style="margin:8px 0 0">${G.conf>=75?"« Je dors mieux quand c'est vous. »":G.conf>=55?"« Merci. Rien ne m'a surpris ce matin. »":G.conf>=35?"« J'aurais aimé en savoir plus, et plus tôt. »":"« Nous allons reparler de cette nuit. »"}</p></div>${G.rx?`<p class="repere">${G.rx}</p>`:""}${jauges()}`,`<h2>Ce que votre nuit a changé</h2>${F.map(q=>`<div class="nouv" style="${peint(q.a.l)}"><b>${hh(q.tc??q.t)}</b><div><strong>${q.a.t}</strong><p>${q.jx}</p>${effets(q.jl)}${q.sauve?"<p>Prévenu ce matin, le directeur a limité les dégâts.</p>":""}</div></div>`).join("")}<button class="bt fort" data-g="fin">Voir le bilan</button>`);
  }else bilan();
  gardeG();if(haut)scrollTo(0,0);
}
const poids=q=>q.a.g+(q.pire?1:0)+(q.c==null||opt(q).v==0?2:opt(q).v==1?1:0)+(q.nx&&/^Un nouvel/.test(q.nx)?.5:0),poidsJ=q=>(q.jl||[]).reduce((s,x)=>s+Math.abs(x[1])*(x[1]<0?1.2:1),0)+q.a.g/10;
function rapport(){ // le directeur juge le tri, puis le lendemain arrive
  for(const p of G.prevu.filter(p=>!p.ok)){p.ok=true;const q=G.L[p.i];q.nt=null;q.nx=p.n;q.ne=touche(lis(p.e,rate(q)),q)}
  const T=G.L.map(poids).sort((a,b)=>b-a).slice(0,4).reduce((a,b)=>a+b),R=G.rel.reduce((s,i)=>s+poids(G.L[i]),0);G.conf+=Math.round((R/T-.72)*110);
  const O=G.L.map((q,i)=>i).filter(i=>!G.rel.includes(i)&&!G.L[i].dm&&poids(G.L[i])>=4).sort((a,b)=>poids(G.L[b])-poids(G.L[a]));
  if(O.length){G.iq=O[0];G.vue="question"}else{demain()}
  dessine(true);
}
function demain(){
  G.av={...G.x};G.L.forEach((q,i)=>{const o=opt(q);if(!o){q.jx="L'équipe de jour a trouvé l'appel sans réponse.";q.jl=touche(lis("D-1 E-1"),q);return}
    const L=lis(o.je,rate(q)),neg=L.some(x=>x[1]<0);q.sauve=neg&&G.rel.includes(i);q.jx=o.j;q.jl=touche(q.sauve?L.map(([k,n])=>[k,n<0?n+1:n]).filter(x=>x[1]):L,q)});
  G.conf=Math.max(0,Math.min(100,G.conf));G.vue="lendemain";
}
const STY={v:["Vous allez voir","Vous quittez le bureau pour comprendre. Les équipes apprécient, l'horloge moins."],a:["Vous appelez les bonnes personnes","Médecin, cadre, technicien : vous réunissez avant de décider."],d:["Vous faites confiance","Vous confiez le problème à celui qui sait le régler, et vous passez au suivant."],t:["Vous tranchez","Vous décidez vite et vous l'assumez."]};
const POIDS={P:.28,E:.2,D:.17,I:.1,B:.1},note=()=>Math.round(Object.keys(POIDS).reduce((s,k)=>s+POIDS[k]*G.x[k],0)+.15*G.conf);
const COUL=["#d1342b","#e8893c","#f0b91e","#4fae88"],vaut=q=>q.c==null?0:Math.max(0,opt(q).v-(q.pire0||q.demi?1:0)),style=()=>Object.entries(G.st).sort((a,b)=>b[1]-a[1])[0][0];
function bilan(){
  const s=G.s,st=style(),gr=G.L.filter(q=>q.a.g==3),ok=gr.filter(q=>q.c!=null&&!q.pire0).length,nes=G.L.filter(q=>!q.a.base).length;
  $("gp").innerHTML=`${duo(`<h1>${s>=85?"Belle garde":s>=65?"Garde tenue":s>=45?"Nuit agitée":"Quelle nuit"}</h1><div class="note">${s}</div><div class="nuit" role="img" aria-label="Vos décisions, du rouge au vert">${filH().map(q=>`<i style="--q:${COUL[vaut(q)]}"></i>`).join("")}</div>
  <div class="total">${[...Object.keys(ASP).map(k=>[ASP[k],G.x[k],POIDS[k],ACOUL[k]]),["Directeur",G.conf,.15,"#55554f"]].map(([n,v,p,c])=>`<div><i style="--c:${v<35?"#d1342b":c};width:${Math.round(v)}%"></i><span>${n}</span><b>${Math.round(v)}<small> compte pour ${Math.round(p*100)} %</small></b></div>`).join("")}</div>`,
  `<div class="scene" style="--c:#f0b91e;--t:#262624"><h2 style="margin-top:0!important">${STY[st][0]}</h2><p>${STY[st][1]}</p></div>
  <p style="font-size:18px">Appels graves traités à temps : ${ok} sur ${gr.length}. ${nes?`${nes} appel${nes>1?"s sont venus":" est venu"} de vos décisions.`:"Aucune décision n'a provoqué de nouvel appel."} Vous avez dormi ${duree(G.dodo)}.</p>
  <button class="bt fort" data-g="part">Partager ma note</button><div class="deuxb" style="margin-top:6px"><button class="bt" data-g="copie">Copier le rapport</button><button class="bt" data-g="libre">Refaire une garde</button></div><p id="gmsg" role="status" style="margin-top:12px"></p>`)}
  <h2>Le fil de vos décisions</h2>${filH().map(q=>{const o=opt(q),T=Object.entries(q.tot).filter(x=>x[1]);return`<details class="filq" name="fil"><summary style="${peint(q.a.l)}"><b>${hh(q.tc??q.t)}</b><strong>${q.a.t}</strong><i style="background:${COUL[vaut(q)]}"></i></summary><div>${q.parent>=0?`<p>Provoqué par « ${G.L[q.parent].a.t} ».</p>`:""}
  ${o?`<p><strong>Votre décision.</strong> ${o.t}. ${o.x}</p>${q.nx?`<p><strong>${q.nt?hh(q.nt):"Au matin"}.</strong> ${q.nx}</p>`:""}`:"<p>Vous n'avez pas répondu.</p>"}<p><strong>Le lendemain.</strong> ${q.jx}</p>${effets(T)}${vaut(q)<3?`<p><strong>Mieux.</strong> ${o&&o.v==3?q.pire0?"Répondre plus tôt.":"Attendre d'avoir l'équipe, ou rappeler un renfort.":q.a.o[0].t+"."}</p>`:""}<p>${q.a.rep}</p></div></details>`}).join("")}<button class="bt" style="width:100%;margin-top:12px" data-g="accueil">Fermer</button>`;
}
function texteRapport(){
  const d=new Date(+G.date.slice(0,4),+G.date.slice(4,6)-1,+G.date.slice(6)),d2=new Date(+d+864e5),f=x=>x.toLocaleDateString("fr",{day:"numeric",month:"long",year:"numeric"}),T=ordreH();
  return`Rapport de garde administrative (exercice)\nNuit du ${f(d)} au ${f(d2)}, de 20 h à 8 h\n\n${T.map(i=>{const q=G.L[i],o=opt(q);return`${hh(q.tc??q.t)}, ${LIEU[q.a.l][0]}. ${q.a.t}.\nFaits : ${q.a.x}\n${o?`Décision : ${mini(o.t)}.\nSuites : ${o.x}${q.nx?" "+q.nx:""}`:"Aucune réponse avant 8 h."}`}).join("\n\n")}\n\nSujets signalés au directeur : ${G.rel.map(i=>G.L[i].a.t).join(" ; ")}.`;
}
async function copieT(t,ok){let m=ok;try{await navigator.clipboard.writeText(t)}catch{m=t}const e=$("gmsg");if(e)e.textContent=m}
async function partageG(){
  const o=G?.v==3&&G.s!=null?{s:G.s,v:pasN().map(p=>p.v).join(""),j:G.jour,st:styN(),nv:G.k}:G?.s!=null?{s:G.s,v:filH().map(vaut).join(""),j:G.jour,st:style()}:{...E["g_"+jourLocal()],j:jourLocal()};
  const t=`${o.j?"Garde du jour":o.nv?NIV[o.nv][0]:"Garde d'entraînement"} : ${o.s}/100\n${String(o.v).replace(/\d/g,c=>["🟥","🟧","🟨","🟩"][c]||"")}\n${STY[o.st]?.[0]||""}${location.protocol=="https:"&&!/claude/.test(location.host)?"\n"+location.origin+location.pathname+"#garde":""}`;
  if(navigator.share)try{await navigator.share({text:t});return}catch(e){if(e.name=="AbortError")return}
  copieT(t,"Copié. Collez-le dans votre conversation.");
}
$("gp").onclick=e=>{
  if(saute&&e.target.closest("[data-saute]"))return saute();
  const b=e.target.closest("button");if(!b)return;const d=b.dataset;if(d.niv)return commenceN(+d.niv,0);if(d.g=="son"){ecrit("reglages",{...reg(),son:reg().son===false});bruit("bien");return vGarde()}if(d.g=="testson")return testeSon();if(d.g=="mus"){ecrit("reglages",{...reg(),mus:!musOK()});musOK()?musique("calme"):musStop();return vGarde()}if(d.g=="accueil"||d.g=="libre")musStop();if(d.g=="jour")return commenceN(2,1);if(G?.v==3&&!d.g)return clicN(b);
  if(d.q){G.iq=+d.q;G.vue="appel";return dessine(true)}
  if(d.o2)return decide(+d.o2);
  if(d.r){const i=+d.r;G.rel=G.rel.includes(i)?G.rel.filter(x=>x!=i):[...G.rel,i].slice(-4);return dessine()}
  if(d.rep){const i=+d.rep;G.conf+=[6,-10,-6][i];if(i==2)G.x.E=Math.max(0,G.x.E-PAS);G.rx=["Il a noté vos heures et vos raisons. Il vous a remercié d'avoir été clair.","Il avait déjà eu le service au téléphone. Il a noté l'écart.","Le cadre l'a appris dans l'heure. Il a peu apprécié."][i];demain();return dessine(true)}
  switch(d.g){
    case"jour":return commence(1);case"libre":return commence(0);case"retour":G.vue="tableau";return dessine(true);case"part":return partageG();case"copie":return copieT(G.v==3?rapportN():texteRapport(),"Rapport copié.");
    case"suite":G.vue="tableau";return dessine(true);
    case"renfort":enc().renf=!enc().renf;return dessine();
    case"cadre":{const q=enc();q.sup=20;q.dm0=1;G.libre.C=G.m+30;G.m+=1;avance();return dessine()}
    case"directeur":{const q=enc(),g=q.a.g,V=q.a.o.map((o,i)=>[o.v,i]).sort((a,b)=>a[0]-b[0]);G.nd++;G.m+=4;G.conf+=g>2?G.nd>4?-3:6:g>1?-2:-9;q.non=V[0][1];
      q.dm=g>2?"Le directeur : « Vous avez bien fait de m'appeler. » Il écarte une des trois options.":g>1?"Le directeur vous écoute, puis vous rappelle que vous avez une délégation. Il écarte une des trois options.":"Le directeur dormait. « Pour ça ? » Il écarte une option et raccroche.";avance();return dessine(true)}
    case"dormir":{const s=Math.min(...reste());G.dodo+=Math.max(0,s-G.m);G.m=Math.max(G.m,s);G.nouv=[];avance();return dessine(true)}
    case"rapport":return rapport();
    case"fin":G.s=note();G.vue="bilan";if(G.jour&&E["g_"+G.jour]?.n!=2)ecrit("g_"+G.jour,{n:2,s:G.s,v:filH().map(vaut).join(""),st:style()});return dessine(true);
    case"accueil":G=null;gardeG();vGarde();scrollTo(0,0)}
};


