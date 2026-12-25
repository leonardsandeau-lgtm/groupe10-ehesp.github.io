// Cohérence : chaque texte et chaque effet doit coller à ce qui existe dans l'hôpital. Sans écran.
// 1) les effets s'écrivent avec des mots connus ; 2) un texte qui cite un bâtiment a une condition, ou figure dans la liste relue ; 3) trois années jouées, contrôlées mois par mois
const fs=require("fs"),path=require("path"),lit=(f,v)=>eval(fs.readFileSync(path.join(__dirname,"..","annee",f),"utf8")+";"+v);
global.A1N=lit("styles-et-dossiers.js","A1N");global.A1X=lit("constructions.js","A1X");const A=global.A1M=lit("moteur.js","A1M");global.A1Q=lit("patients.js","A1Q");global.A1K=lit("carriere.js","A1K");global.A1P=lit("gens-moteur.js","A1P");const G=lit("agents.js","A1G"),F=lit("evenements.js","A1F"),C=lit("crises-moteur.js","A1C"),UK=A.UK;
let mal=0;const non=(...z)=>{mal++;if(mal<40)console.log("NON",...z)};
/* 1 */
const J=/^(?:[PEDJKORV]|us|o|note|pos|m\.[PEDJ]|z\.(?:k|urg|med|ger|blo)|cap\.(?:urg|med|ger|blo)|lit\.(?:med|ger)|c\.\w+)[+-]\d+$|^(?:emp|gel)\+\d+$|^fil\.(\w+)\+\d+$|^(?:bat|moins|non)\.(\w+)$/;
const T=[];const eff=(o,e)=>{for(const z of(e||"").split(" ").filter(Boolean)){const m=z.match(J);if(!m)non("effet inconnu",o,z);else if(m[1]&&!A1N.FIL[m[1]])non("suite inconnue",o,z);else if(m[2]&&!A.PJ[m[2]])non("bâtiment inconnu",o,z)}};
for(const[k,c]of Object.entries(A1Q.CP)){T.push(["patient "+k,c[3]+" "+c[5]+c[6].map(r=>r[0]+" "+r[3]).join(" "),!!A1Q.NEUF[k]]);c[6].forEach(r=>eff(k,r[2]))}
for(const[k,d]of Object.entries(A1N.DOS)){T.push(["dossier "+k,d.t+" "+d.s+d.c.map(c=>c[0]+" "+c[1]).join(" "),!!d.si]);d.c.forEach(c=>eff(k,c[2]))}
for(const[k,d]of Object.entries(A1N.FIL)){T.push(["histoire "+k,d.t+" "+d.pq+d.c.map(c=>c[0]).join(" "),k!="robot1"&&/^robot/.test(k)||/PJ/.test(d.si+"")]);d.c.forEach(c=>{eff(k,c[2]);if(c[3]&&!A1N.FIL[c[3]])non("suite inconnue",k,c[3])})}
for(const[k,d]of Object.entries(G.EP)){T.push(["agent "+k,d.t+d.c.map(c=>c[0]+" "+c[3]).join(" "),0]);d.c.forEach(c=>{eff(k,c[2]);if(c[4]&&!G.EP[c[4]])non("suite inconnue",k,c[4])})}
for(const[k,d]of Object.entries(G.RG)){T.push(["règle "+k,d.t+d.s+d.c.map(c=>c[0]+c[1]).join(" "),0]);d.c.forEach(c=>eff(k,c[2]))}
for(const e of F.EV){T.push(["événement "+e.id,e.t+(e.c||[]).map(c=>c[0]).join(" "),/PJ/.test(e.r+"")]);(e.c||[]).forEach(c=>eff(e.id,c[2]))}
for(const[k,L]of Object.entries(A1X.CRISE)){if(!C.CR[k])non("crise inconnue",k);for(const[i,f,n]of L){if(!A.PJ[i])non("bâtiment inconnu",k,i);if(!C.CR[k].f[f]||Math.abs(n)!=1)non("front inconnu",k,i)}}
for(const i in A1X.EX)if(!A1X.PJ[i]||A1X.PJ[i].length!=9)non("projet incomplet",i);
/* 2 : ces textes ont été relus, ils tiennent sans le bâtiment */
const RELU=["patient puree","agent hortense1","agent gwen5","histoire maire3"];
for(const[o,t,si]of T)if(!si&&/\bIRM\b|maternité|sage-femme|hélico|dialyse|statue|robot|réanimation\b|rééducation|cancérologie|laboratoire|pédiatrie|coronaro|faculté de médecine/i.test(t)&&!RELU.includes(o))non("cite un bâtiment sans condition :",o,"|",t.match(/.{0,40}(IRM|maternité|sage-femme|hélico|dialyse|statue|robot|réanimation|rééducation|cancéro|laboratoire|pédiatrie|coronaro|faculté)/i)[0]);
/* 3 */
const app=(N,e,u)=>A1N.dure(N,e).split(" ").filter(Boolean).forEach(z=>{const m=z.match(/^([a-zA-Z]+)([+-]\d+)$/),k=m[1],n=+m[2];if(k=="us")N.U[u].us=A.bn(N.U[u].us+n,5);else if(k=="o")N.U[u].o+=n;else if("ORV".includes(k))N.F[{O:"odile",R:"roche",V:"victor"}[k]]+=n;else if(k=="K")N.k+=n;else N.x[k]=A.bn(N.x[k]+n)});
const vu={dos:0,cas:0,neuf:0,bat:0,suite:0,niv:{}},R=n=>Math.random()*n|0;
function suit(N){const o=`année ${N.an} mois ${N.mo}`;for(const u of UK){const q=N.U[u],l=A.ouverts(N,u);for(const k of["p","us","a","o"])if(!Number.isFinite(q[k]))non("nombre perdu",o,u,k);if(u!="urg"&&q.p>l+.6&&!q.li)vu.trop=Math.max(vu.trop||0,q.p-l);if((N.cap2?.[u]||0)>40)non("trop de lits",o,u)}
  for(const k in N.x)if(!(N.x[k]>=0&&N.x[k]<=100))non("jauge hors limites",o,k,N.x[k]);if(!Number.isFinite(N.k))non("réserve perdue",o);
  const P=Object.values(N.PJ).map(p=>p.pl).filter(p=>p!=null);if(new Set(P).size!=P.length)non("deux bâtiments au même endroit",o);if(P.some(p=>p>7)&&!A1X.ok(N,"coins"))non("terrain pas encore acheté",o);
  for(const i in N.PJ)if(A.PJ[i][5]&&N.PJ[i].pl==null)vu.sans=(vu.sans||0)+1}
