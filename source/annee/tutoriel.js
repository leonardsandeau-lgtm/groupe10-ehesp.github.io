/* ---------- le tutoriel : un mois de janvier guidé, dans les vrais écrans */
/* f : le film. v : les seules cases montrées. n : ce qui entoure ("a" rien, "b" les onglets o et la barre des actions, vide tout). ok : les gestes permis */
const TU=[
{e:"film",f:"arrivee",h:"Premier jour",t:"Je suis Josiane, votre assistante. Venez, on vous attend.",b:"Entrer"},
{e:"film",f:"couloir",h:"Ils vous attendaient",t:"Soigner les malades, garder les équipes, tenir le budget. Votre travail tient là.",b:"Commencer"},
{n:"a",f:"heures",v:['[data-g="jg:D"]'],c:'[data-g="jg:D"]',ok:/^jg:D$/,t:"Une seule jauge pour commencer. Le dialogue est à 48 sur 100, et il baisse. Touchez-le."},
{n:"a",f:"heures",v:['.a1jd>p','.a1jd [data-g="act:heures"]'],c:'.a1jd [data-g="act:heures"]',ok:/^act:heures$/,t:"Voilà pourquoi il baisse. Payez 800 heures."},
{n:"a",f:"payees",v:['[data-g="jg:D"]'],t:"Nadia Ferhat, la syndicaliste, retrouve le sourire. Moins d'heures dues, plus de dialogue."},
{n:"a",f:"valises",v:[".a1dep1"],c:".a1dep1",ok:/^ret:/,va:()=>{jOuv=null},t:"Deux soignants font leurs valises. Ils disent pourquoi : répondez à leur raison."},
{n:"b",o:["si","ag"],f:"restent",v:[],c:'[data-g="ong:ag"]',ok:/^ong:ag$/,va:()=>{sel="ger"},t:"Ils restent. En bas, les carrés jaunes sont vos actions : il vous en reste deux. Ouvrez Agir."},
{n:"b",o:["si","ag"],v:[".a1cds"],c:".a1cds",ok:/^rec:/,t:"La gériatrie est fatiguée. Engagez un groupe pour l'aider."},
{n:"b",o:["si","ag","pj"],f:"bus",v:[],c:'[data-g="ong:pj"]',ok:/^ong:pj$/,t:"Une arrivée prend une à quatre semaines : recrutez toujours en avance. Ouvrez Projets."},
{n:"b",o:["si","ag","pj"],v:['[data-g="pj:repos"]','[data-g^="pose:"]'],c:'[data-g="pj:repos"]',ok:/^(pj:repos|pose:\d+)$/,fin:g=>/^pose/.test(g),t:"Un projet agit jusqu'à la fin de la partie. Lancez la salle de repos."},
{n:"b",o:["si","ag","pj"],f:"chantier",v:[],c:'[data-g="valide"]',ok:/^valide$/,t:"Les travaux commencent. Vous n'avez plus d'action : validez janvier."},
{e:"compte",n:"b",v:["h2",".a1cq"],t:"Janvier est passé. Chaque ligne dit ce qui a changé, et pourquoi."},
{e:"film",f:"rdv",h:"Votre cheffe vous attend fin mars",t:"Hélène Castaing regardera deux jauges. Les deux objectifs atteints : une récompense. Aucun : un avertissement. Au second, vous perdez votre poste.",b:"Voir mon tableau"},
{pop:1,c:".a1jx",t:"Voici tout votre tableau. Cinq jauges, chacune sur 100. Si l'une tombe presque à zéro, la partie s'arrête."},
{c:".a1tab",t:"Vos quatre services. En grand, aujourd'hui. En petit, la fin du mois si vous validez maintenant."},
{c:".a1vs",t:"Et vous. Rester tard donne des actions, mais dormez assez : la route de nuit est dangereuse."},
{c:".a1ob",t:"Vos objectifs restent ici jusqu'au rendez-vous."},
{c:".a1ver",t:"L'encart bleu foncé dit ce qui presse. Payez les heures, gardez de l'argent pour les crises. À vous."}];
const CLET=CLEA+"-avant";
const avantT=()=>{try{return JSON.parse(localStorage.getItem(CLET))}catch{return null}};
function lanceT(){ // la partie en cours est mise de côté
  try{if(N&&N.tuto==null)localStorage.setItem(CLET,JSON.stringify([N,localStorage.getItem(CLEL),localStorage.getItem(CLEL+"-h")]))}catch{}
  N=neuf(1,"port",0,"terrain");N.x.D=48;remise();if(N.obj)N.obj.vu=1;debut();aide=null;N.tuto=0;N.jet=4;jOuv=null;N.cand=[5,1];N.nid=1;N.int=[{id:1,u:"ger",n:2,r:"rythme",f:N.w+M.tl(N),s:0}];N.av0=copie({...N,av0:null});garde();refait();etapeT();scrollTo(0,0)}
