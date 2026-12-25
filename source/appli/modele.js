// Modèle de choix : régression logistique bayésienne sur la différence entre deux postes (Bradley-Terry avec attributs).
const Modele=(()=>{
  const F=["fin","med","rh","str","qua","ach","ops","num"],T=["CHU","CH","PSY"];
  let R=[],ref=[0,0],mn=null;
  const noms=()=>[...F.map(k=>"f:"+k),...T.map(k=>"t:"+k),"dist","adj","gv","taille",...R.map(k=>"r:"+k)];
  const prior=()=>[...F.map(()=>1),...T.map(()=>.6),1,.6,1,.8,...R.map(()=>.25)];
  const km=p=>p.x==null?1000:Math.hypot(p.x-ref[0],p.y-ref[1]); // outre-mer : plafond de 1 000 km dans le calcul
  // éloignement : temps de train quand il est connu, sinon distance ; plafond de 8 h, appliqué à la Corse et aux outre-mer
  const loin=p=>mn?(m=>m==null?4:Math.min(4,m/120))(mn(p)):km(p)/250;
  const vec=p=>[...F.map(k=>p.f==k?1:p.s?.includes(k)?.5:0),...T.map(k=>+(p.t==k)),loin(p),p.a,+(p.g==2),p.l||0,...R.map(k=>+(p.r==k))];
  const dot=(a,b)=>{let s=0;for(let i=0;i<a.length;i++)s+=a[i]*b[i];return s};
  const sig=z=>1/(1+Math.exp(-z));
  function inv(A){const n=A.length,M=A.map((r,i)=>[...r,...r.map((_,j)=>+(i==j))]);
    for(let i=0;i<n;i++){const d=M[i][i];for(let j=0;j<2*n;j++)M[i][j]/=d;for(let k=0;k<n;k++)if(k!=i){const f=M[k][i];if(f)for(let j=0;j<2*n;j++)M[k][j]-=f*M[i][j]}}
    return M.map(r=>r.slice(n))}
  // obs : [{a:poste, b:poste, y:1 si a choisi, 0 si b, .5 si égalité}]
  function ajuste(obs){
    const v=prior(),n=v.length;let w=Array(n).fill(0),C;const D=obs.map(o=>{const a=vec(o.a),b=vec(o.b);return a.map((x,i)=>x-b[i])});
    for(let it=0;it<9;it++){
      const g=w.map((x,i)=>-x/v[i]),H=v.map((s,i)=>v.map((_,j)=>i==j?1/s:0));
      D.forEach((d,k)=>{const p=sig(dot(w,d)),q=p*(1-p),e=obs[k].y-p;for(let i=0;i<n;i++)if(d[i]){g[i]+=e*d[i];for(let j=0;j<n;j++)H[i][j]+=q*d[i]*d[j]}});
      C=inv(H);const s=C.map(r=>dot(r,g));w=w.map((x,i)=>x+s[i]);if(Math.max(...s.map(Math.abs))<1e-6)break}
    return{w,C,score:p=>dot(w,vec(p)),proba:(a,b)=>sig(dot(w,vec(a))-dot(w,vec(b))),
      // gain attendu sur les seules fonctions, pour les départager plus vite
      infoF:(a,b)=>{const x=vec(a),y=vec(b),d=x.map((z,i)=>z-y[i]),p=sig(dot(w,d)),q=p*(1-p),c=C.map(r=>dot(r,d));let s=0,m=0;for(let i=0;i<8;i++)m+=c[i]/8;for(let i=0;i<8;i++)s+=(c[i]-m)**2;return q*s/(1+q*dot(d,c))},
      info:(a,b)=>{const x=vec(a),y=vec(b),d=x.map((z,i)=>z-y[i]),p=sig(dot(w,d));return p*(1-p)*dot(d,C.map(r=>dot(r,d)))}}}
  // un duel sur trois est tiré au hasard : lui seul sert à mesurer la fiabilité
  function paire(m,L,vus,n,rnd=Math.random){
    const t=()=>{let a,b,k=0;do{a=L[rnd()*L.length|0];b=L[rnd()*L.length|0]}while((a==b||a.k==b.k&&a.f==b.f||vus.has([a.id,b.id].sort().join()))&&++k<200);return[a,b]};
    if(n%3==2)return{p:t(),c:1};
    let best,s=-1;for(let i=0;i<150;i++){const p=t(),z=n%3==1?m.info(...p):m.infoF(...p);if(z>s){s=z;best=p}}return{p:best,c:0}}
  // chances que chaque fonction soit la première (un) ou parmi les trois premières (trois), par tirages dans la loi a posteriori
  function chances(m){
    const L=[];for(let i=0;i<8;i++){L.push([]);for(let j=0;j<=i;j++){let v=m.C[i][j];for(let k=0;k<j;k++)v-=L[i][k]*L[j][k];L[i][j]=i==j?Math.sqrt(Math.max(v,1e-9)):v/L[j][j]}}
    let s=12345;const u=()=>(s=(s*1664525+1013904223)%4294967296)/4294967296,g=()=>Math.sqrt(-2*Math.log(u()+1e-12))*Math.cos(6.2832*u());
    const un=Array(8).fill(0),trois=Array(8).fill(0),N=2000;
    for(let t=0;t<N;t++){const z=F.map(g),x=F.map((_,i)=>{let a=m.w[i];for(let j=0;j<=i;j++)a+=L[i][j]*z[j];return a}),o=F.map((_,i)=>i).sort((a,b)=>x[b]-x[a]);un[o[0]]++;o.slice(0,3).forEach(i=>trois[i]++)}
    return F.map((f,i)=>({f,un:un[i]/N,trois:trois[i]/N})).sort((a,b)=>b.un-a.un)}
  // postes proposés en duel : la zone choisie, complétée ailleurs pour les fonctions qui y ont moins de cinq postes
  const reserve=(L,g)=>{const n={};L.forEach(p=>{if(p.g>=g)n[p.f]=(n[p.f]||0)+1});return L.filter(p=>p.g>=g||(n[p.f]||0)<5)};
  return{F,T,chances,reserve,noms,vec,km,ajuste,paire,regle:(r,p,t)=>{R=r;ref=p;mn=t||null}}
})();

