/* ---------- les constructions qui se débloquent quand l'hôpital grandit (année entière seulement) */
const A1X=(()=>{
/* le niveau de l'établissement : [nom, points nécessaires]. Noms et seuils inventés pour le jeu */
const NIV=[null,["Petit hôpital",0],["Hôpital de secteur",5],["Hôpital de territoire",12],["Grand hôpital",20],["Hôpital universitaire",30]];
/* même format que PJ dans moteur.js : nom, prix, actions, semaines, coût par semaine (négatif : ça rapporte), terrain, pour, contre, effet */
const PJ={
labo:["Laboratoire d'analyses",46,2,4,1,1,"roche","","Les résultats arrivent en une heure au lieu de six. Aux urgences et en médecine, on attend moins."],
pharma:["Robot de la pharmacie",34,1,4,1,0,"odile roche","","Il prépare les piluliers. Il ne se trompe pas et ne part jamais en vacances. Un peu moins de travail partout."],
mmg:["Maison médicale de garde",28,1,3,1,1,"roche odile","","Des généralistes reçoivent le soir. 8 % de passages en moins aux urgences."],
coins:["Terrains d'à côté",30,1,2,0,0,"roche","","Quatre terrains de plus pour construire. Un club de pétanque s'y réunissait. Il a écrit au maire."],
etmed:["Un étage de plus en médecine",80,2,7,3,0,"roche","victor","Douze lits et dix postes de plus."],
etger:["Un étage de plus en gériatrie",70,2,6,3,0,"roche nadia","victor","Dix lits et huit postes de plus."],
eturg:["Un étage de plus aux urgences",75,2,6,3,0,"roche odile","victor","Dix places et six postes de plus."],
irm:["IRM",110,2,5,-4,1,"roche victor","","On n'envoie plus les malades à cinquante kilomètres pour une image. Des séjours plus courts."],
dial:["Centre de dialyse",85,2,5,-2.5,1,"victor roche","","Les mêmes malades, trois fois par semaine. Ils connaissent mieux la maison que vous."],
smr:["Centre de rééducation",90,2,6,.5,1,"odile roche","","On y réapprend à marcher. Les lits de gériatrie et de médecine se libèrent plus vite."],
mat:["Maternité",120,2,7,-2.5,1,"odile roche","","Deux naissances par jour. Pour une fois, des gens entrent à l'hôpital en bonne santé."],
cardio:["Centre de cardiologie",130,2,7,-3.5,1,"roche victor","","Un infarctus arrive, on débouche l'artère, il repart. Les autres hôpitaux vous envoient les leurs."],
rea:["Réanimation",140,2,8,-3,1,"roche","victor","Le bloc peut opérer des malades plus fragiles : 8 % d'opérations en plus."],
etblo:["Un étage de plus au bloc",125,2,8,4,0,"roche victor","","Huit places et neuf postes de plus."],
heli:["Hélicoptère",48,1,3,1.5,0,"roche","victor","Il se pose sur le toit des urgences. Plus de blessés graves, plus d'opérations. Les goélands sont prévenus."],
statue:["Votre statue",60,1,3,0,1,"","nadia odile victor","Elle ne soigne personne. Elle est très ressemblante."],
cancer:["Centre de cancérologie",160,2,8,-4.5,1,"roche odile","","Chirurgie, chimiothérapie et rayons au même endroit. Les malades ne font plus deux heures de route."],
rech:["Institut de recherche",110,2,6,-2,1,"roche","","Douze chercheurs, quarante congélateurs. Personne n'a le droit d'ouvrir le numéro 7."],
fac:["Faculté de médecine",120,2,7,2,1,"roche odile","victor","Des internes dans tous les services. Ils savent tout, sauf où sont les toilettes. Moins de travail pour les autres."]};
/* n : niveau qui débloque. ap : le bâtiment qu'il faut avant. s : le service dont la spécialité a besoin pour rapporter.
   ar : arrivées, so : sorties, be : besoin en soignants, multipliés par service. p, e, d, j : ce que visent les jauges */
const EX={
labo:{n:2,so:{urg:1.05,med:1.05}},pharma:{n:2,be:{urg:.985,med:.985,ger:.985,blo:.985},j:5},mmg:{n:2,ar:{urg:.92}},coins:{n:2},etmed:{n:2,ap:"med10"},
etger:{n:3,ap:"ger8"},eturg:{n:3,ap:"uhcd"},irm:{n:3,so:{urg:1.03,med:1.03}},dial:{n:3,s:"med",be:{med:1.03}},smr:{n:3,so:{ger:1.1,med:1.06}},
mat:{n:4,s:"blo",be:{blo:1.04},p:3,e:2},cardio:{n:4,s:"urg",be:{urg:1.04},ar:{urg:1.02},p:2},rea:{n:4,s:"blo",be:{blo:1.05},ar:{blo:1.08},p:2},etblo:{n:4,ap:"salle",ar:{blo:1.25}},heli:{n:4,ar:{urg:1.03,blo:1.07},p:1},statue:{n:4,e:-3,d:-3},
cancer:{n:5,s:"med",be:{med:1.05},p:4},rech:{n:5,p:2},fac:{n:5,be:{urg:.975,med:.975,ger:.975,blo:.975}}};
/* lits et postes en plus : [service, lits, postes] */
const CAP={etmed:["med",12,10],etger:["ger",10,8],eturg:["urg",10,6],etblo:["blo",8,9]};
/* les quatre terrains des coins, ouverts par « Terrains d'à côté » */
const TER=[["med",-5.6,-5.6],["urg",18.6,-5.6],["ger",-5.6,18.6],["blo",18.6,18.6]];
/* ce qu'on trouve déjà en arrivant dans un autre hôpital */
const DEJA={port:"labo",caisse:"dial",bout:"mmg",flux:"irm"};
/* les constructions et les crises : [bâtiment, front (numéro dans crises-moteur.js), équipes en plus ou en moins, phrase] */
const CRISE={
car:[["heli",1,-1,"L'hélicoptère emmène deux blessés au CHU."],["rea",1,-1,"La réanimation prend les plus graves."],["etmed",2,-1,"L'étage de plus en médecine a des lits prêts."]],
chlore:[["rea",1,-1,"La réanimation prend les plus graves."],["uhcd",0,-1,"Les lits courts servent de sas."]],
cyber:[["pharma",0,1,"Le robot de la pharmacie est bloqué aussi. Il a l'air de le savoir."],["labo",1,-1,"Le laboratoire est sur place : les résultats font cent mètres."]],
feu:[["etger",0,1,"Il y a un étage de plus à évacuer."],["smr",3,-1,"Le centre de rééducation peut loger des résidents."],["etmed",3,-1,"L'étage de plus en médecine a des lits prêts."]],
noir:[["rea",0,1,"En réanimation aussi, il faut ventiler à la main."],["pharma",3,1,"Le robot de la pharmacie garde les médicaments enfermés."]],
tempete:[["pharma",1,1,"Le robot de la pharmacie est au sous-sol. Il ne sait pas nager."],["eturg",2,-1,"L'étage de plus aux urgences reste au sec."]],
bronch:[["mmg",1,-1,"La maison médicale de garde reçoit les cas simples."],["mat",2,-1,"Les sages-femmes rassurent les parents."]],
canicule:[["mmg",1,-1,"La maison médicale de garde reçoit les cas simples."],["med10",2,-1,"Les dix lits de médecine sont prêts."]],
marins:[["heli",1,-1,"L'hélicoptère ramène les passagers les plus loin."],["rea",2,-1,"La réanimation prend les plus graves."]],
eau:[["dial",1,1,"Une dialyse demande beaucoup d'eau. Il faut en trouver ailleurs."],["labo",3,-1,"Le laboratoire contrôle l'eau toutes les heures."]]};
/* ce qu'une crise mal gérée laisse derrière elle : [service, lits fermés, phrase, phrase de fin] */
const SUITE={
feu:["ger",8,"Huit lits de gériatrie sont fermés pour travaux","Les huit lits brûlés de gériatrie rouvrent."],
eau:["blo",5,"Cinq places du bloc sont fermées, le temps de contrôler l'eau","L'eau est propre. Les cinq places du bloc rouvrent."],
noir:["blo",4,"Quatre places du bloc sont fermées, le temps de réparer le réseau électrique","Le courant tient. Les quatre places du bloc rouvrent."],
tempete:["med",6,"Six lits de médecine sont fermés : l'eau est passée par là","Les murs sont secs. Les six lits de médecine rouvrent."],
chlore:["urg",6,"Six places des urgences sont fermées, le temps de décontaminer","Les six places des urgences rouvrent. L'odeur, elle, reste."]};
/* un bâtiment obtenu par un dossier ou une histoire : le chantier commence, sans passer par l'onglet Projets */
const vide=(N,n)=>[...Array(n).keys()].find(k=>!Object.values(N.PJ).some(p=>p.pl===k));
function donne(N,i){if(N.PJ[i])return;const t=PJ[i],l=vide(N,12);if(t[5]&&l>7&&!ok(N,"coins"))N.PJ.coins={f:N.w,w:N.w,ok:1};N.PJ[i]={f:N.w+t[3],w:N.w,pl:t[5]?l:undefined}}
/* une occasion laissée à un autre : le projet n'est plus possible dans cet hôpital */
const NON={irm:"L'ARS n'en autorisait qu'une. Vous l'avez laissée à un autre"};
const ok=(N,i)=>N.PJ[i]&&N.PJ[i].ok;
/* un bâtiment ouvert : 1 point. Un objectif atteint : 2, à moitié : 1. Une année finie : 4 */
const points=N=>Object.values(N.PJ).filter(p=>p.ok).length+(N.tt||0)+4*((N.an||1)-1);
const niveau=N=>{if(!N.libre)return 1;const p=points(N);let v=1;while(NIV[v+1]&&p>=NIV[v+1][1])v++;return Math.max(v,N.nve||1)};
const ouvert=(N,i)=>N.libre&&!N.non?.[i]&&niveau(N)>=EX[i].n&&(!EX[i].ap||ok(N,EX[i].ap));
const prod=(N,k,u)=>{let r=1;for(const i in N.PJ)if(N.PJ[i].ok&&EX[i]?.[k])r*=EX[i][k][u]||1;return r},som=(N,k)=>{let r=0;for(const i in N.PJ)if(N.PJ[i].ok&&EX[i]?.[k])r+=EX[i][k];return r};
/* ce que les spécialités rapportent par semaine : moitié moins quand leur service est débordé */
const gain=N=>{let r=0;for(const i in N.PJ)if(N.PJ[i].ok&&PJ[i]&&PJ[i][4]<0)r-=PJ[i][4]*(EX[i].s&&N.U[EX[i].s].load>1.1?.5:1);return r};
return{vide,CRISE,SUITE,NON,ok,donne,NIV,PJ,EX,CAP,TER,DEJA,points,niveau,ouvert,prod,som,gain}})();
