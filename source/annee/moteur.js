/* Année 1 : le modèle de l'hôpital, sans aucun dessin. Un pas = une équipe de huit heures, 21 pas par semaine. */
const A1M=(()=>{
/* le hasard : libre, ou fixé par une graine pour le défi du jour */
let R=()=>Math.random();const graine=s=>{s=(s*48271)%2147483646+1;R=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<5;i++)R()};
const VN=A1N,adj=VN.adj,per=(N,k)=>(N.per||{})[k]||0;
const UK=["urg","med","ger","blo"],bn=(x,a=0,b=100)=>Math.max(a,Math.min(b,x)),pio=l=>l[R()*l.length|0];
/*        agents prévus, agents au départ, lits, séjour en pas, arrivées directes par pas */
const D0={urg:[46,44,30,2.5,10.4],med:[58,56,62,18,1.0],ger:[52,46,56,36,.66],blo:[34,33,24,6,3.4]};
/* projets : [nom, prix k€, demi-journées, semaines, coût par semaine, lieu?, pour, contre, ce que ça change] */
const PJ={
repos:["Salle de repos",24,1,2,1,1,"nadia odile","","Les équipes récupèrent plus vite, surtout à côté."],
self:["Self ouvert la nuit",16,1,2,1,1,"nadia odile","victor","Moins de fatigue. La nuit, on mange chaud."],
creche:["Crèche dès 6 heures",45,2,5,3,1,"nadia odile","victor","Moins de départs et d'absences, plus de candidats."],
loge:["Logements",40,2,6,1,1,"roche odile","victor","Un groupe de candidats en plus chaque semaine. Les recrues restent."],
sortie:["Salon de sortie",24,1,3,2,1,"roche odile","","La durée de séjour baisse, surtout à côté."],
garde:["Accueil sécurisé",15,1,1,1,1,"nadia roche","victor","Moins d'agressions. Les urgences soufflent."],
jour:["Chirurgie ambulatoire",55,2,5,0,1,"roche victor","nadia","Plus de séjours au bloc, moins de nuits en médecine."],
pool:["Pool de remplacement",12,2,3,6,0,"nadia odile","victor","Six agents vont chaque jour où il manque du monde."],
plan:["Planning un mois à l'avance",18,2,4,2,0,"nadia","odile","Moins d'absences. Déplacer quelqu'un devient mal vu."],
douze:["Journées de 12 heures",0,2,3,0,0,"victor roche","nadia","Il faut un peu moins de monde. On se fatigue bien plus vite."],
maq:["Maquettes et cycles de travail",14,2,4,0,0,"odile victor","","Chaque poste est calculé, plus rien ne vient de l'habitude."],
ecole:["Institut d'aides-soignants",30,2,5,3,0,"odile nadia","","Trois recrues formées ici toutes les quatre semaines."],
tuteur:["Tuteurs pour les nouveaux",10,1,2,1,0,"odile nadia","","Les recrues arrivent une semaine plus tôt et restent."],
retour:["Entretiens de retour",0,1,2,1,0,"odile","nadia","L'absentéisme baisse, service par service."],
logi:["Logiciel de planning",28,2,4,2,0,"victor odile","","Deux fois moins de dette sociale. La paie tombe juste."],
prime:["Prime de nuit",0,1,1,4,0,"nadia","victor","Moins de départs, moins d'absences la nuit."],
med10:["Dix lits de médecine",62,2,6,3,1,"roche","victor","Dix lits et neuf postes de plus. Rentable si vous trouvez les soignants."],
ger8:["Huit lits de gériatrie",50,2,5,2,1,"roche nadia","victor","Huit lits et sept postes de plus. Les urgences se vident plus vite."],
salle:["Une salle d'opération de plus",100,2,7,4,1,"roche victor","","Six places et huit postes de plus. Les opérations sont ce qui rapporte le plus."],
uhcd:["Lits courts aux urgences",55,2,4,3,1,"roche odile","victor","Huit lits pour 24 heures, et cinq postes. Moins de brancards."],
had:["Hospitalisation à domicile",42,2,5,6,0,"roche","","Les malades de médecine et de gériatrie rentrent chez eux plus tôt."],
codage:["Codage avec le DIM",16,2,3,2,0,"victor","roche","Chaque séjour est mieux décrit, donc mieux payé."]};
Object.assign(PJ,A1X.PJ);
/* terrains : deux par service, l'effet est plus fort chez le voisin */
const TER=[["med",-5.6,1.5],["med",1.5,-5.6],["urg",12,-5.6],["urg",18.6,1.5],["ger",-5.6,12],["ger",1.5,18.6],["blo",18.6,12],["blo",12,18.6],...A1X.TER];
/* candidats : [qui, combien, fatigue apportée, semaines d'attente, fidélité, services où ils excellent, mot] */
const CD=[
["4 infirmières",4,0,3,.6,"","Même promotion. Elles veulent rester ensemble."],
["3 aides-soignantes",3,0,1,1,"ger","Leur clinique ferme. Elles sont libres tout de suite."],
["2 infirmiers",2,0,4,1.2,"","Un couple de Lille. Ils cherchent aussi un logement."],
["2 infirmiers de bloc",2,0,4,1,"blo","Une clinique privée leur propose plus."],
["3 jeunes diplômés",3,0,2,.4,"urg","Ils veulent tout voir, vite."],
["2 aides-soignants de nuit",2,0,2,1.3,"ger","Dix ans de nuits. Ils savent faire."],
["1 infirmière expérimentée",1,0,1,1.8,"med","Partie il y a trois ans, elle veut revenir."],
["2 infirmières venues du privé",2,0,3,1,"urg","Elles ont l'habitude de l'urgence."],
["3 aides-soignants en reconversion",3,0,4,1.3,"ger","Ils travaillaient en usine. Ils pensent rester longtemps."],
["2 infirmières à temps partiel",2,0,2,1.4,"med","Jamais le mercredi."],
["4 infirmiers, contrats d'un an",4,0,2,.3,"","Ils repartiront à la fin du contrat."],
["1 infirmière formatrice",1,0,3,1.6,"med","Elle forme les autres."],
["3 infirmiers",3,0,3,.9,"med","Ils habitent à une heure de route."],
["2 aides de bloc",2,0,3,1.1,"blo","Elles connaissent déjà le chirurgien."]];
/* ce que chaque ouverture ajoute : service, lits, postes au tableau des emplois */
const CAP={med10:["med",10,9],ger8:["ger",8,7],salle:["blo",6,8],uhcd:["urg",8,5],...A1X.CAP};
/* quatre hôpitaux de départ. f transforme l'état */
const DEP={
port:["Port-Clair","Des équipes moyennes, une petite réserve.",N=>{}],
caisse:["Saint-Fauché","La caisse est vide : 70 000 € en réserve et un vieil emprunt. Les équipes, elles, vont bien.",N=>{N.k=70;N.emp.push({k:4,f:60});N.ech=[[12,-55],[34,-45]];N.F.victor=42;N.x.D=60;UK.forEach(u=>N.U[u].us-=8)}],
bout:["Soupirs-sur-Mer","Les équipes sont à bout : dix postes vides, 6 000 heures dues, une réserve correcte.",N=>{N.k=270;N.dette=6000;N.x.D=41;N.x.E=42;for(const[u,n]of[["urg",3],["med",3],["ger",3],["blo",1]]){N.U[u].o-=n;N.U[u].us+=9}}],
flux:["Pleine-Marée","La ville grossit : 8 % de malades en plus toute l'année. Il faudra ouvrir des lits.",N=>{N.flux=1.08;N.k=230;N.F.roche=60}]};
/* les aléas du mois : [nom, effet écrit, durée d'un tour, effets]. Tirés au début de l'année, annoncés au début du mois */
const ALE={
fete:["La fête des gens de mer","12 % de passages en plus aux urgences",{urg:1.12}],
bus:["Grève des bus","5 agents sur cent n'arrivent pas",{abs:.05}],
poches:["Pénurie de poches de perfusion","6 000 € de pharmacie en plus par semaine",{t2:6}],
gaz:["Le gaz augmente","5 000 € d'énergie en plus par semaine",{t3:5}],
don:["Un armateur fait un don","35 000 € pour l'hôpital",{k:35}],
panne:["Le scanner est en panne","10 % d'opérations en moins et des séjours plus longs",{blo:.9,dms:.96}],
gastro:["La gastro dans les équipes","6 agents sur cent malades",{abs:.06}],
clinique:["La clinique ferme trois semaines","15 % d'opérations en plus chez vous",{blo:1.15}],
ecole:["Des étudiants cherchent un poste","Deux groupes de candidats en plus",{cand:2}],
inspec:["L'inspection du travail s'annonce","Le Droit compte double ce mois-ci",{droit:1}],
ehpad:["Un EHPAD du canton ferme une aile","15 % d'entrées en plus en gériatrie",{ger:1.15}],
rattrap:["Un rappel de facturation","L'assurance maladie reprend 28 000 €",{k:-28}],
medecins:["Trois médecins de ville partent en retraite","8 % de malades en plus en médecine et aux urgences",{med:1.08,urg:1.08}],
reportage:["Un reportage télévisé vous montre en exemple","Dialogue +4, et des candidats en plus",{cand:1,D:4}],
cafe:["La machine à café est morte","4 agents sur cent arrivent en retard, et tous de mauvaise humeur",{abs:.04}],
tournage:["Tournage d'une série dans l'hôpital","30 000 € versés. Les faux blessés passent devant les vrais : 6 % de passages en plus",{k:30,urg:1.06}],
corbeau:["Des lettres anonymes circulent","Dialogue −4. Les fautes d'orthographe désignent déjà quelqu'un",{D:-4}],
motards:["Un rassemblement de motards","12 % d'opérations en plus, surtout des tibias",{blo:1.12}],
goelands:["Les goélands ont adopté le parking","8 000 € de pare-brise et de nettoyage",{k:-8}]};
const mel=l=>{l=[...l];for(let i=l.length-1;i>0;i--){const j=R()*(i+1)|0;[l[i],l[j]]=[l[j],l[i]]}return l};
/* les crises de l'année : les semaines ne se chevauchent pas, une seule peut être une fausse alerte */
function tirage(N,dur){const L=[["bronch",[40,43]],["tempete",[7,10]],["canicule",[29,32]]],deja=i=>(N.crv1||[]).includes(i)?1:0,au=mel(["car","chlore","cyber","feu","noir","marins","eau"]).sort((a,b)=>deja(a)-deja(b)),S=[[8,13],[19,27],...(dur?[[34,39]]:[]),[44,49]],n=S.length,C=[];
  for(let i=0;i<n;i++)C.push({id:au[i],w:S[i][0]+(R()*(S[i][1]-S[i][0]+1)|0),vrai:1});
  mel(L).slice(0,dur?3:2).forEach(([id,[a,b]],i)=>C.push({id,w:a+(R()*(b-a+1)|0),an:1,vrai:i==0||R()<.5?1:0}));
  C.sort((a,b)=>a.w-b.w);C.forEach((c,i)=>{c.sev=(dur?1.02:N.an>1?.86:i?.82:.72)+i*.045+R()*.12;c.g=1+(R()*2e9|0);while(C.some(d=>d!==c&&d.w==c.w))c.w++});return C}
function prepare(N,id,dur){N.dep=id;N.dur=dur?1:0;N.emp=[];N.tper=188;N.pret=0;N.ach=0;N.som=78;N.avt=0;N.tut=0;N.tutf=0;N.rc=[];N.cri=tirage(N,dur);const a=mel(Object.keys(ALE));N.ale=Array(14).fill(null);let j=0;for(let m=2;m<=12;m++)if(R()<.72)N.ale[m]=a[j++];
  DEP[id][2](N);if(dur){N.k-=20;N.flux=(N.flux||1)*1.02}N.bud=null;return N}
const etat=(libre,id="port",dur=0,sty="terrain",gr=0,mt)=>{if(gr)graine(gr);const N=etat0(libre);if(libre){prepare(N,id,dur);N.sty=sty;N.gr=gr;N.an=1;if(mt){N.mt=mt;N.nv=mt=="dg"?3:1}N.adj=[];N.fil=[];N.per={};N.cap2={};N.dos=dossiers(1);N.dv=[];VN.STY[sty][3](N);N.ordre=mel(CD.map((_,i)=>i))}const E=reste(N);if(libre){E.part=0;E.entre=0;E.entre0=0;E.bud=eprd(E)}if(gr)R=()=>Math.random();return E};
/* deux grands dossiers la première année, trois la seconde */
const dossiers=(an,vu=[])=>{const l=mel(Object.keys(VN.DOS).filter(k=>!VN.DOS[k].h&&!vu.includes(k)));return(an>1?[2,6,10]:[5,9]).map((m,i)=>l[i]&&[m,l[i]]).filter(Boolean)};
/* l'année 2 : le même hôpital, d'autres règles */
function an2(N){const gr=N.gr;if(gr)graine(gr+777);const v=[...new Set([...(N.dv||[]),...N.dos.map(z=>z[1])])];
  N.crv1=(N.cri||[]).filter(c=>c.vrai).map(c=>c.id);Object.assign(N,{mu:N.mu==2?2:0,an:(N.an||1)+1,w:1,t:0,mo:1,la:null,pr1:null,ret1:N.ret||0,dch1:(N.dch||[]).length,tenues:0,mod:null,cu:null,hrt:0,rc:N.rc.filter(z=>z=="adj"||z=="bras"),fin:null,fb:null,sp:[],evq:[],vus:(N.vus||[]).filter(i=>["rose","spontanee","cadrenuit","arret"].includes(i)),ifaq:Math.max(3,N.ifaq*.7),tarif:N.an>1?Math.max(N.tarif,1)*1.012:N.tarif*.99,indice:N.an>1?N.indice*.5:N.indice,eco:0,voisin:0,urgX:1.06,chir:0,fir:0,firA:0,ac:0,gelm:0,four:0,negw:-20,greveW:-20,greve:0,exo:0,dem:[],pro:null,avt:0,alr:0,dernint:0,nint:0,dmv:0,tutf:0,tut:0,cum:{t2a:0},int:[],part1:N.part,part:0,entre:0,entre0:0,crb1:N.crb||[],crb:[],courbe1:N.courbe,courbe:[],hu:[],hb:[],log:[],ouvr:0});
  N.al={tarif:pio([-.008,-.004,0,.004]),indice:R()<.7,eco:R()<.8,degel:R()<.4};
  for(const i in N.PJ)N.PJ[i].f-=52,N.PJ[i].w-=52;N.att.forEach(a=>a[0]-=52);N.emp.forEach(e=>e.f-=52);N.fil.forEach(f=>f.m-=12);(N.agf||[]).forEach(f=>f.m-=12);(N.sui||[]).forEach(z=>z.f-=52);UK.forEach(u=>{N.U[u].vu=-9});
  N.dette=Math.round(N.dette*.55);N.x.D=bn(Math.max(N.x.D,46)+3);N.plr=0;N.cri=tirage(N,N.dur).map(c=>({...c,sev:c.sev+.07}));const a=mel(Object.keys(ALE));let j=0;N.ale=Array(14).fill(null);for(let m=2;m<=12;m++)if(R()<.8)N.ale[m]=a[j++];N.dos=dossiers(2,v);N.som=bn(N.som+25);{const k=Math.round(N.k);N.k=Math.max(k>90?90+(k-90)*.5:k,N.an>2?120:N.mt?80:-1e3);N.rp=k-Math.round(N.k);N.dpt=0;for(const u of UK){const n=u=="blo"?2:3;N.U[u].o-=n;N.dpt+=n}N.part=0}N.bud=eprd(N);if(gr)R=()=>Math.random();return N}
/* changer d'hôpital : V est une partie neuve dans le nouvel hôpital, A celle qu'on quitte. On emporte sa carrière, pas ses bâtiments ni ses dettes */
function mute(V,A){const k=V.k,d=V.dette,E1=JSON.parse(JSON.stringify(V.emp));for(const z of["an","dv","dos","cri","crb","courbe","agv","age","som","nv","pid","rec","tt","nve"])if(A[z]!=null)V[z]=A[z];V.tarif=A.tarif;V.indice=A.indice;V.hop=(A.hop||1)+1;V.filv=A.filv;an2(V);V.k=Math.max(k,V.an>2?110:70);V.dette=d;V.emp=E1;V.rp=0;V.dpt=0;V.mu=1;V.agf=[];V.nve=A1X.niveau(A);if(V.nve>1)V.PJ[A1X.DEJA[V.dep]]={f:0,w:0,pl:6,ok:1};return V}
/* les seuils de l'année 2, inventés pour le jeu : malades par infirmier le matin */
const RAT={med:12,ger:15},rat=(N,u)=>RAT[u]-Math.min(3,Math.floor((N.mo-1)/3)),ratio=(N,u,p,l)=>l/Math.max(.5,p*.24*(u=="med"?.42:.34));
/* année 2 et suivantes : le nombre de soignants présents qu'il faut pour tenir la limite de l'ARS */
const norme=(N,u,l)=>N.an>1&&RAT[u]?l/((rat(N,u)+.4)*.24*(u=="med"?.42:.34)):0;
/* les postes que la limite impose en plus du besoin. Ils s'ajoutent au tableau des emplois : personne ne peut les refuser */
const imposes=N=>N.an>1&&N.mm?["med","ger"].reduce((s,u)=>s+Math.max(0,Math.ceil((N.mm[u][1]-(N.mm[u][3]??N.mm[u][1]))/.87)),0):0,plafond=N=>N.tper?N.tper+imposes(N):0;
const arrive=(N,u)=>N.mm[u][0]+N.att.filter(a=>a[1]==u).reduce((s,a)=>s+a[2],0)*.85,sousR=(N,u)=>!!N.mm&&!!RAT[u]&&N.an>1&&N.mm[u][1]>(N.mm[u][3]??1e9)&&arrive(N,u)<N.mm[u][1];
const reste=N=>{const C=JSON.parse(JSON.stringify(N));C.w=2;for(let i=0;i<63;i++){pas(C);if(C.t>=21)C.t=0}UK.forEach(u=>{N.U[u].p=C.U[u].p;N.U[u].load=C.U[u].load;N.U[u].pres=C.U[u].pres});N.sej=C.sej;N.mm=C.mm;return N};
/* l'EPRD voté en janvier : ce qu'on prévoit pour l'année, par titre, en milliers d'euros */
const eprd=N=>{const b=budget({...N,sej:null}),o={};for(const k in b.R)o[k]=Math.round(b.R[k]*52);for(const k in b.C)o[k]=Math.round(b.C[k]*52*(k=="t1"?1.02:1));o.int=60;return o};
const mo=(N,k)=>{const v=N.mod?ALE[N.mod][2][k]:undefined;return v&&N.mod=="panne"&&on(N,"irm")?(1+v)/2:v};
const etat0=(libre)=>({w:1,k:libre?200:260,x:{P:62,E:50,D:50,J:50},dette:4212,t:0,q:0,mo:1,al:{tarif:pio([-.004,0,0,.006,.01]),indice:R()<.6,eco:R()<.7,degel:R()<.55},PJ:{},cand:[],att:[],dem:[],F:{odile:56,roche:52,victor:54},courbe:[],tarif:1,indice:0,ifaq:5,cum:{t2a:0},vus:[],greve:0,greveW:-9,part:0,entre:0,libre:libre?1:0,
  U:Object.fromEntries(UK.map(u=>{const d=D0[u];return[u,{c:d[0],o:d[1],a:u=="ger"?.13:.09,us:u=="ger"?60:44,cap:d[2],p:d[2]*.86,li:0,renf:0,vu:0,load:1,fid:1}]}))});
const on=(N,id)=>N.PJ[id]&&N.PJ[id].ok?1:0,fx=(N,id,u)=>on(N,id)?(PJ[id][5]?(TER[N.PJ[id].pl][0]==u?1.7:.7):1):0;
const tete=N=>UK.reduce((s,u)=>s+N.U[u].o,0);
const saison=w=>{const s=(w-1)%52+1;return s<10||s>49?"hiver":s<23?"printemps":s<36?"ete":"automne"};
const grippe=w=>{const s=(w-1)%52+1;return s>=4&&s<=8||s>=50?1:0},chaud=w=>{const s=(w-1)%52+1;return s>=29&&s<=32?1:0},conges=w=>{const s=(w-1)%52+1;return s>=27&&s<=35?1:0};
const litsP=(N,u)=>{let r=0;for(const i in CAP)if(N.PJ[i]?.ok&&CAP[i][0]==u)r+=CAP[i][1];return r};
const ouverts=(N,u)=>Math.max(4,N.U[u].cap-N.U[u].li+((N.cap2||{})[u]||0)+litsP(N,u)-(u=="blo"&&N.F.roche<25?8:0));
const besoin=(N,u)=>Math.max(N.U[u].p,ouverts(N,u)*.6)*D0[u][0]*.9/D0[u][2]*(on(N,"douze")?.955:1)*(1-.03*on(N,"maq"))*(1-.01*on(N,"logi"))*(N.libre?.965*A1X.prod(N,"be",u):1);
const propres=(N,u)=>{const q=N.U[u];return q.o*(1-q.a-(mo(N,"abs")||0))*(conges(N.w)?.88:1)*(N.greve>0?.72:1)};
function presents(N){ // l'équipe de remplacement va là où il manque du monde
  const p={};UK.forEach(u=>p[u]=propres(N,u)+N.U[u].renf);let r=on(N,"pool")?6:0;N.poolou={};
  while(r-->0){const u=[...UK].sort((a,b)=>besoin(N,b)/p[b]-besoin(N,a)/p[a])[0];p[u]++;N.poolou[u]=(N.poolou[u]||0)+1}return p}
/* le budget de la semaine, en milliers d'euros : un hôpital d'environ 20 M€ par an, réparti comme dans le cours (titre 1 : 61 % des charges) */
const TF={urg:.056,med:1.72,ger:2.7,blo:.86}; // recette moyenne par passage ou par séjour
const AILE={urg:6,med:10,ger:10,blo:6};
/* une réserve pleine : l'ARS réduit les aides à la contractualisation, qui sont discrétionnaires */
/* un service qui a déjà plus de 120 % de ce qu'il lui faut, arrivées comprises : le contrôle de gestion refuse */
const trop=(N,u)=>!!N.mm&&arrive(N,u)>N.mm[u][1]*1.2;
const reprise=N=>N.libre?Math.round(bn((N.k-120)*.2,0,60)):0,EQ=60;
function budget(N){const s=N.sej||{},c=N.tarif*(1+.03*on(N,"codage"));const t2a=UK.reduce((a,u)=>a+(s[u]??REF[u])*TF[u]*c,0);
  const ent=Object.keys(N.PJ).reduce((a,i)=>a+(on(N,i)?Math.max(0,PJ[i][4]):0),0),int=UK.reduce((a,u)=>a+N.U[u].renf*(N.libre?2.9+.45*Math.min(6,N.nint||0):2.4),0);
  const R={t2a,migac:.6*imposes(N)+(N.libre?((N.dur?72:83)-(N.an>1?8:0)):60)-(N.eco||0)-(N.libre?EQ+N.w*.16:0),...(N.libre?{equi:EQ-reprise(N)}:{}),ifaq:N.ifaq,fir:6,autres:62+A1X.gain(N)+(N.chp?3.5:0)+Math.max(0,per(N,"k"))},C={t1:tete(N)*.95*(1+N.indice)*(1+(N.libre?N.w*.0004:0))+58,int,t2:(N.libre?29:52)+t2a*(N.libre?.22:.13)-(N.ach||0)+(mo(N,"t2")||0),t3:42+ent-Math.min(0,per(N,"k"))+(N.adj||[]).reduce((a,k)=>a+VN.ADJ[k][4],0)-(adj(N,"maxence")?3:0)-(N.ach||0)+(N.libre?N.w*.28:0)+(mo(N,"t3")||0),t4:27+(N.emp||[]).reduce((a,e)=>a+e.k,0)};
  const r=Object.values(R).reduce((a,b)=>a+b),d=Object.values(C).reduce((a,b)=>a+b);return{R,C,r,d,res:r-d}}
const REF={urg:213,med:61,ger:28,blo:71};
const flux=N=>budget(N).res;
/* le registre : ce qui a fait bouger chaque jauge depuis le début du tour, cause par cause */
const nt=(N,k,c,v)=>{if(!v)return;const l=((N.lj??={})[k]??={});l[c]=(l[c]||0)+v};
const suivi=(f,c)=>(N,...a)=>{const b={...N.x},r=f(N,...a);for(const k in b)nt(N,k,c(...a),N.x[k]-b[k]);return r};
/* partir : cinq raisons, chacune a son poids et sa réponse. Coût : [actions, milliers d'euros par agent] */
const RS={rythme:[1,0],paie:[0,3],logement:[0,4],conflit:[1,0],retraite:null};
const poidsD=(N,u)=>({rythme:(.35+Math.max(0,N.U[u].us-54)/25*2)*(on(N,"plan")?.35:1)*(on(N,"douze")?1.3:1),paie:(.3+N.dette/12000)*(on(N,"prime")?.25:1),logement:(.2+.15*conges(N.w))*(on(N,"loge")?.15:1),conflit:.1+Math.max(0,50-N.x.D)/50,retraite:.25});
const tauxD=(N,u)=>{const p=poidsD(N,u);return bn(Object.values(p).reduce((a,b)=>a+b)*.073*(1-.25*fx(N,"creche",u))/N.U[u].fid,.03,.3)};
function intentions(N){N.int??=[];for(const u of UK){const q=N.U[u],p=poidsD(N,u),t=Object.values(p).reduce((a,b)=>a+b);
  if(!q.rs){q.rs={};for(const k in p)q.rs[k]=R()*.8*p[k]/t}
  const d=q.o*tauxD(N,u)*tl(N)/52;for(const k in p)q.rs[k]+=d*p[k]/t;
  let n=Math.min(3,Math.floor(Object.values(q.rs).reduce((a,b)=>a+b)));if(n<1||q.o<12)continue;
  const k=Object.keys(p).sort((a,b)=>q.rs[b]-q.rs[a])[0];if(k=="retraite")n=1;q.rs[k]-=n;
  N.int.push({p:N.gens?A1P.volontaires(N,u,n):null,id:N.nid=(N.nid||0)+1,u,n,r:k,f:N.w+(N.libre?tl(N):4),s:k!="retraite"&&N.x.D<45?1:0})}}
const resteD=(N,i)=>i.r=="rythme"?N.U[i.u].us<50||!!on(N,"plan"):i.r=="paie"?!!on(N,"prime"):i.r=="logement"?!!on(N,"loge"):i.r=="conflit"?N.x.D>=60:false;
const peutR=(N,i,h)=>!!RS[h]&&i.r!="retraite"&&N.jet>=RS[h][0]&&N.k>=RS[h][1]*i.n&&!(i.e||[]).includes(h);
/* répondre à ceux qui veulent partir. 1 : ils restent. 2 : on connaît leur raison. 0 : ce n'était pas la raison */
function retient(N,id,h){const i=(N.int||[]).find(z=>z.id==id);if(!i||!peutR(N,i,h))return-1;N.jet-=RS[h][0];N.k-=RS[h][1]*i.n;(i.e??=[]).push(h);
  if(h=="rythme")N.U[i.u].us=bn(N.U[i.u].us+1,5);if(h=="paie"){N.x.D=bn(N.x.D-1);nt(N,"D","primes",-1)}if(h=="conflit"){N.x.D=bn(N.x.D+1);nt(N,"D","visites",1)}
  if(h==i.r){for(const z of i.p||[])if(N.gx[z])Object.assign(N.gx[z],{va:0,h:(N.gx[z].h||0)+20});N.int=N.int.filter(z=>z!==i);N.ret=(N.ret||0)+i.n;return 1}
  if(h=="conflit"&&i.s){i.s=0;return 2}return 0}
function pas(N){ // huit heures
  const j=N.t/3|0,h=N.t%3,p=presents(N),ev=[];let sL=0,sU=0,li=0;
  const lib={med:0,ger:0};
  UK.forEach(u=>{const q=N.U[u],d=D0[u];q.load=besoin(N,u)/Math.max(1,p[u]);q.pres=p[u];
    let ar=d[4]*(u=="urg"?(h==2?.53:1.18)*(1+.13*grippe(N.w)+.12*chaud(N.w)):u=="ger"?1+.12*grippe(N.w)+.2*chaud(N.w):u=="blo"?(j>4?0:h==2?0:2.1):1);if(on(N,"jour"))ar*=u=="blo"?1.14:u=="med"?.93:1;
    if(u=="urg")ar*=N.urgX||1;if(u=="blo"&&N.chir>N.w)ar*=.62;ar*=1+(N.x.P-62)*(u=="urg"?(N.libre?.0035:0):N.libre?.0065:.0052);if(N.voisin&&(u=="med"||u=="ger"))ar*=1.28;ar*=(1+Math.min(N.w,60)*.0009)*(N.flux||1)*(mo(N,u)||1)*(1+per(N,u)/100)*(u=="blo"&&on(N,"salle")?1.5:1)*A1X.prod(N,"ar",u);const place=ouverts(N,u);const s=q.p/d[3]/(1+Math.max(0,q.load-1)*1.3)*(u=="blo"&&on(N,"jour")?1.2:1)*(1+.07*fx(N,"sortie",u))*(mo(N,"dms")||1)*(on(N,"had")&&(u=="med"||u=="ger")?1.05:1)*(on(N,"uhcd")&&u=="urg"?1.1:1)*A1X.prod(N,"so",u);q.p-=s;N.sj??={urg:0,med:0,ger:0,blo:0};N.sj[u]+=s;
    if(u=="urg"){N.adm=s*.225;q.p+=ar}else{const v=Math.max(0,place-q.p),e=Math.min(ar,v);q.p+=e;lib[u]=place-q.p}
    N.pass=(N.pass||0)+ar});
  let a=N.adm+N.q;const m=Math.min(a*.76,Math.max(0,lib.med)),g=Math.min(a*.24,Math.max(0,lib.ger));N.U.med.p+=m;N.U.ger.p+=g;a-=m+g;
  const m2=Math.min(a,Math.max(0,lib.med-m));N.U.med.p+=m2;a-=m2;N.q=Math.min(26,a);
  N.U.urg.p=Math.min(N.U.urg.p,38+8*on(N,"uhcd")+10*on(N,"eturg"));
  UK.forEach(u=>{const q=N.U[u],l=q.load+(u=="urg"?N.q*.004:0),d=Math.max(-.22,Math.min(.34,l-1));li+=q.li;
    const rec=1+.35*fx(N,"repos",u);
    q.us+=(d>0?d*2.1*(on(N,"douze")?1.3:1):d*.85*rec); q.us-=(q.us-52)*.014+.06*fx(N,"self",u)+.05*fx(N,"creche",u)+.09*fx(N,"repos",u)+(u=="urg"?.12*on(N,"garde"):0)-.06*on(N,"douze");q.us=bn(q.us,5);
    const ca=.05+.018*grippe(N.w)+Math.pow(q.us/100,1.6)*.24-.018*on(N,"plan")-.01*on(N,"prime")-.022*on(N,"retour")-.008*fx(N,"creche",u)+.01*on(N,"douze");q.a+=(ca-q.a)*.035;q.a=bn(q.a,.03,.4);
    if(d>.03){const v=(besoin(N,u)-p[u])*1.15*(on(N,"logi")?.5:1);N.dette+=v;(N.lh??={})[u]=(N.lh[u]||0)+v}
    sL+=Math.max(0,l-.97);sU+=q.us});
  const xP=A1X.som(N,"p"),xE=A1X.som(N,"e"),xD=A1X.som(N,"d")+(on(N,"plan")?6:0)+(on(N,"prime")?4:0),tP=90-sL/4*150-N.q*1.1-li*.45+xP,tE=112-sU/4*1.12+xE;
  {const v=N.libre&&tP>N.x.P?(N.ap>N.w?.003:.009):N.libre&&!N.dur?.0085:.013;nt(N,"P","temps",(90-N.x.P)*v);nt(N,"P","monde",-sL/4*150*v);nt(N,"P","attente",-N.q*1.1*v);nt(N,"P","lits",-li*.45*v);nt(N,"P","projets",xP*v);N.x.P=bn(N.x.P+(tP-N.x.P)*v)}
  nt(N,"E","temps",(56-N.x.E)*.013);nt(N,"E","fatigue",(56-sU/4*1.12)*.013);nt(N,"E","projets",xE*.013);N.x.E=bn(N.x.E+(tE-N.x.E)*.013);
  nt(N,"D","temps",(68-N.x.D)*.0035);nt(N,"D","heures",-N.dette/190*.0035);nt(N,"D","projets",xD*.0035);
  N.x.D=bn(N.x.D+(68-N.dette/190+xD-N.x.D)*.0035);
  if(N.libre){let ex=0;UK.forEach(u=>ex+=Math.max(0,N.U[u].load-1));const tJ=Math.max(15,80-ex*50-N.dette/260-(UK.some(u=>N.U[u].renf)?6:0)+8*on(N,"maq")+8*on(N,"logi")+4*on(N,"plan")-8*on(N,"douze")+A1X.som(N,"j"));const v=(mo(N,"droit")?2:1)*(tJ<N.x.J?.0042:.007),it=UK.some(u=>N.U[u].renf)?6:0,pj=8*on(N,"maq")+8*on(N,"logi")+4*on(N,"plan")-8*on(N,"douze")+A1X.som(N,"j");nt(N,"J","temps",(80-N.x.J)*v);nt(N,"J","monde",-ex*50*v);nt(N,"J","heures",-N.dette/260*v);nt(N,"J","interim",-it*v);nt(N,"J","projets",pj*v);N.x.J=bn(N.x.J+(tJ-N.x.J)*v)}
  N.F.odile=bn(N.F.odile+(N.x.E*.5+N.x.P*.3+14-N.F.odile)*.004);N.F.roche=bn(N.F.roche+(N.x.P-N.q*2-N.F.roche)*.004);N.F.victor=bn(N.F.victor+(38+N.k*.18-N.F.victor)*.005);
  {const b=budget(N);N.k+=b.res/21;if(N.libre){N.cu??={};for(const k in b.R)N.cu[k]=(N.cu[k]||0)+b.R[k]/21;for(const k in b.C)N.cu[k]=(N.cu[k]||0)+b.C[k]/21}}if(N.greve>0)N.greve--;
  N.my??=Object.fromEntries(UK.map(u=>[u,[0,0,0]]));UK.forEach(u=>{const y=N.my[u];y[0]+=p[u]/21;y[1]+=N.U[u].load*Math.max(1,p[u])/21;y[2]+=N.U[u].p/21});
  N.t++;if(N.t>=21){N.mm=N.my;for(const u of UK){const m=N.mm[u];m[3]=m[1];m[1]=Math.max(m[1],norme(N,u,m[2]))}N.my=null;N.sej=N.sj;N.sj=null;N.cum.t2a+=budget(N).R.t2a;N.pp??=N.x.P;N.ifaq+=(bn((N.x.P-38)/40,0,1.35)*7+bn((N.x.P-N.pp)*.12,0,3)-N.ifaq)*.25;if(N.w%12==0)N.pp=N.x.P}return ev}
/* un tour : une semaine dans le trimestre, un mois dans l'année (4, 4 puis 5 semaines) */
const tl=N=>N.libre?[4,4,5][(N.mo-1)%3]:1;
function semaineS(N){ // ce qui arrive un lundi. N.w est déjà la semaine qui commence
  const ev=[];N.t=0;
  UK.forEach(u=>{const q=N.U[u];if(q.renf){q.renfS=(q.renfS||1)-1;if(q.renfS<1)q.renf=0}});
  N.att=N.att.filter(([w,u,n,f])=>{if(w>N.w)return 1;const q=N.U[u];q.fid=bn((q.fid*q.o+f*n)/(q.o+n),.4,2);q.o+=n;N.entre+=n;ev.push(["arrive",u,n]);return 0});
  const partis=i=>{if(resteD(N,i)){N.ret=(N.ret||0)+i.n;ev.push(["reste",i.u,i.r,i.n]);return}N.U[i.u].o-=i.n;N.part+=i.n;(N.pr1??={})[i.r]=(N.pr1[i.r]||0)+i.n;for(let k=0;k<i.n;k++)ev.push(["part",i.u,i.r])};
  for(const i in N.PJ){const p=N.PJ[i];if(!p.ok&&p.f<=N.w){p.ok=1;ev.push(["pret",i]);if(i=="plan"||i=="prime")N.x.D=bn(N.x.D+4);if(CAP[i]&&N.tper)N.tper+=CAP[i][2]}}
  if(N.sui)N.sui=N.sui.filter(z=>{if(z.f>N.w)return 1;const S=A1X.SUITE[z.i];N.cap2[S[0]]+=S[1];ev.push(["rouvre",z.i]);return 0});
  if(N.int)N.int=N.int.filter(i=>i.f>N.w||(partis(i),0));
  if(on(N,"ecole")&&(N.w-N.PJ.ecole.f)%4==0){const u=[...UK].sort((a,b)=>N.U[b].load-N.U[a].load)[0];N.U[u].o+=3;N.entre+=3;ev.push(["ecole",u])}
  if(N.firA==N.w){const ok=N.x.D+N.x.P>92;if(ok)N.k+=30;ev.push(["fir",ok])}
  if(N.ech)for(const e of N.ech)if(!e[2]&&e[0]<=N.w){e[2]=1;N.k+=e[1];ev.push(["ech",-e[1]])}
  if(N.emp)N.emp=N.emp.filter(e=>e.f>N.w);if(N.four&&N.four<=N.w){N.k-=48;N.four=0;ev.push(["four"])}
  const s=N.w;if(N.libre){
    if(s==2){const v=N.al.tarif;N.tarif*=1+v;ev.push(["tarif",v])}
    if(s==27&&N.al.indice){N.indice+=.012;ev.push(["indice"])}
    if(s==20&&N.al.eco){N.eco=5;ev.push(["eco"])}
    if(s==14){N.urgX=1.13;ev.push(["cliniq"])}
    if(s==24){const ok=N.F.roche>=62;if(!ok)N.chir=N.w+9;else(N.vus??=[]).push("medecin");ev.push(["chir",ok])}
    if(s==37){UK.forEach(u=>N.U[u].a=bn(N.U[u].a+.05,.03,.4));N.dette+=600;ev.push(["rentree"])}
    if(s==40){N.voisin=1;ev.push(["voisin"])}
    if(s==43){const ok=N.x.P>=72&&N.x.D>=45;N.ifaq=ok?14:1;N.k+=ok?20:0;N.x.E=bn(N.x.E+(ok?5:-7));ev.push(["cert",ok])}
    if(s==49){const n=Math.round(N.cum.t2a*.007);if(N.al.degel)N.k+=n;ev.push(["degel",N.al.degel,n])}}
  return ev}
/* d'où viennent les actions du tour : chaque point a une raison */
const credits=N=>[[N.libre?N.mt&&N.nv<2?3:4:3,"chaque tour"],...(N.x.E>=55?[[1,"les équipes vont assez bien (55 ou plus)"]]:[]),...(N.x.D>=55?[[1,"le dialogue est bon (55 ou plus)"]]:[]),...(N.F.odile>=60?[[1,"Odile Marchetti vous ouvre les services"]]:[]),...(N.rc?.includes("adj")?[[1,"votre secrétariat renforcé"]]:[]),...(N.tut?[[-1,"l'administrateur provisoire valide tout"]]:[]),...(N.libre&&N.som<35?[[-1,"vous dormez trop peu"]]:[]),...(N.libre&&N.x.J<40?[[-1,"l'inspection du travail vous occupe (Droit sous 40)"]]:[]),...(adj(N,"solange")?[[1,"Solange Kerbrat, votre adjointe"]]:[]),...(N.tenu1?[[N.sty=="parole"?2:1,"une promesse tenue"]]:[]),...(N.rate1?[[-1,"une promesse oubliée"]]:[])];
function tour(N){ // le nouveau tour commence : promesses, candidats, actions
  if(N.libre){if(!N.gens)A1P.init(N,R);A1P.mois(N,nt);A1Q.mois(N,nt,N.mt=="pa"&&N.nv<3?2:1)}
  const D0a=N.x.D,ev=[],bz=N.sty=="parole"?1.5:1,bq=N.sty=="parole"?2:1;N.fait=[];N.tenu1=N.rate1=0;if(N.libre){if(adj(N,"solange"))N.x.D=bn(N.x.D-1);if(adj(N,"maxence"))N.x.E=bn(N.x.E-1)}
  N.dem=N.dem.filter(d=>{const m=DEM[d.i];if(m.ok(N,d)){N.F[m.q]!=null?N.F[m.q]=bn(N.F[m.q]+m.g*bz):N.x.D=bn(N.x.D+m.g*bz);if(m.k)N.k+=m.k;ev.push(["tenu",d.i]);N.tenues=(N.tenues||0)+1;N.tenu1=1;return 0}
    if(N.w>=d.f){N.F[m.q]!=null?N.F[m.q]=bn(N.F[m.q]-m.p*bq):N.x.D=bn(N.x.D-m.p*bq);ev.push(["rate",d.i]);N.rate1=1;return 0}return 1});
  nt(N,"D","promesses",N.x.D-D0a+(N.libre&&adj(N,"solange")?1:0));if(N.libre&&adj(N,"solange"))nt(N,"D","adjoints",-1);if(N.libre&&adj(N,"maxence"))nt(N,"E","adjoints",-1);
  if(N.mens)for(const k in N.mens){N.x[k]=bn(N.x[k]+N.mens[k]);nt(N,k,"regle",N.mens[k])}
  if(N.gens)A1P.aligne(N);intentions(N);N.nint=UK.some(u=>N.U[u].renf)||N.dernint>=N.w-tl(N)-1&&N.dernint?(N.nint||0)+1:0;N.nbouge=0;
  if(N.libre){N.mod=(N.ale||[])[N.mo]||null;if(N.w==40&&!N.voisin)N.voisin=0;N.k+=mo(N,"k")||0;if(mo(N,"D")){N.x.D=bn(N.x.D+mo(N,"D"));nt(N,"D","dehors",mo(N,"D"))}N.exo=0;N.tard=0;if([1,4,7].includes(N.mo))N.obj=objectif(N);
    if(N.mo>3&&N.cu&&N.bud){const d=atter(N).t1;if(d.at>d.pr*(1.012+imposes(N)/venir(N))&&N.dmv<d.at*.99){N.x.J=bn(N.x.J-5);nt(N,"J","budget",-5);N.F.victor=bn(N.F.victor-5);ev.push(["limit",Math.round(d.at-d.pr)])}}}
  const n=(N.libre?1:2)+(mo(N,"cand")||0)+on(N,"creche")+on(N,"loge")+(N.x.E>60?1:0);N.cand=[];N.ordre??=CD.map((_,i)=>i).sort(()=>R()-.5);while(N.cand.length<n){const c=N.ordre.shift();N.ordre.push(c);N.cand.push(c)}
  N.pro=null;if(N.mo>=(N.libre?2:4)&&N.dem.length<2){const c=DEM.map((m,i)=>i).filter(i=>!N.dem.some(d=>d.i==i)&&!(N.demv||[]).slice(-3).includes(i)&&DEM[i].si(N));if(c.length){N.pro=c.sort((a,b)=>hF(N,DEM[a].q)-hF(N,DEM[b].q))[0];(N.demv??=[]).push(N.pro)}}
  if(N.libre&&N.x.D<26&&N.w-N.greveW>8){N.greve=9;N.greveW=N.w;ev.push(["greve"])}
  N.cred=credits(N);N.jet=Math.max(1,N.cred.reduce((a,c)=>a+c[0],0));if(N.libre)A1K.delegue(N,A1M,nt);return ev}
const hF=(N,k)=>k=="nadia"?N.x.D:N.F[k];
/* huit heures de plus. N.sem : semaines qui restent dans le tour */
function avance(N){const ev=pas(N);if(N.t>=21){N.sem--;N.w++;N.t=0;if(!N.libre||N.w<=52)ev.push(...suivi(semaineS,()=>"dehors")(N))}return ev}
/* ce qui se passera si l'on valide maintenant. Le modèle n'a pas de hasard pendant le tour. */
function prevoit(N){const C=JSON.parse(JSON.stringify(N));C.evs=[];C.sem=tl(C);while(C.sem>0)C.evs.push(...avance(C));C.res=C.k-N.k;return C}
/* demandes des alliés : une promesse, une date */
const DEM=[
{q:"nadia",t:"Faites baisser la fatigue en gériatrie sous 52.",s:5,g:12,p:14,si:N=>N.U.ger.us>56,ok:N=>N.U.ger.us<52},
{q:"nadia",t:"Ramenez la dette sociale sous 3 000 heures.",s:6,g:13,p:12,si:N=>N.dette>3600,ok:N=>N.dette<3000},
{q:"nadia",t:"Ouvrez une salle de repos.",s:6,g:10,p:12,si:N=>!N.PJ.repos&&libreT(N).length>0,ok:N=>!!N.PJ.repos},
{q:"roche",t:"Plus personne sur un brancard en attendant un lit.",s:4,g:14,p:12,si:N=>N.q>1.5,ok:N=>N.q<.6},
{q:"roche",t:"Rouvrez tous les lits.",s:3,g:12,p:10,si:N=>UK.some(u=>N.U[u].li),ok:N=>UK.every(u=>!N.U[u].li)},
{q:"roche",t:"Je veux un bloc au complet : 34 agents.",s:6,g:12,p:8,si:N=>N.U.blo.o<33&&!trop(N,"blo"),ok:N=>N.U.blo.o>=34},
{q:"victor",t:"Terminez avec 120 000 € en caisse.",s:5,g:14,p:12,k:15,si:N=>N.k<150&&N.k>60,ok:(N,d)=>N.w>=d.f&&N.k>=120},
{q:"victor",t:"Pas un seul nouvel intérimaire d'ici là.",s:4,g:14,p:10,k:15,si:N=>UK.every(u=>!N.U[u].renf),ok:(N,d)=>N.w>=d.f&&(N.dernint||0)<d.d},
{q:"odile",t:"Trois agents de plus aux urgences.",s:6,g:12,p:10,si:N=>N.U.urg.o<46&&!trop(N,"urg"),ok:(N,d)=>N.U.urg.o>=d.v+3},
{q:"odile",t:"Passez dans les quatre services.",s:4,g:12,p:8,si:N=>UK.filter(u=>N.w-N.U[u].vu>3).length>2,ok:(N,d)=>UK.every(u=>N.U[u].vu>=d.d)},
{q:"odile",t:"Deux départs au plus d'ici là.",s:4,g:12,p:6,si:N=>N.part>0||(N.int||[]).length>1,ok:(N,d)=>N.w>=d.f&&N.part-d.pa<=2}];
const promet=N=>{const i=N.pro;let f=N.w,mo=N.mo;for(let k=0;k<(N.libre?DEM[i].s>=6?3:2:DEM[i].s);k++){f+=tl({libre:N.libre,mo});mo++}N.dem.push({i,f,m:mo,d:N.w,v:N.U.urg.o,pa:N.part});N.pro=null};
const refuse=N=>{const m=DEM[N.pro];N.F[m.q]!=null?N.F[m.q]=bn(N.F[m.q]-4):N.x.D=bn(N.x.D-3);N.pro=null};
/* l'atterrissage : ce qui est déjà dépensé, plus ce que le rythme actuel donnera jusqu'à décembre */
function atter(N){const b=budget(N),re=Math.max(0,52-(N.w-1)-N.t/21),o={},cu=N.cu||{};for(const k in{...b.R,...b.C})o[k]={pr:N.bud?.[k]||0,at:(cu[k]||0)+(b.R[k]??b.C[k])*re,r:k in b.R};return o}
function marge(N){const a=atter(N);let r=0,d=0,s=0;for(const k in a){if(a[k].r)r+=a[k].at;else{s+=a[k].at;if(k!="t4")d+=a[k].at}}return{r,d,s,m:(r-d)/r*100,res:r-s}}
const jours=N=>N.k/(budget(N).d/7),venir=N=>tete(N)+N.att.reduce((s,a)=>s+a[2],0);
/* une crise vient de se terminer : B vient de la cellule de crise */
function choc(N,B){const S=B.n<2&&A1X.SUITE[B.id];if(S&&N.libre){(N.cap2??={})[S[0]]=(N.cap2[S[0]]||0)-S[1];(N.sui??=[]).push({i:B.id,f:N.w+(B.n?8:13)});const q=N.U[S[0]],t=q.p-ouverts(N,S[0]);if(t>0){q.p-=t;if(S[0]!="blo")N.q=Math.min(26,N.q+t*.5)}}N.x.P=bn(N.x.P+B.P);N.x.E=bn(N.x.E+B.E);N.x.D=bn(N.x.D+B.D);N.x.J=bn(N.x.J+B.J);N.k+=B.k;N.dette+=B.h;UK.forEach(u=>N.U[u].us=bn(N.U[u].us+B.us,5));N.U.med.p=Math.min(ouverts(N,"med"),N.U.med.p+4);if(B.n==3){N.F.odile=bn(N.F.odile+5);N.F.roche=bn(N.F.roche+5)}N.som=bn(N.som-(B.n<2?17:11)*(adj(N,"fatou")?.4:1));if(B.n==0)N.F.roche=bn(N.F.roche-7);if(B.n<2){N.ap=N.w+(B.n?5:10);if(N.fil)N.fil.push({id:B.n?"apres1":"enq1",m:N.mo+(B.n?1:2)})}}
/* actions */
const prixJ=(N,k)=>k=="visite"&&N.sty=="terrain"&&!N.fait.some(z=>/^v/.test(z))?0:k=="visite"||k=="bouge"?N.F.odile<25?2:1:1;
function peut(N,k,v,w){const q=N.U[v];
  if(k=="ferme")return !q.li;if(k=="ouvre")return !!q.li;
  if(k=="interim")return N.k>=10&&(N.libre?q.renf<3&&N.jet>0:q.renf<6);
  if(k=="tard")return N.som>0&&(N.tard||0)<(adj(N,"fatou")?1:2);if(k=="adj")return N.jet>0&&N.adj.length<VN.maxA(N)&&!N.adj.includes(v)&&!N.tut&&N.mo>1;if(N.jet<prixJ(N,k))return false;
  if(k=="visite")return !N.fait.includes("v"+v);if(k=="fir")return !N.fir||N.w-N.fir>12;if(k=="ac")return N.k<60&&!N.ac;if(k=="heures")return N.k>=18&&N.dette>=800;
  if(k=="tard")return N.som>0&&(N.tard||0)<(adj(N,"fatou")?1:2);if(k=="diner")return N.som<96&&!N.fait.includes("di");if(k=="poste")return !N.tut&&N.F.victor>=45&&flux(N)>=0&&!N.fait.includes("p");if(k=="dm")return N.cu&&N.mo>3&&atter(N).t1.at>N.bud.t1*(1.008+imposes(N)/venir(N))&&!N.fait.includes("d");if(k=="emprunt")return !N.tut&&N.emp.length<2&&N.F.victor>=35&&marge(N).m>=1.5;if(k=="four")return !N.four;if(k=="achat")return N.jet>=(N.sty=="compte"?1:2)&&(N.ach||0)<3;if(k=="chp")return !N.chp;if(k=="exo")return N.k>=6&&(N.pret||0)<2&&!N.exo;
  if(k=="bouge")return N.U[w]&&q.o>20;if(k=="recrute"){const s=UK.includes(w)&&sousR(N,w);return(s||N.F.victor>=25&&!(N.gelm>=N.mo))&&!(UK.includes(w)&&trop(N,w))&&N.cand.includes(v)&&(!N.tper||venir(N)+CD[v][1]<=plafond(N))}if(k=="josiane")return !N.fait.includes("j");return true}
function fait(N,k,v,w){if(!peut(N,k,v,w))return 0;const q=N.U[v];
  if(k=="ferme"){q.li=AILE[v];N.x.P=bn(N.x.P-2);N.F.roche=bn(N.F.roche-4);return 1}
  if(k=="ouvre"){q.li=0;N.F.roche=bn(N.F.roche+2);return 1}
  if(k=="interim"){q.renf+=3;q.renfS=N.libre?tl(N):2;N.dernint=N.w;if(N.libre){N.jet--;N.x.E=bn(N.x.E-2);N.x.P=bn(N.x.P-1)}N.F.victor=bn(N.F.victor-4);return 1}
  if(k=="tard"){N.jet+=2;N.tards=1;N.tard=(N.tard||0)+1;N.som=bn(N.som-20);return 1}
  N.jet-=prixJ(N,k);
  if(k=="adj"){N.adj.push(v);if(v=="solange")N.jet++;return 1}
  if(k=="diner"){N.som=bn(N.som+16);N.fait.push("di")}
  if(k=="visite"){q.us=bn(q.us-(N.libre?4:3),5);q.vu=N.w;N.x.D=bn(N.x.D+1.6*(1-N.x.D/95));N.x.E=bn(N.x.E+.5);N.fait.push("v"+v)}
  if(k=="heures"){N.k-=18;N.hpay=(N.hpay||0)+1;N.dette-=800;N.x.D=bn(N.x.D+(N.fait.includes("h")?1:N.libre?2.2:3.5));N.fait.push("h");N.F.victor=bn(N.F.victor-2)}
  if(k=="poste"){N.tper+=4;N.F.victor=bn(N.F.victor-5);N.fait.push("p")}
  if(k=="dm"){const d=atter(N).t1;N.bud.t1=Math.round(d.at*1.004);N.dmv=d.at;N.F.victor=bn(N.F.victor-3);N.fait.push("d")}
  if(k=="emprunt"){N.k+=150;N.emp.push({k:3.4,f:N.w+104});N.F.victor=bn(N.F.victor-3)}
  if(k=="four"){N.k+=45;N.four=N.w+(tl(N)+4);N.F.victor=bn(N.F.victor-4);N.x.J=bn(N.x.J-4)}
  if(k=="achat"){if(N.sty!="compte")N.jet--;N.ach=N.ach?N.ach+.6:1.6}
  if(k=="chp"){N.chp=1;N.x.D=bn(N.x.D-4);N.x.P=bn(N.x.P-2)}
  if(k=="exo"){N.k-=6;N.pret=(N.pret||0)+1;N.exo=1;N.x.E=bn(N.x.E+1)}
  if(k=="fir"){N.fir=N.w;N.firA=N.w+3}
  if(k=="ac"){N.ac=N.w;N.k+=70;N.gelm=N.mo+(N.libre?1:4);N.x.D=bn(N.x.D-7);N.F.victor=bn(N.F.victor+8)}
  if(k=="josiane"){N.fait.push("j");N.pr=N.w+1}
  if(k=="bouge"){N.nbouge=(N.nbouge||0)+1;q.o-=2;N.U[w].o+=2;N.U[w].us=bn(N.U[w].us-1);const d=on(N,"plan")?4:1.5;q.us=bn(q.us+2);N.x.D=bn(N.x.D-d);N.x.E=bn(N.x.E-.6)}
  if(k=="recrute"){const c=CD[v],sr=sousR(N,w);N.cand=N.cand.filter(i=>i!=v);const f=c[4]*(on(N,"tuteur")?1.8:1);N.att.push([N.w+Math.max(1,c[3]-on(N,"tuteur")),w,c[1],c[5]==w?f*1.3:f]);if(!sr)N.F.victor=bn(N.F.victor-1.2*c[1])}
  return 1}

function avis(N,id){const p=PJ[id],a=p[6].split(" ").filter(Boolean),c=p[7].split(" ").filter(Boolean),f=k=>k=="nadia"?N.x.D:N.F[k];return{pour:a.filter(k=>f(k)>=25),contre:[...c,...a.filter(k=>f(k)<25)]}}
const libreT=N=>TER.map((_,i)=>i).filter(i=>(i<8||on(N,"coins"))&&!Object.values(N.PJ).some(p=>p.pl===i));
const contreP={douze:["plan","prime"],plan:["douze"],prime:["douze"]},gene=(N,id)=>(contreP[id]||[]).find(i=>N.PJ[i]);
/* ce que la situation débloque : [condition, phrase] */
const DEB={salle:[N=>N.F.roche>=56&&N.mo>1,"quand le docteur Roche vous soutient (56)"],med10:[N=>N.U.med.p>N.U.med.cap*.9||N.q>1.5,"quand la médecine est pleine à 90 %"],ger8:[N=>N.U.ger.p>N.U.ger.cap*.9||N.q>1.5,"quand la gériatrie est pleine à 90 %"],uhcd:[N=>N.q>1||N.mo>=3,"en mars, ou quand des malades attendent sur un brancard"],had:[N=>N.mo>=3,"en mars"],self:[N=>N.mo>=3||UK.some(u=>N.U[u].us>=60&&N.mo>1),"en mars, ou si un service dépasse 60 % de fatigue"],creche:[N=>N.part+(N.ret||0)>=3,"après 3 départs annoncés"],loge:[N=>(N.int||[]).some(i=>i.r=="logement"&&!i.s)||N.part>=5,"quand quelqu'un part à cause de son logement"],garde:[N=>(N.vus||[]).includes("vitre")||N.mo>=5,"après un incident à l'accueil des urgences"],jour:[N=>N.F.roche>=58,"quand le docteur Roche vous soutient (58)"],douze:[N=>N.F.victor>=56,"quand Victor Salins vous soutient (56)"],ecole:[N=>N.entre>=8,"après 8 recrues"],tuteur:[N=>N.entre>=3,"après 3 recrues"],retour:[N=>UK.some(u=>N.U[u].a>=.14)&&N.mo>1,"si un service atteint 14 % d'absents"],logi:[N=>N.dette>=4800,"si la dette sociale atteint 4 800 heures"],prime:[N=>(N.int||[]).some(i=>i.r=="paie"&&!i.s)||N.part>=5,"quand quelqu'un part à cause de sa paie"]};
const ouvre=(N,id)=>A1X.EX[id]?A1X.ouvert(N,id):!N.libre&&(CAP[id]||id=="had")?false:!DEB[id]||(N.deb||[]).includes(id)||(DEB[id][0](N)?((N.deb??=[]).push(id),true):false);
const peutP=(N,id)=>!N.PJ[id]&&ouvre(N,id)&&!gene(N,id)&&!N.tut&&Object.values(N.PJ).filter(p=>!p.ok).length<(N.rc?.includes("bras")?3:2)&&N.k>=prixP(N,id)&&N.jet>=PJ[id][2]&&(!PJ[id][5]||libreT(N).length>0);
const prixP=(N,id)=>Math.round(PJ[id][1]*(adj(N,"paul")?1.15:1));
function lance(N,id,pl){if(!peutP(N,id))return 0;const p=PJ[id];N.k-=prixP(N,id);N.jet-=p[2];N.pjn=(N.pjn||0)+1;N.PJ[id]={f:N.w+Math.max(1,p[3]-(adj(N,"paul")?2:0)),w:N.w,pl:p[5]?pl:undefined};
  const v=avis(N,id),d=(k,n)=>k=="nadia"?N.x.D=bn(N.x.D+n):N.F[k]=bn(N.F[k]+n);v.pour.forEach(k=>d(k,4));v.contre.forEach(k=>d(k,-6));return 1}
const perdu=N=>N.k<(-100)?"K":N.libre&&N.x.J<=6?"J":N.x.P<=8?"P":N.x.E<=8?"E":N.x.D<=5?"D":null;
/* tous les trois mois, la directrice fixe deux cibles : les deux jauges les plus basses doivent remonter */
const jv=(N,k)=>k=="N"?N.pt.n:k=="K"?bn(N.k/3.5):N.x[k],objectif=N=>({m:N.mo+2,L:(N.libre&&A1K.jugees(N)||["P","E","D","J","K"]).map(k=>[k,jv(N,k)]).sort((a,b)=>a[1]-b[1]).slice(0,2).map(([k,v])=>[k,Math.round(v>=60?Math.min(85,v+(N.an>1?0:3)):bn(Math.round(v)+(N.dur?7:4)-(N.an>1?1:0)-(N.mt&&N.nv<3?2:0)+(N.mo==10?3:0),30,64))])});
const RCP={adj:["Un secrétariat renforcé","Une action de plus chaque mois"],env:["Une enveloppe","60 000 € versés tout de suite"],bras:["Carte blanche","Trois chantiers à la fois, et 30 000 €"],rep:["Une semaine de congé","Sommeil au maximum, Équipes +5"],pos:["Six postes","Le tableau des emplois monte de six"],med:["Une cérémonie pour les équipes","Équipes +7, Dialogue +7"]};
function recomp(N,k){N.rc.push(k);if(k=="adj")N.jet++;if(k=="env")N.k+=60;if(k=="bras")N.k+=30;if(k=="rep"){N.som=100;N.x.E=bn(N.x.E+5)}if(k=="pos")N.tper+=6;if(k=="med"){N.x.E=bn(N.x.E+7);N.x.D=bn(N.x.D+7)}}
/* fin d'un mois de l'année, quand N.mo est déjà le mois suivant et avant tour(N). Rend la fin de partie, ou les rendez-vous à montrer */
function clot(N,reste){const L=[],f=N.mo-1;
  if(N.k<-100){if(N.tutf)return{fin:"T",L};N.tut=N.mo+2;N.tutf=1;N.k=35;N.emp.push({k:2.6,f:N.w+104});N.tper=Math.min(N.tper,venir(N));N.x.D=bn(N.x.D-7);N.x.E=bn(N.x.E-5);N.F.victor=bn(N.F.victor+10);L.push(["tut"])}
  else if(N.tut&&f>=N.tut){if(N.k<50)return{fin:"T",L};N.tut=0;N.tper+=4;N.x.D=bn(N.x.D+10);N.x.E=bn(N.x.E+8);L.push(["levee"])}
  const p=perdu(N);if(p)return{fin:p,L};
  if(N.k<0&&!N.plr&&!N.tut){N.plr=1;L.push(["dos","plan"])}
  /* les alliés agissent d'eux-mêmes : un geste quand ils vous portent, un coup quand ils vous lâchent */
  if(N.libre&&!N.tut)for(const u of UK)if(N.mm[u][0]>N.mm[u][1]*1.35&&N.U[u].o>24){N.U[u].o-=2;N.x.D=bn(N.x.D-1);L.push(["surnb",u,Math.round(N.mm[u][0]),Math.round(N.mm[u][1])])}
  N.gst??={};const g=["odile","roche","victor","nadia"].map(k=>[k,hF(N,k)]).filter(([k,v])=>(v>=70||v<=30)&&f-(N.gst[k]||-9)>=4).sort((a,b)=>Math.abs(b[1]-50)-Math.abs(a[1]-50))[0];
  if(g){const[k,v]=g,b=v>=70;N.gst[k]=f;const u=[...UK].sort((a,b)=>N.U[b].us-N.U[a].us)[0];if(k=="odile")N.U[u].us=bn(N.U[u].us+(b?-7:5),5);if(k=="roche")N.k+=b?14:-14;if(k=="victor")N.k+=b?22:-10;if(k=="nadia"){if(b)N.dette=Math.max(0,N.dette-700);else{N.x.E=bn(N.x.E-3)}}L.push(["allie",k,b?1:0,u])}
  if(N.som<=20){if(N.alr)return{fin:"A",L};N.alr=1;N.som+=14;L.push(["presque"])}
  if(N.an>1){const m=[];for(const u of["med","ger"]){const m1={mo:N.mo-1},r=ratio(N,u,N.mm[u][0],N.mm[u][2]);if(Math.round(r)>rat(m1,u)+1)m.push([u,Math.round(r)])}N.hrt=(N.hrt||0)+m.length;if(m.length){N.x.J=bn(N.x.J-3*m.length);L.push(["ratio",m])}
    if(f==11){const v=Math.round(bn(N.x.D*.75+N.x.E*.25));L.push(["vote",v]);N.x.D=bn(N.x.D+(v>=52?6:-8))}}
  for(const z of N.dos||[])if(z[0]==f&&!N.dv.includes(z[1])){const va=k=>!VN.DOS[k].si||VN.DOS[k].si(N);if(!va(z[1])){const l=Object.keys(VN.DOS).filter(k=>!VN.DOS[k].h&&!N.dv.includes(k)&&!N.dos.some(d=>d[1]==k)&&va(k));if(!l.length)continue;z[1]=l[N.cri[0].g%l.length]}N.dv.push(z[1]);L.push(["dos",z[1]])}
  N.som=bn(N.som+3-1.4*Math.max(0,(N.fait||[]).length-3)+5*Math.min(3,Math.max(0,reste||0)));
  if(N.obj&&f==N.obj.m){const n=N.obj.L.filter(([k,s])=>Math.round(jv(N,k))>=s).length,R=N.obj.L.map(([k,s])=>[k,s,Math.round(jv(N,k))]);if(!n){N.avt++;N.tper-=2;if(N.avt>1)return{fin:"R",L}}
    const c=Object.keys(RCP).filter(k=>!N.rc.includes(k)&&!(k=="rep"&&N.som>85)&&!(k=="pos"&&N.tut)).map((k,i)=>[k,(N.cri[0].g*(i+3)*(f+7))%1009]).sort((a,b)=>a[1]-b[1]).slice(0,3).map(z=>z[0]);L.push(["etape",n,R,c]);N.tt=(N.tt||0)+n;N.obj=null}
  if(N.libre&&!L.length&&N.mo<=12){const v=A1X.niveau(N);if(v>(N.nve||1)){N.nve=v;L.push(["niv",v])}}
  return{L}}
/* la fin de l'année, selon ce que la partie a été */
function finale(N){const J=["P","E","D","J","K"].map(k=>jv(N,k)),s=J.reduce((a,b)=>a+b,0)/5,tt=J.every(v=>v>=50),h=(N.crb||[]).filter(c=>c[1]==3).length;
  if(N.an>1&&tt)return"deux";if(N.an>1&&!N.hrt&&s>=42)return"loi";return tt&&s>=70?"chu":N.tutf?"rescape":h>=3?"tient":N.k>=240&&N.x.E<50?"riche":tt?"garde":!N.tards&&s>=45?"heure":"encore"}
/* les choix à suites : ceux qui reviennent ce mois-ci, ou un nouveau */
function filM(N){const d=N.fil.find(f=>f.m<=N.mo);if(d){N.fil.splice(N.fil.indexOf(d),1);return d.id}const L=Object.keys(VN.FIL).filter(k=>VN.FIL[k].de&&!(N.filv||[]).includes(k)&&VN.FIL[k].si(N));if(!L.length||N.mo<2||N.fil.length>2||(N.filv||[]).length>=Math.ceil(N.mo/2)+(N.an>1?6:0))return null;const k=L[(N.cri[0].g+N.mo*31)%L.length];(N.filv??=[]).push(k);return k}
const filR=(N,id,i)=>{const c=VN.FIL[id].c[i];if(c[3])N.fil.push({id:c[3],m:N.mo+c[4]});return VN.dure(N,c[2])};
const CF={heures:"payees",visite:"visites",bouge:"bouge",interim:"interim"};
return{mute,imposes,plafond,sousR,bn,tete,RS,peutR,retient,nt,trop,rat,EQ,an2,ratio,prixP,filM,filR,RCP,recomp:suivi(recomp,()=>"decisions"),clot:suivi(clot,()=>"decisions"),finale,DEP,ALE,atter,marge,jours,venir,choc:suivi(choc,()=>"crise"),DEB,ouvre,gene,reprise,tl,tour,avance,prevoit,budget,AILE,TF,REF,UK,D0,PJ,TER,CD,DEM,etat,on,fx,pas,presents,besoin,ouverts,flux,saison,grippe,chaud,conges,promet,refuse:suivi(refuse,()=>"promesses"),peut,fait:suivi(fait,k=>CF[k]||"decisions"),prixJ,avis,libreT,peutP,lance:suivi(lance,()=>"projets"),perdu};
})();

