/* Cellule de crise : le moteur, sans dessin. Quatre temps, des équipes à placer, des besoins annoncés un temps à l'avance. */
const A1C=(()=>{
const UK=["urg","med","ger","blo"];
/* fronts : [nom court, service qui sait faire, besoins aux quatre temps, gravité]. a : probabilité si la veille prévient, 0 si rien ne prévient */
const CR={
car:{q:"blessés",n:"Un car contre un camion",s:"34 blessés sur la route du port. Les premiers arrivent dans vingt minutes.",v:34,t:["H + 0","H + 1","H + 3","H + 12"],a:0,m:"Afflux massif de victimes",f:[["Trier à l'entrée","urg",[4,3,2,0],1.2],["Opérer les plus graves","blo",[2,5,4,2],2],["Soigner les autres","med",[1,3,4,3],1],["Accueillir les familles","ger",[0,2,3,2],.6]]},
chlore:{q:"dockers",n:"Fuite de chlore au port",s:"Un réservoir a cédé. 40 dockers arrivent, les yeux brûlés. Personne n'entre sans être passé sous la douche.",v:40,t:["H + 0","H + 1","H + 3","H + 12"],a:0,m:"Risque chimique",f:[["Décontaminer dehors","urg",[5,4,2,0],1.8],["Aider à respirer","med",[1,4,4,2],1.6],["Garder les portes fermées","ger",[2,2,1,0],1],["Préparer les masques","blo",[2,1,1,0],.7]]},
cyber:{q:"malades",n:"Les écrans sont noirs",s:"Tous les ordinateurs affichent la même phrase, en anglais. On demande une rançon. On repasse au papier.",v:60,t:["1re heure","1er jour","3e jour","2e semaine"],a:0,m:"Cyberattaque",f:[["Retrouver les traitements","med",[4,3,2,1],1.8],["Porter les résultats à pied","urg",[2,4,3,1],1.2],["Reporter ou opérer","blo",[2,3,2,1],1.2],["Refaire les plannings à la main","ger",[1,2,3,3],.6]]},
feu:{q:"résidents",n:"Le feu en gériatrie",s:"Une chambre brûle au deuxième étage. 48 résidents, dont trente ne marchent pas.",v:48,t:["0 min","10 min","30 min","H + 3"],a:0,m:"Incendie et évacuation",f:[["Sortir les résidents","ger",[5,5,2,0],2],["Fermer les portes, couper l'air","blo",[2,2,1,0],1.4],["Soigner les fumées","urg",[1,3,3,2],1.3],["Trouver 48 lits","med",[0,2,5,3],.9]]},
noir:{q:"malades",n:"Plus de courant",s:"Le quartier est dans le noir. Le groupe électrogène tourne quatre minutes, puis s'arrête.",v:30,t:["0 min","10 min","1 heure","5 heures"],a:0,m:"Rupture électrique",f:[["Ventiler à la main","blo",[5,4,3,1],2],["Monter par les escaliers","ger",[2,3,3,2],.8],["Garder les urgences ouvertes","urg",[2,3,3,2],1.2],["Sauver la pharmacie froide","med",[0,2,3,1],.9]]},
tempete:{q:"malades",n:"La mer entre par le parking",s:"La tempête pousse l'eau dans le sous-sol. La cuisine et la pharmacie sont en bas.",v:26,t:["Marée montante","Pleine mer","Nuit","Matin"],a:.67,w:"Météo-France annonce une tempête sur la côte",m:"Submersion",f:[["Vider le sous-sol","ger",[4,4,1,0],1.2],["Remonter la pharmacie","med",[3,2,1,0],1.6],["Recevoir les blessés","urg",[1,3,5,3],1.4],["Protéger le bloc","blo",[1,3,2,1],1.3]]},
bronch:{q:"nourrissons",n:"La vague de bronchiolite",s:"Quarante nourrissons en trois jours. Les hôpitaux voisins sont pleins aussi.",v:40,t:["Jour 1","Jour 3","Jour 6","Jour 12"],a:.75,w:"Santé publique France voit monter la bronchiolite",m:"Épidémie",f:[["Aider à respirer","med",[2,4,5,3],1.8],["Examiner aux urgences","urg",[4,5,4,2],1.2],["Rassurer les parents","ger",[1,3,3,2],.5],["Reporter des opérations","blo",[1,2,3,1],.9]]},
canicule:{q:"habitants",n:"Quarante-deux degrés",s:"Troisième nuit sans fraîcheur. Les personnes âgées de la ville arrivent les unes après les autres.",v:38,t:["Jour 1","Jour 2","Jour 4","Jour 7"],a:.75,w:"Météo-France annonce une canicule extrême",m:"Plan canicule",f:[["Rafraîchir et faire boire","ger",[3,5,5,2],1.7],["Recevoir la ville","urg",[2,4,5,3],1.4],["Ouvrir des lits","med",[1,3,4,3],1.1],["Tenir le bloc au frais","blo",[1,2,2,1],.8]]},
marins:{q:"passagers",n:"Un ferry s'échoue",s:"Le ferry du soir est couché sur les rochers. 60 passagers dans l'eau à neuf degrés.",v:60,t:["H + 0","H + 1","H + 3","H + 12"],a:0,m:"Afflux massif de victimes",f:[["Réchauffer","med",[3,5,4,1],1.7],["Trier à l'entrée","urg",[5,4,2,0],1.3],["Opérer","blo",[1,3,3,2],1.6],["Retrouver les familles","ger",[1,3,4,3],.7]]},
eau:{q:"malades",n:"Trois jours sans eau",s:"Une canalisation a cédé sous le hall. Plus d'eau pour laver, cuire, stériliser.",v:20,t:["1re heure","1er soir","2e jour","3e jour"],a:0,m:"Rupture d'eau",f:[["Porter les bouteilles","ger",[4,4,3,1],1],["Stériliser ailleurs","blo",[2,4,4,1],1.5],["Laver sans eau","med",[2,3,4,2],1.2],["Tenir les urgences","urg",[2,2,3,1],1]]}};
/* ce qu'on peut décider : [nom, effet écrit, coût en k€] */
const OU={
interne:["Plan de mobilisation interne","2 équipes de plus au temps suivant",12],
blanc:["Plan blanc","4 équipes de plus au temps suivant. Opérations reportées, équipes fatiguées",38],
rappel:["Rappeler ceux qui se reposent","2 équipes tout de suite. 400 heures de plus à payer",4],
lits:["Faire sortir ceux qui peuvent rentrer","Besoin en médecine : −2 à chaque temps suivant",0],
voisin:["Appeler le SAMU et les voisins","Le plus gros besoin du temps suivant est divisé par deux",0],
veille:["Rester vous-même toute la nuit","1 équipe tout de suite. Votre sommeil : −15",0],
dire:["Parler aux familles et à la presse","Besoin de gériatrie ou des familles : −2 à chaque temps suivant",0]};
/* les imprévus au milieu d'une crise. Effets : T équipes, o ordres, us fatigue, k milliers d'euros, urg/med/ger/blo besoin du temps en cours, P E D J jauges */
const IMP=[
["maire","Le maire arrive avec une caméra. Il veut être filmé près des brancards.",[["Lui offrir un café, loin du couloir","D-2 J+2"],["Le laisser passer","urg+2 D+3"]]],
["tongs","Deux médecins en vacances se présentent à l'accueil. Ils sont en tongs, et ils insistent.",[["Leur donner une blouse","T+1 J-2"],["Vérifier leurs papiers d'abord","J+2"]]],
["rumeur","On annonce une deuxième vague de malades. L'information vient d'un voisin du standardiste.",[["Garder une équipe en réserve","T-1"],["Ne pas y croire","urg+2"]]],
["ascenseur","L'ascenseur du bloc s'arrête entre deux étages. Avec Patrice dedans.",[["Monter par les escaliers","blo+2"],["Payer le dépanneur de nuit","k-9 blo+1"]]],
["repas","Personne n'a mangé depuis quatorze heures. Odile Marchetti le dit très calmement, donc c'est grave.",[["Faire monter soixante repas","k-4 us-4"],["Plus tard","us+5 E-2"]]],
["larmes","Une équipe entière s'est assise par terre dans la lingerie. Elle ne se relève pas.",[["La relever, avec une autre","T-1 E+4"],["Leur demander encore une heure","E-5 us+3"]]],
["enfant","Un enfant attend seul au bout du couloir 3. Il a dessiné une ambulance.",[["Rester avec lui dix minutes","o-1 D+4 E+2"],["Le confier à la gériatrie","ger+1 E+1"]]],
["prefet","Le préfet veut un point de situation toutes les dix minutes, en trois exemplaires.",[["Détacher quelqu'un pour ça","T-1 J+3"],["Un point par heure, pas plus","J-3"]]],
["doses","La pharmacie compte huit doses. Il en faudrait vingt.",[["Les garder pour les plus graves","med+2 J+1"],["Les emprunter au voisin, en taxi","k-8"]]],
["photo","Un agent a publié une photo du couloir. On y reconnaît trois malades.",[["Appeler les trois familles","ger+1 J+2 D+2"],["Faire retirer la photo, sans bruit","J-4"]]],
["pompiers","Quatre pompiers volontaires finissent leur garde. Ils demandent où se laver les mains.",[["Leur montrer","T+1"],["Les renvoyer dormir","D+2"]]],
["josiane","Josiane a retrouvé le vieux plan de crise, celui de 2004. Il est meilleur que le nôtre.",[["Suivre le vieux plan","o+1"],["Rester sur le nouveau","J+1"]]]];
const alea=s=>()=>(s=(s*16807)%2147483647)/2147483647;
function cree(N,id,sev,g,pres){ // sev : 0,85 à 1,25
  const r=alea(g%2147483646+1),c=CR[id],T={};UK.forEach(u=>{T[u]=Math.max(1,Math.round((pres?pres[u]:N.U[u].o*.88)/29))});
  const B=c.f.map(f=>f[2].map(b=>b?Math.max(1,Math.round(b*sev*1.2+(r()-.5)*1.3)):0));
  const aid=(A1X.CRISE[id]||[]).filter(z=>A1X.ok(N,z[0]));aid.forEach(([,i,n])=>{B[i]=B[i].map(b=>b?Math.max(n<0?1:0,b+n):0)});
  return{id,sev,g,aid:aid.map(z=>[z[3],z[2]]),r:0,T,plus:0,plusn:0,pl:[[],[],[],[]],B,ret:[0,0,0,0],dm:[0,0,0,0],jo:[],ou:[],cr:1+((N.pret||0)>1?1:0),ko:0,us:0,h:0,pr:N.pret||0,bo:(N.sty=="nuit"?1:0)+((N.adj||[]).includes("fatou")?1:0),J:[]}}
/* les équipes : quatre couleurs, plus les renforts, qui valent 1 partout */
const equipes=C=>[...UK.flatMap(u=>Array(C.T[u]).fill(u)),...Array(C.plus+(C.pr>0?1:0)+(C.bo||0)).fill("ren")];
const libres=C=>{const L=equipes(C);C.pl.flat().forEach(u=>{const i=L.indexOf(u);if(i>=0)L.splice(i,1)});return L};
const besoin=(C,i,r=C.r)=>r>3?0:Math.max(0,C.B[i][r]+(r==C.r?C.ret[i]:0));
const vaut=(C,i,u)=>CR[C.id].f[i][1]==u?2:1,couvre=(C,i)=>C.pl[i].reduce((s,u)=>s+vaut(C,i,u),0);
const place=(C,i,u)=>{if(!libres(C).includes(u))return 0;C.pl[i].push(u);return 1},retire=(C,i,u)=>{const k=C.pl[i].indexOf(u);if(k<0)return 0;C.pl[i].splice(k,1);return 1};
const peutO=(C,k)=>C.cr>0&&!C.ou.includes(k)&&!(k=="interne"&&C.ou.includes("blanc"))&&C.r<(k=="rappel"||k=="veille"?4:3);
function outil(C,k){if(!peutO(C,k))return 0;C.cr--;C.ou.push(k);C.ko+=OU[k][2];
  if(k=="interne")C.plusn+=2;if(k=="blanc"){C.plusn+=4;C.us+=4}if(k=="veille"){C.plus++;C.so=15}if(k=="rappel"){C.plus+=2;C.us+=2;C.h+=400}
  const bas=(i,n)=>{for(let r=C.r+1;r<4;r++)C.B[i][r]=Math.max(0,C.B[i][r]-n)},f=CR[C.id].f;
  if(k=="lits")bas(f.findIndex(z=>z[1]=="med"),2);if(k=="dire")bas(f.findIndex(z=>z[1]=="ger"),2);
  if(k=="voisin"){const i=[0,1,2,3].sort((a,b)=>C.B[b][C.r+1]-C.B[a][C.r+1])[0];C.B[i][C.r+1]=Math.floor(C.B[i][C.r+1]/2)}
  return 1}
/* fin d'un temps : ce qui manque se reporte pour moitié, et coûte selon la gravité */
function resout(C){const f=CR[C.id].f,R=f.map((z,i)=>{const b=besoin(C,i),c=couvre(C,i),m=Math.max(0,b-c);C.dm[i]+=m*z[3];return{b,c,m}});C.J.push(R);C.ret=R.map(z=>C.r<3?Math.ceil(z.m/2):0);C.jo.push(C.pl);C.pl=[[],[],[],[]];C.r++;C.plus+=C.plusn;C.plusn=0;C.cr=1;return R}
function bilan0(C){const d=C.dm.reduce((a,b)=>a+b,0),v=CR[C.id].v,tard=Math.min(v,Math.round(d*.85)),n=d<1.6?3:d<10?2:d<22?1:0;
  return{id:C.id,d,tard,v,n,P:n==3?4:n==2?-1:-Math.round(5+28*tard/v),E:n==3?5:n==2?1:-Math.round(3+15*tard/v),D:n==3?4:n==2?1:-Math.round(2+11*tard/v),J:n==3?2:n==0?-Math.round(3+9*tard/v):0,k:-Math.round(C.ko+8+d*.6)+(n==3?12:0),us:C.us+3+Math.round(Math.min(8,d*.25)),h:C.h+150,pire:C.dm.indexOf(Math.max(...C.dm))}}
function bilan(C){const b=bilan0(C),x=C.xt||{};for(const k in x)b[k]=(b[k]||0)+x[k];return b}
const FR=(C,u)=>CR[C.id].f.findIndex(f=>f[1]==u);
/* un seul imprévu par crise, au deuxième temps */
const imprevu=C=>C.r==1&&!C.im?IMP[C.g%IMP.length]:null;
function repond(C,i){const m=imprevu(C);if(!m)return;C.im=[m[0],i];C.xt??={};for(const z of m[2][i][1].split(" ")){const[,k,v]=z.match(/^(\w+?)([+-]\d+)$/),n=+v;if(k=="T"){if(n>0)C.bo=(C.bo||0)+n;else{const u=UK.slice().sort((a,b)=>C.T[b]-C.T[a])[0];C.T[u]=Math.max(1,C.T[u]+n)}}else if(k=="o")C.cr=Math.max(0,C.cr+n);else if(k=="us")C.us+=n;else if(UK.includes(k)){const i=FR(C,k);C.B[i][C.r]=Math.max(0,C.B[i][C.r]+n)}else C.xt[k]=(C.xt[k]||0)+n}}
/* un joueur automatique, pour mesurer l'équilibre. q=1 : soigneux, 0 : au hasard */
function auto(C,q=1){const f=CR[C.id].f;while(C.r<4){repond(C,q?0:Math.random()*2|0);
  const L=q?(C.r<3?["blanc","rappel","voisin","lits","interne","dire"]:["rappel"]):[];for(const k of L)if(peutO(C,k)&&(k!="blanc"||C.sev>.95))outil(C,k);
  for(let g=0;g<40;g++){const l=libres(C);if(!l.length)break;let m=null;if(q){for(const u of new Set(l))for(let i=0;i<4;i++){const r=besoin(C,i)-couvre(C,i);if(r>0){const w=Math.min(r,vaut(C,i,u))*f[i][3]+(vaut(C,i,u)==2?.3:0);if(!m||w>m[0])m=[w,i,u]}}if(!m)break;place(C,m[1],m[2])}else place(C,Math.random()*4|0,l[0])}
  resout(C)}return bilan(C)}
return{IMP,imprevu,repond,CR,OU,cree,equipes,libres,besoin,couvre,vaut,place,retire,peutO,outil,resout,bilan,auto,UK};
})();