for(let g=0;g<60;g++){const N=A.etat(1,Object.keys(A.DEP)[g%4],0,"terrain",0,"dg");let mort=0;for(let y=0;y<4;y++){if(y)A.an2(N);A.tour(N);for(let t=0;t<12;t++){N.k=Math.max(N.k,260);N.jet+=4;for(const k in N.x)N.x[k]=Math.max(N.x[k],45);N.avt=0;N.som=90;
  for(const i of Object.keys(A.PJ).sort(()=>Math.random()-.5))if(A.peutP(N,i)){if(A1X.EX[i]?.ap&&!A1X.ok(N,A1X.EX[i].ap))non("étage sans le bâtiment",i);A.lance(N,i,A.libreT(N)[0]);vu.bat++}
  for(const k of N.pt?.cas||[]){vu.cas++;if(A1Q.NEUF[k]){vu.neuf++;if(!A1X.ok(N,A1Q.NEUF[k]))non("patient sans son bâtiment",k)}const r=A1Q.CP[k][6][R(3)];app(N,r[2],A1Q.CP[k][2])}if(N.pt)N.pt.cas=[];
  A.prevoit(N);N.sem=A.tl(N);while(N.sem>0){A.avance(N);if(N.t==0)for(const c of N.cri)if(c.vrai&&c.w==N.w&&!c.ok){c.ok=1;const K=C.cree(N,c.id,c.sev,c.g);for(const b of K.B)if(b.some(z=>!(z>=0)))non("besoin de crise faux",c.id);const B=C.auto(K,R(2));if(B.id!=c.id)non("crise sans nom");const a=N.sui?.length||0;A.choc(N,B);if((N.sui?.length||0)>a)vu.suite++}}
  suit(N);N.mo++;const c=A.clot(N,2);if(c.fin){mort=1;break}
  for(const z of c.L){if(z[0]=="dos"){vu.dos++;const D=A1N.DOS[z[1]];if(z[1]=="irm"&&N.PJ.irm||z[1]=="mater"&&N.PJ.mat||z[1]=="helico"&&N.PJ.heli)non("dossier pour un bâtiment déjà là",z[1]);app(N,D.c[R(3)][2],"med")}if(z[0]=="niv")vu.niv[z[1]]=(vu.niv[z[1]]||0)+1}
  const f=A.filM(N);if(f){if(f=="robot1"&&N.PJ.pharma)non("un robot de trop");if(f=="robot2"&&!N.PJ.pharma)non("robot disparu");app(N,A.filR(N,f,R(A1N.FIL[f].c.length)),A1N.FIL[f].u)}
  if(N.mo<=12)A.tour(N)}if(mort)break}
  if(!mort){const s={};for(const z of N.sui||[])s[A1X.SUITE[z.i][0]]=1}}
console.log("contrôlé :",JSON.stringify(vu));console.log(mal?mal+" incohérences":"tout est cohérent");if(mal)process.exit(1);
