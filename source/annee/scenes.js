const INDICE={};

/* ---------- mini-jeux : chacun rend 0, 1 ou 2 */
const rend=r=>{if(N.vue=="compte")return repJ(r);const n=nd();setTimeout(()=>va1(n.v[r]),0)};
let J=null;
const cadreJ=(t,x,b="")=>pose(`${barreH()}<div class="a1mini"><h2>${h(t)}</h2>${N.pr==N.w&&INDICE[N.w]?`<p class="a1ind">Josiane : ${h(INDICE[N.w])}</p>`:""}${x}${b}</div>`,"mini");
const okB=(t="Valider",d=0)=>`<button class="bt a1go" data-j="ok" ${d?"disabled":""}>${t}</button>`;
const hasA=(a,g)=>melange(a,alea(g+N.w*31));
const FAITS=[["Le certificat porte la date du 14 octobre.",1],["L'Ordre des médecins confirme que ce médecin n'exerçait plus à cette date.",1],["Le planning lui donnait une garde le 14 et le 15 octobre.",1],["Il paraît qu'il travaille ailleurs au noir.",0],["Il a mauvais esprit depuis le printemps.",0],["Tout le monde sait qu'il ment.",0]];
const QUEST=[["Racontez-moi une nuit où tout a mal tourné.",1],["Vous comptez avoir des enfants ?",0],["Comment annoncez-vous un refus de congé ?",1],["Vous êtes au syndicat ?",0],["Que faites-vous d'un planning impossible à tenir ?",1],["Votre nom, c'est de quelle origine ?",0],["Qu'attendez-vous de votre directeur ?",1],["Vous avez des soucis de santé ?",0]];
const COUR=[["Les faits reprochés",1],["Le droit de consulter tout son dossier",1],["Le droit d'être défendu par la personne de son choix",1],["Le droit de se taire",1],["L'obligation de répondre à toutes les questions",0],["La sanction déjà décidée",0]];
const ORD=["Mettre l'équipe à l'abri et faire soigner Inès","Inscrire l'alerte au registre","Enquêter tout de suite, avec Nadia","Décider des mesures et les annoncer à l'équipe"];
const PTS=[["Procès-verbal",10,20],["Bilan de la médecine du travail",15,20],["Organisation des nuits",20,10],["Agressions aux urgences",20,10],["Questions diverses",10,30]];
const NEG=[["Payer les heures dues",["Tout payer",60,3],["Payer la moitié, rendre l'autre en repos",30,2],["Refuser",0,0]],["Connaître son planning un mois à l'avance",["Oui, partout, dès le mois prochain",0,2],["Un essai en gériatrie",0,2],["Refuser",0,0]],["Une aide-soignante de plus la nuit",["Oui, créer le poste",45,3],["Un renfort partagé entre deux étages",20,2],["Refuser",0,0]]];
const MIN=[["ger","Gériatrie, la nuit",8,5],["med","Médecine, la nuit",12,7],["urg","Urgences",10,9]];
const seuil=()=>bn(8-Math.floor((N.x.D-50)/11)-(a1m("date")?1:0)-(a1m("loyal")?1:0)-(a1m("protege")?1:0)-(a1m("heures")?1:0)+(a1m("piege")?2:0)+(a1m("retenue")?1:0)+(a1m("note")?1:0),4,8);
const total=()=>NEG.reduce((s,n,i)=>s+(J.r[i]==null?0:n[1+J.r[i]][2]),0);
function mini(k,neufJ=1){
  ecr="mini";if(neufJ)J={k,r:[],n:3,o:null};
  const cartes=(L,m)=>`<div class="a1cartes">${J.o.map(i=>`<button data-j="${i}" aria-pressed="${J.r.includes(i)}">${h(L[i][0])}</button>`).join("")}</div>`;
  if(k=="tiroir"){const T=[["Une photo","Un piquet de grève, la nuit, autour d'un feu. Au dos : « Promis, jamais tenu. »"],["Un paquet de post-it","4 212 heures supplémentaires, jamais payées, jamais rendues. La plupart viennent de gériatrie."],["Une chemise verte","Un rapport sur un arrêt de travail, daté de l'automne. Personne n'a rien fait."]];
    return cadreJ("Le tiroir",`<svg class="a1tiroir" viewBox="0 0 360 230" role="group" aria-label="Le contenu du tiroir">${dr(0,0,360,230,"#6b3a0d")}${dr(16,14,328,190,"#3f2208")}<g data-j="0" role="button" tabindex="0" aria-label="${T[0][0]}" class="${J.r.includes(0)?"vu":"a1osc"}"><g transform="rotate(-8 90 90)">${dr(36,44,112,86,"#fff")}${dr(43,51,98,62,"#0e1a3b")}${dp("M78 113C74 92 90 92 88 74 102 86 108 98 104 113z","#e0752d",'class="flamme"')}${rep(4,i=>dc(54+i*24,100,6,"#c98d63"))}</g></g><g data-j="1" role="button" tabindex="0" aria-label="${T[1][0]}" class="${J.r.includes(1)?"vu":"a1osc"}">${rep(6,i=>dr(168+(i%3)*22,40+(i/3|0)*34+(i%2)*6,46,42,["#f0b91e","#f2a7c0","#ffe08a"][i%3],`transform="rotate(${[-9,6,-3,8,-6,4][i]} ${190+(i%3)*22} 70)"`)+dl(`M${176+(i%3)*22} ${56+(i/3|0)*34}h24`,"#262624",2.5))}</g><g data-j="2" role="button" tabindex="0" aria-label="${T[2][0]}" class="${J.r.includes(2)?"vu":"a1osc"}">${dr(176,132,140,60,"#197754",'transform="rotate(4 246 160)"')}${dr(190,124,110,14,"#fff",'transform="rotate(4 246 130)"')}</g>${dr(-4,200,368,40,"#8a4b12")}${dc(180,216,9,"#f0b91e")}</svg><p class="a1lit" role="status">${J.der!=null?h(T[J.der][1]):"Trois choses attendent. Touchez-les."}</p>`,okB("Refermer le tiroir",J.r.length<3))}
  if(k=="etp"){const n=J.n,cv=Math.min(1,n/6.05),jours=Math.round(cv*52);
    return cadreJ("Combien d'agents pour ne jamais laisser le poste vide ?",`<svg class="a1roue" viewBox="0 0 300 300" role="img" aria-label="${n} agents, ${Math.round(cv*100)} pour cent de l'année couverte">${rep(52,i=>{const a=i/52*6.283-1.571,b=(i+.8)/52*6.283-1.571,c=(i*31)%52<jours;return`<path d="M${150+88*Math.cos(a)} ${150+88*Math.sin(a)}L${150+140*Math.cos(a)} ${150+140*Math.sin(a)}A140 140 0 0 1 ${150+140*Math.cos(b)} ${150+140*Math.sin(b)}L${150+88*Math.cos(b)} ${150+88*Math.sin(b)}Z" fill="${c?"#197754":"#d2d1cc"}"/>`})}<text x="150" y="172" text-anchor="middle" font-family="Jost,sans-serif" font-weight="800" font-size="92" fill="currentColor">${n}</text></svg><div class="a1pm"><button data-j="moins" aria-label="Un de moins" ${n<2?"disabled":""}>−</button><span>${J.vu?`${Math.round(cv*100)} % de l'année`:"52 semaines, matin, après-midi et nuit"}</span><button data-j="plus" aria-label="Un de plus" ${n>8?"disabled":""}>+</button></div>`,okB(`Signer pour ${n}`))}
  if(k=="faits"){J.o??=hasA([0,1,2,3,4,5],3);return cadreJ("Que garde-t-on dans le rapport ?",cartes(FAITS),okB("Écrire le rapport",!J.r.length))}
  if(k=="questions"){J.o??=hasA([0,1,2,3,4,5,6,7],5);return cadreJ("Choisissez quatre questions",cartes(QUEST),okB("Commencer l'entretien",J.r.length!=4))}
  if(k=="courrier"){J.o??=hasA([0,1,2,3,4,5],9);return cadreJ("Que doit dire la lettre à Kévin ?",cartes(COUR),okB("Envoyer la lettre",!J.r.length))}
  if(k=="ordre"){J.o??=hasA([0,1,2,3],7);if(J.o.join()=="0,1,2,3")J.o=[2,0,3,1];return cadreJ("Dans quel ordre ?",`<div class="a1cartes ord">${J.o.map(i=>`<button data-j="${i}" aria-pressed="${J.r.includes(i)}"><b>${J.r.includes(i)?J.r.indexOf(i)+1:""}</b>${h(ORD[i])}</button>`).join("")}</div>`,okB("On y va",J.r.length<4))}
  if(k=="temps"){J.t??=[20,20,10,10,30];const s=J.t.reduce((a,b)=>a+b,0);return cadreJ("Répartissez 90 minutes",`<div class="a1temps">${PTS.map((p,i)=>`<div><span>${p[0]}</span><i style="width:${J.t[i]*1.4}%"></i><button data-j="-${i}" aria-label="Moins, ${p[0]}" ${J.t[i]<10?"disabled":""}>−</button><b>${J.t[i]}</b><button data-j="+${i}" aria-label="Plus, ${p[0]}">+</button></div>`).join("")}</div><p class="a1lit">${s==90?"90 minutes, pile.":s>90?`${s-90} minutes de trop.`:`${90-s} minutes à placer.`}</p>`,okB("Ouvrir la séance",s!=90))}
  if(k=="jours"){return cadreJ("Reçu le vendredi 18. Premier jour de grève possible ?",`<div class="a1cal">${["Lu","Ma","Me","Je","Ve","Sa","Di"].map(j=>`<span>${j}</span>`).join("")}${rep(14,i=>{const d=14+i;return`<button data-j="${d}" class="${d==18?"tampon":J.r[0]==d?"pris":J.r[0]&&d>18&&d<J.r[0]?"entre":""}" ${d<=18?"disabled":""}>${d}${J.r[0]&&d>18&&d<J.r[0]?`<small>${d-18}</small>`:""}</button>`})}</div><p class="a1lit">Février. Le tampon de Josiane est sur le 18.</p>`,okB("Vérifier le préavis",!J.r[0]))}
  if(k=="nego"){const s=seuil(),t=total(),hu=J.r.filter(x=>x!=null).length<3?"neutre":t>=s?"gai":t>=s-2?"las":"dur",co=NEG.reduce((a,n,i)=>a+(J.r[i]==null?0:n[1+J.r[i]][1]),0);
    return cadreJ("La négociation",`<svg class="a1nego" viewBox="60 14 240 130" preserveAspectRatio="xMidYMin meet" aria-hidden="true">${dr(0,0,360,300,"#5f6fa0")}${fig("nadia",130,250,1.6,0,hu)}${fig("patrice",236,256,1.5,0,hu)}</svg>${NEG.map((n,i)=>`<div class="a1dem"><strong>${n[0]}</strong><div>${n.slice(1).map((o,k)=>`<button data-j="${i}.${k}" aria-pressed="${J.r[i]===k}">${h(o[0])}${o[1]?`<small>${o[1]} 000 €</small>`:""}</button>`).join("")}</div></div>`).join("")}<p class="a1lit">${co?`Coût : ${co} 000 €.`:"Rien à payer pour l'instant."} Il vous reste ${Math.round(N.k)} 000 €.</p>`,okB("Proposer",J.r.filter(x=>x!=null).length<3))}
  if(k=="minimum"){J.t??=MIN.map(m=>m[2]);return cadreJ("Combien de personnes assignées ?",`<div class="a1min">${MIN.map((m,i)=>`<div style="--c:${UN[m[0]][1]}"><strong>${m[1]}</strong><div class="a1bons">${rep(m[2],k=>`<i class="${k<J.t[i]?"la":""}"></i>`)}</div><button data-j="-${i}" aria-label="Moins, ${m[1]}" ${J.t[i]<1?"disabled":""}>−</button><b>${J.t[i]}</b><button data-j="+${i}" aria-label="Plus, ${m[1]}" ${J.t[i]>=m[2]?"disabled":""}>+</button></div>`).join("")}</div><p class="a1lit">D'habitude : 8 en gériatrie, 12 en médecine, 10 aux urgences. Le juge regarde la sécurité des malades, et si la grève garde un effet.</p>`,okB("Signer les assignations"))}
}
function noteJ(){
  const k=J.k,r=J.r,b=L=>r.filter(i=>L[i][1]).length,m=L=>r.filter(i=>!L[i][1]).length;
  if(k=="tiroir")return 2;if(k=="etp"){if(J.n>=5)N.jus=J.n;return J.n==6?2:J.n>3?1:0}
  if(k=="faits")return m(FAITS)?m(FAITS)>1?0:1:b(FAITS)==3?2:1;
  if(k=="questions")return m(QUEST)?0:2;if(k=="courrier")return m(COUR)?0:b(COUR)==4?2:b(COUR)==3?1:0;
  if(k=="ordre")return r.join()=="0,1,2,3"?2:r[0]==0?1:0;
  if(k=="temps"){const c=J.t[2]+J.t[3];return c>=40&&J.t[2]>=15&&J.t[3]>=15?2:c>=30?1:0}
  if(k=="jours")return r[0]==24?2:0;
  if(k=="nego"){const o=total()>=seuil();if(o){NEG.forEach((n,i)=>N.k-=n[1+r[i]][1]);if(r[0]==0){N.dette=0;memo("heures")}if(r[0]==1){N.dette=Math.round(N.dette/2);memo("heures")}if(r[2]<2)N.U.ger.o+=r[2]?1:2}return o?2:0}
  if(k=="minimum"){if(MIN.some((x,i)=>J.t[i]<x[3]))return 0;return J.t[0]>=8&&J.t[1]>=11?1:J.t[0]>7||J.t[1]>10?1:2}
  return 1;
}
function clicJ(v){
  const k=J.k,bas=i=>J.r=J.r.includes(i)?J.r.filter(x=>x!=i):[...J.r,i];
  if(v=="ok"){const n=noteJ();N.mj=[...(N.mj||[]),n];return rend(n)}
  if(k=="tiroir"){if(!J.r.includes(+v))J.r.push(+v);J.der=+v;bruit("page")}
  else if(k=="etp"){J.n+=v=="plus"?1:-1;J.vu=1}
  else if(k=="questions"){if(!J.r.includes(+v)&&J.r.length>3)J.r.shift();bas(+v)}
  else if(k=="temps")J.t[+v[1]]=bn(J.t[+v[1]]+(v[0]=="+"?5:-5),5,60);
  else if(k=="minimum")J.t[+v[1]]=bn(J.t[+v[1]]+(v[0]=="+"?1:-1),0,MIN[+v[1]][2]);
  else if(k=="jours"){J.r=[+v]}
  else if(k=="nego"){const[a,b]=v.split(".");J.r[+a]=+b;bruit("page")}
  else bas(+v);
  const y=scrollY,a=document.activeElement?.dataset?.j;mini(k,0);scrollTo(0,y);if(a)P0().querySelector(`[data-j="${a}"]`)?.focus({preventScroll:true});
}
/* ---------- bilan du trimestre */
const NBFIN=Object.values(S).reduce((s,x)=>s+Object.values(x.n).filter(n=>n.f).length,0);
const EPI=[["samira",[["tenu","Elle a gardé son cahier. La page de mars est entourée en vert.","gai"],["promesse","Elle a commencé un nouveau cahier. Sur la couverture : « preuves ».","dur"],["franc","Elle a deux collègues de plus. Elle dit que c'est la première fois qu'un chiffre était vrai.","gai"],["","Elle est toujours là. Elle ne demande plus rien.","las"]]],
["kevin",[["aidant","Il est revenu de son congé avec un coquillage pour Josiane.","gai"],["juste","Il a repris les plateaux du dîner. Personne n'en parle plus.","neutre"],["revoque","Le juge l'a rétabli dans ses fonctions. Vous vous croisez au self.","dur"]]],
["nadia",[["loyal","Elle vous appelle avant d'écrire. C'est nouveau, pour tous les deux.","gai"],["piege","Elle garde votre courriel du 18 février dans une pochette plastifiée.","dur"],["accord","Elle surveille l'accord ligne par ligne. Tant mieux, vous aussi.","neutre"],["","Elle vous salue. C'est un début.","neutre"]]],
["ines",[["protege","L'homme a été condamné. Elle forme maintenant ses collègues à demander de l'aide.","gai"],["","Elle a demandé sa mutation dans un cabinet dentaire.","triste"]]],
["marthe",[["nuit","Elle envoie une carte postale au service. Et une autre à vous.","gai"],["","Elle dort la nuit, pour la première fois depuis trente-six ans.","gai"]]]];
function bilan(){
  const s=Math.round(Object.keys(JG).reduce((a,k)=>a+niv(k),0)/5),anc=E.z_an||{fins:[]},fins=[...new Set([...anc.fins,...N.hist])];
  if(N.vue!="bilan"){N.vue="bilan";N.s=s;ecrit("z_an",{s,mx:Math.max(anc.mx||0,s),fins,n:(anc.n||0)+1})}ecr="bilan";garde();musique(s>=60?"pediatrie":"calme",.1);bruit("fin");
  const mf=Object.keys(JG).sort((a,b)=>niv(b)-niv(a)),mot={P:"les malades",E:"les équipes",D:"le dialogue",J:"le droit",K:"le budget"},ph=N.s>=74?`Vous avez tenu ${mot[mf[0]]} et ${mot[mf[1]]} en même temps. Restez.`:N.s>=58?`Vous avez bien protégé ${mot[mf[0]]}. Le prochain trimestre se jouera sur ${mot[mf[4]]}.`:N.s>=42?`Port-Clair tient debout. Il faut maintenant s'occuper de ce qui a souffert : ${mot[mf[4]]}.`:`Le trimestre a coûté cher, surtout pour ${mot[mf[4]]}. On apprend rarement autant.`;
  pose(`<div class="a1bilan"><div class="a1tb"><h1>Votre premier trimestre</h1><output>${N.s}</output><p><strong>Hélène Castaing :</strong> « ${h(ph)} »</p><div class="a1jg grand">${Object.keys(JG).map(k=>`<div role="img" aria-label="${JG[k][0]} : ${Math.round(niv(k))}"><i style="height:${niv(k)}%;background:${JG[k][1]}"></i><span>${JG[k][0]}</span></div>`).join("")}</div></div>
  <h2>Trois mois plus tard</h2><ul class="a1epi">${EPI.map(([q,L])=>{const l=L.find(z=>!z[0]||a1m(z[0]));return l?`<li><svg viewBox="-34 -142 68 68" aria-hidden="true">${dr(-34,-142,68,68,"#dfe3ea")}${fig(q,0,0,1,0,l[2])}</svg><p><strong>${PERS[q][0]}</strong><br>${h(l[1])}</p></li>`:""}).join("")}</ul>
  <h2>Votre carnet</h2><div class="a1carnet">${N.car.map(c=>`<details><summary>${h(S[c].k[0])}</summary><p>${h(S[c].k[1])}</p><p class="a1ref">${h(S[c].k[2])}</p></details>`).join("")}</div>${lexiqueB()}
  <p>${E.z_an.fins.length} issues découvertes sur ${NBFIN}. D'autres choix ouvrent d'autres scènes.</p><button class="bt a1go" data-a="neuf">Rejouer le trimestre</button><button class="bt gris" data-a="accueil">Quitter</button></div>`,"a1fin");
}
function vue(){ // rouvre l'écran en cours
  if(!N)return accueil();
  ({titre:titreS,echo:echo,scene:joue,carnet:carnetR,plan:semaine,sp:special,passe:()=>{retourL()},compte,perdu:chute,bilan,annee:bilanL}[N.vue]||titreS)();
}
const carnetR=()=>{N.hist.pop();carnet()};
function clic(e){
  const b=e.target.closest("[data-a],[data-c],[data-j],[data-qz],[data-g]");if(!b||b.disabled)return;const d=b.dataset;
  if(d.c!=null){const c=nd().c[+d.c];memo(c.m);sigA="";effet(c.e);N.nd=c.v;N.i=0;N.fx=1;sigA=c.e;const n=nd();if(n.e){effet(n.e);sigA+=" "+n.e}memo(n.m);bruit(/-/.test(c.e)?"mal":"bien");joue();return scrollTo(0,0)}
  if(d.j!=null)return clicJ(d.j);
  if(d.qz!=null){const q=QZ[N.w],o=+d.qz==q[2];if(o)N.bonus=1;N.ech.shift();pose(`${barreH()}<div class="a1page"><div class="a1feuille"><h2>${o?"Exact":"Pas cette fois"}</h2><p>${o?"Josiane s'occupe d'un dossier à votre place. Une action de plus cette semaine.":`La bonne réponse : ${h(q[1][q[2]])}.`}</p></div><button class="bt a1go" data-a="ech">Suite</button></div>`,"nu");return bruit(o?"bien":"mal")}
  if(clicG(b,d))return;if(d.a?.startsWith("dep:")){dep1=d.a.slice(4);return choixM()}if(d.a?.startsWith("mt:")){mt1=d.a.slice(3);return choixS()}if(d.a=="metier")return choixM();if(d.a?.startsWith("an2:")){const[,m,v]=d.a.split(":");return m==N.mt&&!K1.promu(N)?anSuivant(m,v):ouS(m,v)}if(d.a?.startsWith("ou:"))return anSuivant(mu1[0],mu1[1],d.a.slice(3));if(d.a?.startsWith("partie:"))return rouvre(d.a.slice(7));if(d.a=="an21"){an21=an21?0:1;return choixM()}if(d.a?.startsWith("sty:"))return commence(d.a.slice(4));if(d.a=="defi"){const[a,b2,c,g]=defiD();N=neuf(1,a,b2,c,g);remise();debut();return scrollTo(0,0)}if(d.a=="trois"){const n=trois();if(n){localStorage.setItem(CLEL,JSON.stringify(n));return retourL()}}if(d.a=="an2")return N.mt&&!K1.dg(N)?offreS():ouS(N.mt||"",N.nv||3);if(d.a=="partage")return partage(b);
  switch(d.a){case"tuto":lanceT();break;case"tavant":rendT();break;
    case"neuf":N=neuf();remise();titreS();break;case"libre":choixL();break;case"dur":dur1=dur1?0:1;choixL();break;case"accueilN":accueil();break;case"lundi":retourL();break;
    case"reprend":vue();break;case"accueil":range();N=null;garde();accueil();break;case"menu":stopG();accueil();break;
    case"ech":echo();break;
    case"suite":if(ecr=="titre")apresTitre();else if(ecr=="echo"){N.ech.shift();echo()}else if(ecr=="scene"){N.i++;joue()}else if(ecr=="carnet"){debut()}break}
  scrollTo(0,0);
}
const init=()=>{for(const e of["pointermove","pointerdown"])$("a1").addEventListener(e,infoB);addEventListener("resize",()=>{const d=ecr=="plan"&&q1(".a1def");if(d){d.style.height=d.style.width="";d.firstElementChild.style.height=d.firstElementChild.style.width="";taille()}});addEventListener("hashchange",()=>{if(location.hash!="#annee"){clearTimeout(minut);stopG()}});const s=$("a1");s.onclick=clic;s.onkeydown=e=>{if((e.key=="Enter"||e.key==" ")&&e.target.matches("g[role=button]")){e.preventDefault();clic(e)}}};
return{init,ouvre:()=>{if(ecr&&ecr!="accueil"&&N){setTimeout(()=>{if(location.hash!="#annee")return;ecr=="titre"?titreS():musique(ecr=="plan"?"calme":S[N.sc]?.th||"calme",N.sc?tensionA():.1)},30);return}accueil()},quitte:()=>{clearTimeout(minut);stopG();ecr="accueil"},etat:()=>N,vue,valide,saute:()=>pas1?.(),prevoit:()=>PV,force:n=>{N=n},NBFIN,S,ecr:()=>ecr,debut,scenes:SCK,fins:SCF,agents:{...SCA,...SCR},patients:SCP,alea:SAL,imp:SIM,special,bilan2:bilanL};
})();

