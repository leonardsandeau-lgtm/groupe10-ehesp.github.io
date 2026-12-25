/* La carrière : le poste occupé décide des onglets, des objectifs et de ce que font les collègues. Sans dessin. */
const A1K=(()=>{
/* [titre d'adjoint, titre de direction, ce qu'on fait, onglets d'adjoint, onglets en plus une fois à la direction, jauges jugées, chef, couleur] */
const MT={
rh:["Direction adjointe, ressources humaines","Direction des ressources humaines","Vous recrutez, vous retenez, vous nommez. Les agents ont tous un prénom, et un avis.",["ag","eq"],["al"],["E","D"],"bernard","#c22d25"],
fi:["Direction adjointe, finances","Direction déléguée aux finances","Vous tenez le budget et vous choisissez les projets. Vous dites non avec le sourire.",["bu","pj"],["al"],["K","J"],"victor","#f0b91e"],
pa:["Direction adjointe, patients et qualité","Direction de la qualité et des usagers","Vous vous occupez des malades : les lits, les sorties, les plaintes, la purée.",["pa","al"],["pj"],["N","P"],"odile","#197754"],
dg:["","Direction générale","Vous gérez tout, donc tout est votre faute.",[],[],null,"castaing","#23479a"]};
const TOUT=["ag","pa","pj","bu","al","eq"];
const dg=N=>!N.mt||N.mt=="dg"||N.nv>2;
const onglets=N=>dg(N)?TOUT:[...MT[N.mt][3],...(N.nv>1?MT[N.mt][4]:[])],a=(N,k)=>!N.libre||onglets(N).includes(k);
const titre=N=>dg(N)?MT.dg[1]:MT[N.mt][N.nv>1?1:0],jugees=N=>dg(N)?null:MT[N.mt][5];
/* qui s'occupe de ce qui n'est pas dans votre poste */
const QUI={ag:"bernard",eq:"bernard",bu:"victor",pj:"roche",pa:"odile",al:"castaing"};
/* les collègues jouent leur part au début du mois. A : le moteur, nt : le registre */
function delegue(N,A,nt){N.dlg=[];if(dg(N)||!N.libre)return;const j=N.jet,D=(q,t)=>N.dlg.push([q,t]),UK=A.UK,P=A.prevoit(N),man=u=>P.mm[u][1]-P.mm[u][0];
  if(!a(N,"ag")){N.jet=6;let g=0;for(const i of[...N.int||[]])if(i.r!="retraite"&&N.k>45&&N.jet>2&&A.retient(N,i.id,i.s?"conflit":i.r)==1)g+=i.n;const S=[...UK].sort((x,y)=>man(y)+P.U[y].us/8-man(x)-P.U[x].us/8);let r=0;
    if(A.venir(N)>=A.plafond(N)-1)A.fait(N,"poste");for(let k=0;k<2;k++)if(N.k>45&&N.cand.length&&A.venir(N)<A.plafond(N)){const c=[...N.cand].sort((x,y)=>A.CD[y][4]*A.CD[y][1]-A.CD[x][4]*A.CD[x][1])[0];if(A.fait(N,"recrute",c,S[k%2]))r+=A.CD[c][1]}
    if(N.dette>2600&&N.k>60){N.jet=2;A.fait(N,"heures")}N.jet=4;for(const u of S.slice(0,2)){A.fait(N,"visite",u);const Q=A.prevoit(N);if(Q.mm[u][1]-Q.mm[u][0]>3&&N.k>60)A.fait(N,"interim",u)}
    if(r)D("bernard",`J'ai recruté ${r} ${r>1?"personnes":"personne"}. L'une d'elles m'a demandé si c'était grave.`);else D("bernard",N.k>45?"Aucun candidat ce mois-ci. J'ai relu ma propre lettre de motivation.":"Plus d'argent pour recruter. J'ai souri à tout le monde.");if(g)D("bernard",`${g} ${g>1?"agents voulaient partir et restent":"agent voulait partir et reste"}. J'ai promis des choses.`)}
  if(!a(N,"bu")){N.jet=3;let t="";if(A.peut(N,"dm"))A.fait(N,"dm"),t="J'ai corrigé le budget. Il était faux avec beaucoup de soin.";if(A.peut(N,"fir"))A.fait(N,"fir"),t="Dossier envoyé à l'ARS. 40 pages, dont une utile.";if((N.ach||0)<1.5&&A.peut(N,"achat"))A.fait(N,"achat"),t="J'ai renégocié les gants. On en a deux fois plus, tous de la main gauche.";
    if(N.k<40&&A.peut(N,"ac"))A.fait(N,"ac"),t="J'ai demandé de l'aide à l'ARS. J'ai pleuré, un peu, sur la page 3.";else if(N.k<50&&A.peut(N,"emprunt"))A.fait(N,"emprunt"),t="J'ai emprunté. Le banquier m'a offert un café, et l'a facturé.";D("victor",t||"Les comptes tiennent. Ne touchez à rien, et respirez moins fort.")}
  if(!a(N,"pj")){N.jet=2;let t="";{const i=["repos","pool","sortie","maq","retour","codage","tuteur","self","plan","uhcd","labo","pharma","mmg","irm","smr","dial","cardio","mat","coins","cancer","fac"].find(i=>A.PJ[i]&&A.peutP(N,i)&&N.k-A.PJ[i][1]>35);if(i){const l=A.libreT(N);if(A.lance(N,i,l[0]))t=`Un chantier commence : ${A.PJ[i][0][0].toLowerCase()+A.PJ[i][0].slice(1)}. On a déjà percé un tuyau.`}}if(t)D("roche",t)}
  if(!a(N,"pa")&&N.pt&&[3,6,9].includes(N.mo)&&N.k>70){N.jet=1;const k=["sortie","accueil","repas","fin","chambre"].find(k=>!N.pt.sj[k]);if(k&&A1Q.monte(N,k))D("odile",`Pour les malades, j'ai obtenu mieux : ${A1Q.SJ[k][1][N.pt.sj[k]][0][0].toLowerCase()+A1Q.SJ[k][1][N.pt.sj[k]][0].slice(1)}.`)}
  N.jet=j}
/* la fin de l'année : moyenne des deux jauges de votre poste */
const val=(N,k)=>k=="N"?(N.pt?.n??50):k=="K"?Math.max(0,Math.min(100,N.k/3.5)):N.x[k],moy=N=>{const J=jugees(N)||["P","E","D","J","K"];return J.reduce((s,k)=>s+val(N,k),0)/J.length},promu=N=>moy(N)>=48;
return{MT,TOUT,QUI,dg,a,onglets,titre,jugees,delegue,val,moy,promu}})();