// Appels de la garde. [clé, lieu, gravité 1-3, minutes avant aggravation, qui appelle, titre, situation, aggravation, choix, repère]
// Choix : [texte, minutes, valeur 0-3, style (v va voir, a associe, d délègue, t tranche), [patients, équipes, hôpital], suite]
const APPELS=[
["lits","urg",3,40,"cadre de nuit","Quatorze brancards, zéro lit","Quatorze patients attendent un lit dans le couloir. Le médecin des urgences veut savoir ce que vous faites.","Deux patients sont repartis sans avoir été vus.",[
 ["Compter les lits avec le médecin et le cadre, lancer le plan de mobilisation interne",20,3,"a",[2,2,1],"Six lits se libèrent et deux patients partent dans un hôpital voisin."],
 ["Descendre voir la situation",30,2,"v",[1,2,0],"Votre présence fait du bien. Les lits attendent encore un coup de fil."],
 ["Rassurer l'équipe et lui demander de tenir jusqu'à la réunion des lits de demain matin",5,0,"t",[-2,-3,-1],"L'équipe a tenu. Elle s'en souviendra."]],"Le plan de gestion des tensions a deux niveaux : la mobilisation interne, puis le plan blanc (code de la santé publique, article L. 3131-7)."],
["car","urg",3,15,"médecin du SAMU","Un car sur le bas-côté","Vingt-deux blessés sont annoncés. Les premiers arrivent dans une demi-heure.","Les premiers blessés arrivent et personne n'est prêt.",[
 ["Déclencher le plan blanc et ouvrir la cellule de crise",15,3,"t",[3,1,2],"Les renforts arrivent avant le premier camion."],
 ["Demander l'avis du chef d'établissement, puis décider",10,2,"a",[1,0,1],"Il répond à la cinquième sonnerie : « Évidemment ! »"],
 ["Prévenir les urgences et attendre un bilan plus précis pour ne pas mobiliser tout l'hôpital",5,1,"d",[-1,-1,0],"Le bilan précis arrive en même temps que les blessés."]],"Le directeur déclenche le plan blanc, et l'ADG selon sa délégation. Mieux vaut le lever trop tôt que le lancer trop tard."],
["cyber","tec",3,20,"technicien informatique","Tous les écrans affichent le même message","Une demande de rançon s'affiche dans quatre services. Les dossiers ne s'ouvrent plus.","Le laboratoire et la pharmacie sont touchés à leur tour.",[
 ["Couper le réseau, laisser les machines allumées, passer au papier",20,3,"a",[2,1,3],"L'attaque s'arrête à quatre services. Les stylos circulent."],
 ["Attendre l'informaticien d'astreinte avant de toucher à quoi que ce soit",5,1,"d",[-1,0,-2],"Il arrive en quarante minutes. Le virus aussi."],
 ["Faire éteindre et redémarrer tous les postes, en commençant par les urgences et le bloc",10,0,"t",[-1,-1,-3],"Les postes redémarrent. Les traces de l'attaque ont disparu."]],"On déconnecte sans éteindre, on ne paie pas et on déclare : c'est une obligation (code de la santé publique, article L. 1111-8-2). CERT Santé, jour et nuit : 09 72 43 91 25."],
["dossier","dir",2,60,"agent du standard","La police veut un dossier médical","Un policier demande le dossier d'un patient. Il n'a aucun document avec lui.","Le policier est monté dans le service et l'interne ne sait pas quoi répondre.",[
 ["Demander une réquisition écrite et joindre le médecin concerné",10,3,"a",[1,1,2],"Il revient avec la réquisition. Tout se passe bien."],
 ["Refuser et raccrocher",2,1,"t",[0,0,-1],"Vous avez raison sur le fond. La forme fera l'objet d'un courrier."],
 ["Relever son matricule, puis lui remettre une copie du dossier pour ne pas gêner l'enquête",5,0,"t",[-2,-1,-2],"Le secret médical vient de sortir par la grande porte."]],"Un dossier sort sur réquisition, avec l'accord du médecin (code de procédure pénale, articles 60-1 et 77-1-1), ou lors d'une perquisition en présence d'un représentant de l'Ordre (article 56-3)."],
["tiers","psy",2,45,"infirmière de psychiatrie","Une admission à signer","Une mère demande des soins psychiatriques pour son fils. Le dossier contient sa lettre et un seul certificat, qui parle d'urgence.","Le fils veut partir et personne ne sait dans quel cadre il est là.",[
 ["Vérifier les identités, la lettre et le certificat, puis signer la procédure d'urgence",15,3,"t",[2,1,2],"Le dossier est complet. Le juge n'aura rien à redire."],
 ["Signer tout de suite, on vérifiera demain",2,1,"t",[0,0,-2],"La lettre n'était pas signée. La mesure tombera."],
 ["Refuser l'admission et demander à la mère de revenir avec un second certificat",5,0,"t",[-3,-1,0],"C'est vrai en temps normal. Pas en urgence."]],"En urgence, un seul certificat suffit (article L. 3212-3). Le directeur vérifie la demande et l'identité du demandeur avant de décider (article L. 3212-1)."],
["ide","srv",3,35,"cadre de nuit","Il manque une infirmière","Une seule infirmière pour vingt-huit patients. Son collègue du soir vient de finir ses douze heures.","Les traitements de minuit ont une heure de retard.",[
 ["Chercher avec le cadre un renfort au pool et dans les autres services",15,3,"a",[2,2,1],"La chirurgie prête une infirmière. Vous lui devez un croissant."],
 ["Appeler vous-même les agents en repos, un par un",40,1,"v",[-1,0,0],"Le onzième appel est le bon."],
 ["Demander au collègue du soir de rester jusqu'au matin, contre une journée de récupération",5,0,"t",[-1,-3,-1],"Il reste. Il sera en arrêt vendredi."]],"L'amplitude d'une journée de travail ne dépasse pas douze heures, et le repos entre deux journées dure au moins douze heures (décret n° 2002-9)."],
["noir","tec",3,15,"agent de sécurité","Le bâtiment C est dans le noir","Le courant est coupé. Le groupe de secours a démarré partout, sauf au bâtiment C où trois patients ont un respirateur.","Les batteries des respirateurs passent sous les 30 %.",[
 ["Faire vérifier ces trois patients et envoyer le technicien",10,3,"a",[3,1,1],"Les trois respirateurs tiennent sur batterie. La lumière revient."],
 ["Appeler le fournisseur d'électricité",15,1,"d",[-1,0,0],"Votre temps d'attente est estimé à onze minutes."],
 ["Descendre au local électrique avec un agent pour comprendre d'où vient la panne",25,0,"v",[-2,0,0],"Vous confirmez que c'est bien un local électrique."]],"Bon réflexe : d'abord les patients qui dépendent d'une machine, ensuite la cause de la panne."],
["feu","srv",3,10,"agent de sécurité","Alarme incendie en gériatrie","De la fumée sort d'une chambre au deuxième étage. Vingt-quatre patients, deux soignants.","La fumée gagne le couloir.",[
 ["Laisser agir la sécurité, confirmer les pompiers, préparer la zone voisine",10,3,"d",[3,2,1],"Une bouilloire oubliée. Tout le monde va bien, sauf la bouilloire."],
 ["Aller vérifier s'il y a vraiment le feu",15,1,"v",[-1,0,0],"Il y a vraiment de la fumée. Vous l'aviez su par téléphone."],
 ["Évacuer tout de suite les cent vingt patients du bâtiment vers le parking",30,0,"t",[-3,-2,-1],"Cent vingt patients en pyjama sur le parking, pour une bouilloire."]],"Bon réflexe : à l'hôpital, on déplace d'abord les patients vers une zone protégée au même étage. L'évacuation dehors vient en dernier recours."],
["disparu","srv",3,15,"infirmier de gériatrie","Un patient a disparu","Il a quatre-vingt-deux ans, il est désorienté et en pyjama. Dehors, il gèle.","Cela fait une heure que personne ne l'a vu.",[
 ["Lancer la fouille des locaux et prévenir tout de suite la police et la famille",15,3,"a",[3,1,2],"Une patrouille le retrouve à l'abribus. Il attendait le 14."],
 ["Organiser une fouille complète de l'hôpital, étage par étage, puis appeler la police si besoin",45,1,"v",[-1,0,-1],"Vous connaissez maintenant très bien les sous-sols."],
 ["Attendre un peu, il revient souvent",2,0,"d",[-3,-1,-2],"Cette fois, il n'est pas revenu seul. On l'a retrouvé transi."]],"Bon réflexe : les recherches et l'alerte partent en même temps. On note l'heure de chaque appel."],
["transfu","urg",3,15,"pédiatre","Des parents refusent une transfusion","Leur fille a six ans. Le médecin dit que sa vie est en jeu.","L'état de l'enfant se dégrade.",[
 ["Soutenir le médecin, qui peut soigner malgré ce refus, et prévenir le procureur",10,3,"a",[3,2,2],"L'enfant est soignée. Vous restez un moment avec les parents."],
 ["Monter expliquer vous-même la situation aux parents et chercher leur accord",30,1,"v",[-1,0,0],"Ils vous écoutent, mais le temps passe."],
 ["Respecter le refus des parents",5,0,"t",[-3,-3,-2],"Le médecin a dû passer outre, sans vous."]],"Si le refus des parents risque d'avoir des conséquences graves pour l'enfant, le médecin délivre les soins indispensables (code de la santé publique, article L. 1111-4). La décision est médicale."],
["presse","dir",1,90,"agent du standard","Un journaliste au bout du fil","Il affirme qu'une chanteuse vient d'être admise chez vous. Il veut une confirmation.","Il a rappelé trois services.",[
 ["Ne rien confirmer et le renvoyer vers la communication",3,3,"t",[1,1,2],"« Ni oui ni non » fera un très mauvais titre. C'est réussi."],
 ["Répondre qu'elle n'est pas là",3,1,"t",[0,0,-1],"Il a une photo. Vous passez pour un menteur."],
 ["Confirmer sa présence, sans donner de détails sur son état de santé",3,0,"t",[-2,0,-2],"Les détails, il les trouvera tout seul."]],"Bon réflexe : dire qu'une personne est hospitalisée, c'est déjà livrer un secret. On ne confirme rien et on ne dément rien."],
["cris","urg",3,15,"infirmière d'accueil","Ça crie aux urgences","Un homme a frappé un aide-soignant et menace l'équipe. La salle d'attente est pleine.","Il a cassé la vitre de l'accueil.",[
 ["Appeler la sécurité et la police, mettre l'équipe à l'abri",20,3,"a",[2,3,1],"La police l'emmène. Vous accompagnez l'aide-soignant pour sa plainte."],
 ["Descendre lui parler calmement, seul, pour éviter d'envenimer la situation",20,1,"v",[0,1,-1],"Il se calme, puis plus du tout. La police arrive."],
 ["Demander à l'équipe de le calmer",3,0,"d",[-1,-3,-1],"L'équipe vous remercie de votre confiance."]],"Bon réflexe : la sécurité de l'équipe d'abord, puis la déclaration, la plainte et des nouvelles le lendemain."],
["defunt","dir",1,120,"agent du standard","Une famille endeuillée","Un patient est décédé dans la soirée. Sa famille voudrait le ramener à la maison cette nuit.","La famille attend dans le hall, sans nouvelles.",[
 ["Rappeler la famille, expliquer les étapes et joindre la chambre mortuaire",15,3,"a",[1,1,2],"Ils partiront demain matin, avec les bons papiers et moins d'inquiétude."],
 ["Autoriser le départ tout de suite, au vu de la douleur de la famille",3,1,"t",[0,-1,-1],"Le transporteur refuse : il manque des documents."],
 ["Répondre que rien n'est possible la nuit",3,0,"t",[-1,0,-2],"C'était peut-être vrai. Ce n'était pas la bonne réponse."]],"Bon réflexe : donner un interlocuteur et une heure. Le départ d'un corps suppose des documents et un professionnel du funéraire."],
["secret","mat",2,30,"sage-femme","Elle ne veut pas donner son nom","Une femme arrive pour accoucher et demande que personne ne sache qui elle est.","L'accueil lui réclame sa carte d'identité pour la troisième fois.",[
 ["Ne demander aucun papier et faire prévenir le conseil départemental",10,3,"a",[3,1,2],"Elle est accueillie, informée de ses droits et tranquille."],
 ["Laisser la sage-femme s'en occuper",2,1,"d",[0,0,0],"Elle fait très bien son travail. Le département, lui, n'est pas prévenu."],
 ["Demander une pièce d'identité et la garder sous enveloppe, pour la sécurité des soins",5,0,"t",[-3,0,-2],"Elle repart. Il faut la rattraper dans le hall."]],"Toute femme peut accoucher dans le secret. Aucune pièce d'identité n'est exigée et aucune enquête n'est faite (code de l'action sociale et des familles, article L. 222-6)."],
["bracelet","mat",3,8,"agent de sécurité","L'alarme de la maternité sonne","Le bracelet d'un nouveau-né vient de passer la porte du service.","Personne ne sait où est le bébé depuis dix minutes.",[
 ["Faire fermer les issues et compter les bébés avec l'équipe",8,3,"a",[3,1,1],"Le père cherchait la machine à café, son fils dans les bras."],
 ["Monter à la maternité pour voir avec l'équipe ce qui se passe",12,1,"v",[0,1,0],"Vous croisez un père et son bébé dans l'ascenseur. Beau hasard."],
 ["Faire couper l'alarme, elle sonne souvent",2,0,"t",[-3,-1,-2],"Le silence dure trois minutes. Elles sont longues."]],"Bon réflexe : une alarme de ce type se traite comme vraie jusqu'à preuve du contraire."],
["fuite","tec",2,30,"manipulateur radio","Il pleut dans le scanner","L'eau coule du plafond, juste au-dessus de la machine.","L'eau atteint l'armoire électrique.",[
 ["Faire couper l'eau et le courant, prévenir le SAMU",15,3,"a",[2,1,2],"Les ambulances vont ailleurs. Le scanner sèche."],
 ["Faire venir en urgence le réparateur du scanner et attendre son diagnostic",20,1,"d",[-1,0,0],"Il confirme que l'eau n'est pas bonne pour les scanners."],
 ["Envoyer des seaux",3,0,"d",[-1,-1,-3],"Très bons seaux. Le scanner coûtait plus cher."]],"Bon réflexe : dès qu'un équipement vital s'arrête, le SAMU doit le savoir pour orienter les patients."],
["anesth","urg",3,25,"cadre du bloc","Plus d'anesthésiste","Le médecin de garde est malade et vient de quitter le bloc. Aucune opération en cours.","Une césarienne urgente s'annonce.",[
 ["Appeler le chef de service et l'astreinte, et prévenir le SAMU",15,3,"a",[3,1,1],"La remplaçante arrive en trente-cinq minutes. Il était temps."],
 ["Fermer le bloc jusqu'au matin et prévenir l'équipe de nuit",5,1,"t",[-1,0,-1],"C'est prudent. Encore fallait-il le dire au SAMU."],
 ["Attendre : rien n'est prévu cette nuit",2,0,"d",[-3,-1,-1],"Les urgences, par principe, ne sont pas prévues."]],"Bon réflexe : une ligne de garde vide se couvre ou se signale, tout de suite."],
["ascenseur","tec",2,40,"agent du standard","Coincés entre deux étages","Un brancardier et une patiente sont bloqués dans l'ascenseur. Elle va bien. Lui commence à chanter.","La patiente demande à sortir. Elle connaît la chanson.",[
 ["Envoyer le technicien, garder le contact par l'interphone, prévenir un soignant",8,3,"a",[2,1,1],"Ils sortent au bout de vingt minutes, sous les applaudissements."],
 ["Appeler les pompiers",5,2,"d",[1,0,0],"Ils arrivent vite. Le technicien aussi. Il y a du monde."],
 ["Demander à la sécurité de forcer les portes pour les sortir au plus vite",10,0,"t",[-2,-1,-1],"L'ascenseur est ouvert. Il est aussi cassé pour trois semaines."]],"Bon réflexe : parler aux personnes bloquées toutes les cinq minutes, et noter leur état."],
["noel","tec",2,40,"infirmière de pédiatrie","Le Père Noël est coincé","Le bénévole de la pédiatrie est bloqué dans l'ascenseur, avec sa hotte et quarante-deux peluches.","Les enfants ont entendu une voix dans la cage d'ascenseur.",[
 ["Envoyer le technicien, garder le contact par l'interphone, occuper les enfants",8,3,"a",[2,2,1],"Il sort à temps. Un enfant note que les rennes auraient suffi."],
 ["Appeler les pompiers",5,2,"d",[1,1,0],"Le Père Noël arrive en camion rouge. Triomphe."],
 ["Expliquer aux enfants qu'il ne viendra pas",3,0,"t",[-3,-2,-1],"On entend pleurer jusqu'à la cardiologie."]],"Bon réflexe : parler à la personne bloquée toutes les cinq minutes. Même au pôle Nord."],
["froid","srv",2,45,"aide-soignante de l'EHPAD","Treize degrés à l'EHPAD","Le chauffage est tombé en panne. Soixante résidents dorment.","Trois résidents grelottent.",[
 ["Regrouper les résidents au chaud et appeler le chauffagiste d'astreinte",15,3,"a",[3,1,1],"Tisane générale dans la salle commune. On demande à recommencer."],
 ["Appeler le chauffagiste et attendre",5,1,"d",[-1,-1,0],"Il répare en deux heures. Elles ont été fraîches."],
 ["Faire acheter des radiateurs d'appoint et en installer un par chambre",30,0,"t",[-1,0,-2],"Douze radiateurs, une seule prise. Le bâtiment est dans le noir."]],"Bon réflexe : protéger les personnes tout de suite, réparer en parallèle. Un radiateur d'appoint ajoute un risque d'incendie."],
["oxygene","tec",3,10,"technicien de garde","La pression d'oxygène baisse","L'alarme de la centrale sonne. La réanimation est à l'autre bout du réseau.","La réanimation passe sur bouteilles.",[
 ["Basculer sur la réserve avec le technicien et faire vérifier les patients sous oxygène",8,3,"a",[3,1,1],"La pression remonte. Personne n'a rien senti."],
 ["Appeler le fournisseur et commander une livraison urgente avant la fin de la nuit",10,1,"d",[-2,0,0],"Le camion est en route, depuis Orléans."],
 ["Noter l'alarme et regarder dans une heure",2,0,"d",[-3,-2,-2],"Vous n'avez pas eu à attendre une heure."]],"Bon réflexe : un fluide médical qui baisse passe avant tout le reste, avec le technicien, le pharmacien et les services concernés."],
["elu","dir",1,100,"agent du standard","Un élu vous appelle","Son beau-frère attend aux urgences depuis cinq heures. Il compte sur vous.","Il a trouvé votre numéro personnel.",[
 ["L'écouter, expliquer que l'ordre dépend de la gravité, et en rester là",5,3,"t",[1,2,1],"Il râle, puis il comprend. L'équipe apprend que vous avez tenu."],
 ["Ne pas le rappeler",1,1,"t",[0,0,-1],"Il en parlera au conseil de surveillance."],
 ["Demander aux urgences de le voir maintenant, pour éviter une histoire demain",5,0,"t",[-2,-3,-1],"Il avait une entorse. Tout le service est au courant."]],"Bon réflexe : aux urgences, seule la gravité décide de l'ordre. Votre fermeté protège l'équipe."],
["bague","srv",1,120,"infirmière de chirurgie","Une bague a disparu","Une patiente ne retrouve plus son alliance. Elle pense à un vol.","La patiente accuse sa voisine de chambre.",[
 ["Faire chercher, noter les faits par écrit et l'informer de ses recours",10,3,"d",[1,1,1],"L'alliance était dans le sachet du petit-déjeuner."],
 ["Voir ça demain",1,1,"t",[-1,0,-1],"Demain, le sachet sera parti."],
 ["Vous excuser et lui promettre par écrit que l'hôpital remboursera la bague",3,0,"t",[0,0,-3],"Vous venez d'engager l'hôpital pour un bijou retrouvé à midi."]],"Pour un objet confié en dépôt, l'hôpital répond de la perte dans la limite d'un plafond. Le dépôt est facultatif (mémento de l'administrateur de garde, AP-HP, 2017)."],
["cafe","dir",1,240,"interne de garde","La machine à café est en panne","L'interne vous appelle en personne. Le ton est grave.","L'interne a trouvé du café soluble. Il vous en veut.",[
 ["Compatir et le noter pour demain",1,3,"t",[0,1,0],"Il voulait surtout parler à quelqu'un."],
 ["Apporter votre propre cafetière",20,2,"v",[0,3,0],"Vous êtes une légende. Vous êtes aussi en retard sur le reste."],
 ["Réveiller le technicien d'astreinte",10,0,"d",[0,-2,-1],"Il est venu. Il ne vous parle plus."]],"Bon réflexe : tout appel mérite une réponse, tous ne méritent pas une astreinte."],
["partir","srv",2,50,"infirmier de cardiologie","Un patient veut partir","Il est opéré depuis deux jours, il est lucide et il a mis ses chaussures.","Il est dans l'ascenseur, sa perfusion à la main.",[
 ["Vérifier que le médecin l'a informé des risques, puis lui proposer de signer une attestation",8,3,"a",[2,1,2],"Il écoute le médecin, hésite et reste jusqu'au matin."],
 ["Le laisser partir sans formalité",1,1,"t",[-1,0,-2],"Il est libre. Vous n'avez aucune trace de l'information donnée."],
 ["Faire fermer la porte du service, le temps que le chirurgien passe à huit heures",2,0,"t",[-2,-1,-3],"Vous venez de retenir quelqu'un contre son gré."]],"Bon réflexe : un adulte lucide peut refuser les soins et quitter l'hôpital. Le médecin l'informe des risques et on garde une trace écrite."],
["retrait","srv",2,60,"représentante du personnel","L'équipe veut s'arrêter","Une porte de secours reste bloquée depuis hier. L'équipe estime qu'elle est en danger.","L'équipe est réunie dans le couloir, manteaux sur le dos.",[
 ["Aller écouter l'équipe, constater le problème et le faire régler",25,3,"v",[1,3,2],"La porte est débloquée en dix minutes. Elle attendait depuis hier."],
 ["Proposer d'en parler demain en réunion",3,1,"d",[0,-2,0],"Demain, il y aura beaucoup de monde à cette réunion."],
 ["Rappeler que la continuité des soins interdit de s'arrêter la nuit",3,0,"t",[-1,-3,-2],"C'est faux, et ils ont le texte sous les yeux."]],"Bon réflexe : devant un danger signalé, on va voir, on fait cesser le danger et on assure la continuité des soins."],
["sanglier","dir",1,180,"agent de sécurité","Un sanglier sur le parking","Il a l'air calme. Les ambulances, un peu moins.","Il s'est couché devant l'entrée des urgences.",[
 ["Bloquer l'accès à pied, dévier les ambulances, appeler la police",8,3,"a",[1,1,1],"Il repart vers le rond-point. Il connaissait le chemin."],
 ["Envoyer un agent avec une lampe",5,1,"d",[0,-1,0],"L'agent court plus vite que prévu."],
 ["Sortir le faire fuir",15,0,"v",[0,1,-2],"Vous courez plus vite que prévu."]],"Bon réflexe : on éloigne les gens, pas l'animal."],
["helico","dir",1,150,"agent du standard","Le voisin et l'hélicoptère","Un riverain se plaint de l'atterrissage de tout à l'heure. C'est la troisième fois.","Il est à l'accueil, en robe de chambre.",[
 ["S'excuser pour le bruit, dire qu'il y avait un patient à bord, noter l'appel",4,3,"t",[0,1,2],"Il demande des nouvelles du patient."],
 ["Laisser sonner",1,1,"t",[0,0,-1],"Il a appelé le maire. Le maire a votre numéro."],
 ["Demander de décaler le prochain atterrissage",5,0,"t",[-3,-1,-1],"Le SAMU a cru à une blague."]],"Bon réflexe : une plainte écoutée à trois heures évite souvent un courrier à neuf heures."],
["poitrine","psy",3,12,"infirmier de psychiatrie","Une douleur dans la poitrine","Un patient de psychiatrie a mal depuis dix minutes. Il n'y a pas de médecin sur place.","La douleur gagne le bras.",[
 ["Faire appeler le 15 tout de suite et prévenir le médecin de garde",5,3,"a",[3,1,1],"Le SAMU est là en neuf minutes. Il est pris en charge à temps."],
 ["Trouver d'abord un soignant pour l'accompagner, puis demander une ambulance",20,1,"d",[-2,0,0],"L'accompagnant est prêt. Le patient l'était depuis longtemps."],
 ["Commander une ambulance pour demain matin",5,0,"t",[-3,-2,-2],"L'infirmier a appelé le 15 sans attendre. Heureusement."]],"Bon réflexe : une urgence vitale se traite comme partout ailleurs. L'escorte et les papiers suivent."],
["droits","psy",2,40,"infirmière de psychiatrie","« Je veux sortir maintenant »","Un patient admis sans son accord demande à partir et à parler à quelqu'un.","Il refuse maintenant de parler à l'équipe.",[
 ["Vérifier le cadre avec le médecin et lui faire expliquer ses recours",10,3,"a",[2,1,2],"Il ne sort pas ce soir, mais il sait à qui écrire."],
 ["Répondre que la question se posera lundi",2,1,"t",[-1,-1,-1],"Lundi est loin quand on n'a pas choisi d'être là."],
 ["Le laisser partir",2,0,"t",[-3,-2,-1],"Cette décision ne vous appartenait pas."]],"Un patient admis sans son accord garde des droits, dont celui de saisir le juge. Le juge contrôle aussi la mesure sous douze jours."],
["naissances","mat",3,15,"sage-femme","Quatre bébés, deux sages-femmes","Quatre accouchements avancent en même temps.","Une naissance a commencé dans le couloir.",[
 ["Appeler la sage-femme d'astreinte et préparer un transfert avec une maternité voisine",12,3,"a",[3,2,1],"Quatre naissances, zéro couloir. On vous propose un prénom."],
 ["Envoyer deux infirmières de chirurgie en renfort pour la nuit",8,1,"d",[0,-1,0],"Elles aident comme elles peuvent. Ce n'est pas leur métier."],
 ["Monter encourager l'équipe",15,0,"v",[-1,-1,0],"On vous a gentiment demandé de vous pousser."]],"Bon réflexe : un renfort du bon métier vaut mieux que trois paires de bras."]
];
