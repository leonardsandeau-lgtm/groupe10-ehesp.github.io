/* ---------- les parties enregistrées : une fiche par partie, gardée même quand on en commence une autre */
const CLEP=CLEA+"-parties",lisJ=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},parties=()=>(lisJ(CLEP)||[]).filter(n=>n?.libre&&n.cri),avance1=n=>(n.an||1)*20+n.mo;
function ecritP(L){for(L=L.slice(0,8);L.length;L.pop())try{localStorage.setItem(CLEP,JSON.stringify(L));return}catch{}}
/* appelée au début de chaque mois et à la fin de l'année */
function range(){if(!N?.libre||N.tuto!=null)return;N.pid??=Date.now()+"";ecritP([{...N,av0:null,le:Date.now()},...parties().filter(n=>n.pid!=N.pid)])}
/* une seule fois : on récupère ce que les anciennes versions avaient laissé sur l'appareil */
function secours(){const f=CLEA+"-secours";if(localStorage.getItem(f))return;const T=lisJ(CLET)||[],P=z=>{try{return JSON.parse(z)}catch{return null}},V=[lisJ(CLEA),lisJ(CLEL),...(lisJ(CLEL+"-h")||[]),T[0],P(T[1]),...(P(T[2])||[])].filter(n=>n?.v==3&&n.libre&&n.cri&&n.tuto==null),G1={};
  for(const n of V){const k=n.pid||(n.gs?"g"+n.gs:"d"+n.dep+n.sty+(n.an||1)+n.cri[0]?.g);if(!G1[k]||avance1(n)>avance1(G1[k]))G1[k]=n}
  ecritP([...parties(),...Object.entries(G1).map(([k,n])=>({...maj3(n),pid:n.pid||k,av0:null}))]);try{localStorage.setItem(f,"1")}catch{}
  const m=lisJ(CLEA),k=m&&(m.pid||(m.gs&&"g"+m.gs));if(N&&!N.pid&&k)N.pid=k}
const nomP=n=>`Année ${n.an||1}, ${n.mo>12?"terminée":MOIS[Math.max(0,n.mo-1)].toLowerCase()}`,quoiP=n=>`${n.mt?K1.titre(n):"Direction générale"}, à ${nomH(n)}`;
function listeP(){const L=parties().filter(n=>n.pid!=N?.pid);return L.length?`<h2>Vos autres parties</h2><div class="a1modes a1ptg">${L.map(n=>`<button data-a="partie:${n.pid}"><strong>${nomP(n)}</strong><span>${h(quoiP(n))}</span></button>`).join("")}</div>`:""}
function rouvre(id){const n=parties().find(z=>z.pid==id);if(!n)return accueil();range();N=maj3(n);jOuv=null;gSel=null;mQ=null;if(N.vue!="annee")N.vue="plan";remise();garde();vue()}
/* les noms des quatre hôpitaux */
const NH={port:"Port-Clair",caisse:"Saint-Fauché",bout:"Les Hauts-Soupirs",flux:"Villeneuve-la-Pleine"},nomH=n=>NH[n.dep]||NH.port;
