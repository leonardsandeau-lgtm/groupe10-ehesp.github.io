/* ---------- le tutoriel : un mois de janvier guidé, dans les vrais écrans */
const TU=[
{c:".a1ver",t:"Bonjour, je suis Josiane, votre assistante. Voici l'hôpital en janvier. Le bandeau bleu dit toujours ce qui presse le plus."},
{c:".a1jx",t:"Vos cinq jauges, chacune sur 100. En grand, leur niveau aujourd'hui. À côté, leur niveau à la fin du mois si vous ne faites rien. Si l'une d'elles tombe presque à zéro, vous perdez votre poste."},
{c:'[data-g="jg:D"]',ok:/^jg:D$/,t:"Le dialogue mesure la confiance des agents. Touchez-le pour voir ce qui le fait bouger."},
{c:'.a1jd [data-g="act:heures"]',ok:/^act:heures$/,t:"L'hôpital doit des heures à ses agents. C'est ce qui fait le plus baisser le dialogue. Payez-en 800."},
{c:".a1dep1",ok:/^ret:/,t:"Deux soignants veulent partir, et ils disent pourquoi. Répondez à leur raison. Chaque carré jaune est une action, et vous en avez quelques-unes par mois."},
{c:'[data-g="ong:ag"]',ok:/^ong:ag$/,va:()=>{sel="ger"},t:"Ils restent. Mais la gériatrie est le service le plus fatigué. Ouvrez Agir pour la renforcer."},
{c:".a1cds",ok:/^rec:/,t:"Engagez l'un de ces groupes. Une arrivée prend une à quatre semaines : recrutez avant d'en avoir besoin."},
{c:'[data-g="ong:pj"]',ok:/^ong:pj$/,t:"Il vous reste une action. Ouvrez Projets."},
{c:'[data-g="pj:repos"]',ok:/^(pj:repos|pose:\d+|annule)$/,fin:g=>/^pose/.test(g),t:"Un projet prend du temps, puis il agit jusqu'à la fin de la partie. Lancez la salle de repos, puis choisissez où la construire."},
{c:'[data-g="valide"]',ok:/^valide$/,t:"Vous n'avez plus d'action. Validez janvier et regardez le mois passer."},
{e:"compte",t:"Le mois est fini. Chaque ligne dit ce qui s'est passé, et pourquoi. En dessous, vous lisez ce que vos décisions ont changé."},
{e:"compte",t:"Vous savez l'essentiel. Ne laissez pas monter les heures dues, et gardez de l'argent : il y aura des crises."}];
const CLET=CLEA+"-avant";
const avantT=()=>{try{return JSON.parse(localStorage.getItem(CLET))}catch{return null}};
function lanceT(){ // la partie en cours est mise de côté
  try{if(N&&N.tuto==null)localStorage.setItem(CLET,JSON.stringify([N,localStorage.getItem(CLEL),localStorage.getItem(CLEL+"-h")]))}catch{}
  N=neuf(1,"port",0,"terrain");N.x.D=48;remise();debut();aide=null;N.tuto=0;N.jet=4;jOuv=null;N.cand=[5,1];N.nid=1;N.int=[{id:1,u:"ger",n:2,r:"rythme",f:N.w+M.tl(N),s:0}];N.av0=copie({...N,av0:null});garde();refait();panneau();maj();scrollTo(0,0)}
function rendT(){const a=avantT();if(!a)return false;try{localStorage.removeItem(CLET);a[1]&&localStorage.setItem(CLEL,a[1]);a[2]&&localStorage.setItem(CLEL+"-h",a[2])}catch{}N=a[0];jOuv=null;remise();garde();vue();return true}
function finT1(){delete N.tuto;try{localStorage.setItem(CLEA+"-tuto","1")}catch{}garde()}
function coach(){const s=N?.tuto!=null&&TU[N.tuto];q1(".a1tut")?.remove();qn(".a1cible").forEach(e=>e.classList.remove("a1cible"));if(!s||(s.e||"plan")!=ecr)return;
  const der=N.tuto==TU.length-1,b=document.createElement("div");b.className="a1tut";b.setAttribute("role","status");
  b.innerHTML=`<svg viewBox="-34 -142 68 66" aria-hidden="true">${fig("josiane",0,0,1,0,"gai")}</svg><p>${h(pose1!=null&&N.tuto==8?"Construisez-la à côté de la gériatrie : le service voisin en profite le plus.":s.t)}</p><div>${der?`<button data-g="tuto:garde">Continuer cette partie</button>${avantT()?`<button data-g="tuto:avant">Reprendre ma partie d'avant</button>`:`<button data-g="tuto:libre">Choisir un autre hôpital</button>`}`:`${s.ok?"":`<button data-g="tuto:suite">Suite</button>`}<button class="a1ps" data-g="tuto:fin">Passer le tutoriel</button>`}</div>`;
  const v=q1(".a1val"),r=q1(".a1cr");v?v.before(b):r?.prepend(b);
  const c=s.c&&q1(pose1!=null&&N.tuto==8?'#a1pan [data-g="pose:4"]':s.c);if(c){c.classList.add("a1cible");const p=$("a1pan");if(p?.contains(c)){const y=c.getBoundingClientRect(),z=p.getBoundingClientRect();p.scrollTop+=y.height>z.height?y.top-z.top-8:y.top-z.top-(z.height-y.height)/2}}}
function clicG(b,d){if(!d.g||N?.tuto==null||ecr=="passe"||ina)return clicG0(b,d);const[k,v]=d.g.split(":"),s=TU[N.tuto];
  if(k=="tuto"){if(v=="suite")N.tuto++;else{finT1();if(v=="avant")rendT();if(v=="libre")choixL();if(v=="garde"||v=="fin"){coach();if(ecr=="compte")scrollTo(0,0)}return true}garde();coach();return true}
  if(!s.ok?.test(d.g))return true;
  if(!s.fin||s.fin(d.g)){N.tuto++;TU[N.tuto].va?.()}
  const r=clicG0(b,d);coach();garde();return r}