function rendT(){const a=avantT();if(!a)return false;try{localStorage.removeItem(CLET);a[1]&&localStorage.setItem(CLEL,a[1]);a[2]&&localStorage.setItem(CLEL+"-h",a[2])}catch{}N=a[0];jOuv=null;remise();garde();vue();return true}
function finT1(){delete N.tuto;delete P0().dataset.tu;try{localStorage.setItem(CLEA+"-tuto","1")}catch{}garde()}
/* ne laisse à l'écran que les éléments voulus, et ce qui les contient */
function montre(p,V){let vu=false;for(const e of p.children){if(e.matches(".a1film,.a1tut")||V.some(s=>e.matches(s))){vu=true;continue}if(V.some(s=>e.querySelector(s))){montre(e,V);vu=true}else e.style.display="none"}return vu}
function filmT(s){ecr="film";pose(nbs(`<div class="kal ksp kfi kft" style="--c:#152a63;--t:#fff">${film(s.f,"")}<div class="ktx"><h1>${s.h}</h1><p class="kgr">${s.t}</p><button class="kgo" data-g="tuto:suite">${s.b}</button><button class="a1ps" data-g="tuto:fin">Passer le tutoriel</button></div></div>`),"nu k");bruit("page");scrollTo(0,0)}
/* place l'écran que demande l'étape */
function etapeT(){const s=TU[N.tuto];if(s.e=="film")return filmT(s);if(s.e=="compte")return ecr=="compte"?coach():compte();if(N.vue=="compte"){N.evq=[];N.sp=[];return debut()}ecr=="plan"?panneau():semaine()}
function coach(){const s=N?.tuto!=null&&TU[N.tuto];q1(".a1tut")?.remove();q1("#a1pan .a1film")?.remove();qn(".a1cible").forEach(e=>e.classList.remove("a1cible"));if(!s){delete P0().dataset.tu;return}if(s.e=="film")return filmT(s);if((s.e||"plan")!=ecr)return;
  const der=N.tuto==TU.length-1,b=document.createElement("div"),pz=pose1!=null,p=$("a1pan"),r=q1(".a1cr");b.className="a1tut";b.setAttribute("role","status");if(s.n)P0().dataset.tu=s.n;else delete P0().dataset.tu;
  if(p&&s.f)p.insertAdjacentHTML("afterbegin",film(s.f));if(s.v)montre(p||r,s.v);qn(".a1ong button").forEach(e=>e.style.display=!s.o||s.o.includes(e.dataset.g.slice(4))?"":"none");
  if(s.pop&&p)[...p.children].forEach((e,i)=>e.style.animation=`a1monte .45s ${Math.min(i,7)*.16}s both`);
  b.innerHTML=`<svg viewBox="-34 -142 68 66" aria-hidden="true">${fig("josiane",0,0,1,1,"gai")}</svg><p>${h(pz?"Construisez-la à côté de la gériatrie : le service voisin en profite le plus.":s.t)}</p><div>${der?`<button data-g="tuto:garde">Continuer cette partie</button>${avantT()?`<button data-g="tuto:avant">Reprendre ma partie d'avant</button>`:`<button data-g="tuto:libre">Choisir un autre hôpital</button>`}`:`${s.ok?"":`<button data-g="tuto:suite">Suite</button>`}<button class="a1ps" data-g="tuto:fin">Passer le tutoriel</button>`}</div>`;
  const v=q1(".a1val");v?v.before(b):r?.prepend(b);
  const c=s.c&&q1(pz?'#a1pan [data-g="pose:4"]':s.c);if(c){c.classList.add("a1cible");if(p?.contains(c)){const y=c.getBoundingClientRect(),z=p.getBoundingClientRect();p.scrollTop+=y.height>z.height?y.top-z.top-8:Math.max(y.bottom-z.bottom+12,Math.min(0,y.top-z.top-12))}}}
function clicG(b,d){if(!d.g||N?.tuto==null||ecr=="passe"||ina)return clicG0(b,d);const[k,v]=d.g.split(":"),s=TU[N.tuto];
  if(k=="tuto"){if(v=="suite"){N.tuto++;TU[N.tuto].va?.();garde();etapeT();return true}finT1();if(v=="avant")rendT();else if(v=="libre")choixL();else if(N.vue=="compte")compte();else ecr=="plan"?(panneau(),maj()):semaine();return true}
  if(!s.ok?.test(d.g))return true;
  if(!s.fin||s.fin(d.g)){N.tuto++;TU[N.tuto].va?.()}
  const r=clicG0(b,d);if(ecr=="plan")coach();garde();return r}
