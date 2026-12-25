/* Les patients : ceux qui posent une question chaque mois, le plan des lits, la vie du séjour et la note qu'ils donnent. Sans dessin.
   Effets : comme partout, plus note±n (la note des patients) et lit.med±n (lits libérés ou occupés). */
const A1Q=(()=>{
const bn=(x,a=0,b=100)=>Math.max(a,Math.min(b,x));
/* [nom, âge, service, motif, visage, texte, choix : réponse, actions, effets, ce qui arrive]. Le dernier choix sert quand personne n'a répondu. */
const CP={
odette:["Odette Guivarc'h",94,"ger","Guérie depuis trois semaines",["#f0c9a8","chignon","#d2d1cc","#6a3f9c","#fff","lunettes"],"Odette peut sortir. Sa fille a changé de numéro, puis de serrure.",[
 ["Lui trouver une place en EHPAD",1,"lit.ger+3 K-2 note+4","Elle a choisi la chambre 12, la plus loin de l'arrêt de bus de sa fille."],
 ["La raccompagner en taxi",0,"lit.ger+2 J-4 note-4 D-1","Le taxi l'a ramenée une heure plus tard. Avec la facture, et un gâteau."],
 ["La garder encore un peu",0,"lit.ger-2 E+1","Elle connaît maintenant tous les codes. Elle ouvre aux livreurs."]]],
marcel:["Marcel Troadec",71,"urg","Attend un lit depuis mardi",["#e8b28c","ras","#9b9b95","#8a4b12","#fff",""],"Marcel est arrivé mardi. Nous sommes vendredi. Il a donné un prénom à son brancard.",[
 ["Lui trouver un lit dans l'heure",1,"note+4 P+2","Il a un lit. Il demande des nouvelles de Brigitte. C'est le brancard."],
 ["Lui offrir un vrai oreiller",0,"K-1 note+1","Il a noté l'oreiller cinq étoiles. Le couloir, une."],
 ["Le changer de couloir",0,"note-4 P-1","La vue est meilleure. Il voit la machine à café. Elle aussi attend quelqu'un."]]],
martin:["Jean Martin, et Jean Martin",66,"blo","Un seul des deux doit être opéré",["#f0c9a8","court","#9b9b95","#7fb2d9","#fff","badge"],"Deux Jean Martin partagent la même chambre. L'un attend une nouvelle hanche, l'autre attend son taxi. On vient d'endormir le second.",[
 ["Tout arrêter et relire les bracelets",0,"P+3 J+2 note+1","Il s'est réveillé avec sa hanche. Il trouve qu'elle va beaucoup mieux."],
 ["Payer des bracelets à code-barres",0,"K-12 P+4 J+3","Les deux Martin bipent. Un troisième est arrivé ce matin."],
 ["Demander lequel a mal",0,"P-2 J-4 E+1","Les deux ont levé la main."]]],
teckel:["Simone Rivoal",85,"med","Refuse de manger sans son chien",["#f0c9a8","carre","#d2d1cc","#c2409a","#fff",""],"Simone ne mange plus sans son teckel. Le teckel attend devant l'entrée depuis quatre jours. Il a mordu deux syndicalistes et un huissier.",[
 ["Le laisser entrer, avec un protocole",1,"note+5 E+2","Elle a mangé. Lui aussi, le pansement du voisin."],
 ["Lui apporter une photo du chien",0,"note+1","Elle a mangé la photo."],
 ["Appeler la fourrière",0,"note-5 D+1 E-2","Le chien est parti. Simone aussi, le lendemain, contre avis médical."]]],
senateur:["Un sénateur",63,"med","Une entorse",["#e8b28c","court","#d2d1cc","#262624","#fff","montre"],"Il veut une chambre seule, un étage calme, et si possible un autre genou.",[
 ["Le traiter comme tout le monde",0,"D+3 note+2 V-2","Il partage sa chambre avec un ancien contrôleur des impôts. Ils parlent beaucoup."],
 ["Lui proposer la chambre mortuaire",0,"E+4 J-3","Calme, seul, climatisé. Il a remercié, puis il a lu ce qui était écrit sur la porte."],
 ["Libérer une chambre pour lui",0,"K+8 D-4 note-3","Deux malades ont déménagé dans le couloir. L'un d'eux est journaliste."]]],
tanguy:["Yvon Tanguy",58,"med","Veut partir tout de suite",["#c98d63","barbe","#6b3f22","#cfe0ee","#cfe0ee",""],"Yvon part contre l'avis du médecin. En chemise d'hôpital, ouverte dans le dos. Il attend le bus 4.",[
 ["Aller lui expliquer les risques, et faire signer",1,"J+4 note+3","Il a signé sur le banc. Trois voyageurs ont signé aussi, par solidarité."],
 ["Lui prêter un pantalon",0,"K-1 note+3 J-1","Il est parti dignement. C'était le pantalon du docteur Roche."],
 ["Envoyer quelqu'un courir",0,"us+2 note-2","Deux infirmiers et un vigile. Il a gagné. Le bus aussi."]]],
puree:["Hervé Le Dantec",49,"blo","Genou",["#f0c9a8","court","#b5651d","#e0752d","#fff","lunettes"],"Hervé a envoyé la purée au laboratoire. Le laboratoire a trouvé de la purée, mais il demande à refaire le test.",[
 ["Descendre goûter avec lui",1,"note+4 D+1","Vous avez goûté. Vous êtes en observation dans la chambre voisine."],
 ["Lui donner du sel",0,"note+1","Il l'a mis sur les limaces du parking. C'est plus utile."],
 ["Lui dire que c'était du poisson",0,"note-4","Il est allergique au poisson. Il a fallu lui avouer la purée."]]],
mer:["Jeanne Abalain",79,"ger","Va mourir cette semaine, et le sait",["#e8b28c","long","#d2d1cc","#f0b91e","#fff",""],"Jeanne voudrait voir la mer une dernière fois. Et fumer une cigarette.",[
 ["Trouver une ambulance et une plage",1,"K-2 note+6 E+4","Elle a fumé la moitié de sa cigarette. L'ambulancier a gardé l'autre moitié."],
 ["Pousser son lit devant la fenêtre",0,"note+3 E+1","On voit le parking, et derrière, une bande bleue. Elle a dit que cela suffisait."],
 ["Rappeler que le tabac est interdit",0,"J+1 note-6 E-4","Le règlement a été respecté jusqu'au bout."]]],
hascoet:["Paul Hascoët",88,"med","Huit enfants dans le couloir",["#f0c9a8","ras","#d2d1cc","#55554f","#fff","lunettes"],"Paul a huit enfants, et huit avis sur son traitement. Le huitième est avocat. Paul, lui, voudrait dormir.",[
 ["Poser la question à Paul",1,"J+3 note+5","Il a répondu en une phrase. Personne n'y avait pensé."],
 ["Réunir la famille",0,"us+2 note+1","Quatre heures. Ils sont d'accord sur un point : c'est la faute de l'aîné."],
 ["Suivre l'avocat",0,"J-2 note-4","Il avait aussi un avis sur le testament."]]],
lindqvist:["Lars Lindqvist",44,"urg","Répond oui à tout",["#f0c9a8","long","#f0b91e","#197754","#fff","sac"],"Lars répond oui à toutes les questions. Oui, il a mal. Oui, il est enceinte. Il ne parle que suédois.",[
 ["Payer un interprète par téléphone",0,"K-3 P+2 note+5","Il s'est cassé le poignet. Il voulait aussi savoir où sont les toilettes. Depuis hier."],
 ["Utiliser une application",0,"note+1","Elle lui a demandé s'il souhaitait son foie avec vue sur jardin. Il a dit oui."],
 ["Parler plus fort",0,"note-4 P-2","Tout le couloir comprend maintenant très bien le français. Pas lui."]]],
morte:["Denise Kerdoncuff",77,"med","Décédée, d'après l'ordinateur",["#f0c9a8","carre","#9b9b95","#c22d25","#fff","lunettes"],"L'ordinateur dit que Denise est décédée. Elle proteste depuis lundi, chambre 214.",[
 ["Corriger son dossier avec elle",1,"J+3 note+4","Elle est revenue à la vie à 15 h 10, après signature du cadre."],
 ["Lui demander un certificat de vie",0,"J+1 note-2","Il faut un médecin, un timbre, et se présenter en personne. Elle a trouvé cela logique."],
 ["Envoyer la facture à la famille",0,"K+2 J-5 note-4","La famille a payé. Et organisé un repas. Denise y est allée."]]],
prat:["Robert Prat",69,"med","Ronfle à 88 décibels",["#e8b28c","barbe","#9b9b95","#6b3f22","#fff",""],"Robert ronfle. Ses trois voisins de chambre ont demandé à être opérés, juste pour l'anesthésie.",[
 ["Lui donner une chambre seule",0,"lit.med-1 note+3","Il dort seul. Il dit que c'est trop calme."],
 ["Le confier à la gériatrie",0,"note+1 us-1","Personne n'entend rien. Tout le monde est enfin heureux."],
 ["Distribuer des bouchons",0,"K-1 note-3","Cette nuit, personne n'a entendu l'alarme incendie. Robert non plus."]]],
jaffre:["Louis Jaffré",73,"urg","Vient chaque jour à 17 heures",["#c98d63","ras","#d2d1cc","#44443f","#fff","sac"],"Louis vient aux urgences tous les jours à 17 heures. Il n'a rien. Chez lui non plus.",[
 ["Lui trouver un club et un repas chaud",1,"z.urg-1 note+4 E+2","Il vient encore, mais à 16 heures, pour distribuer des gâteaux aux malades."],
 ["Lui faire un bilan complet",0,"K-4 P+1 note+1","On a fini par trouver quelque chose. À force."],
 ["Le renvoyer chez lui",0,"note-3 E-1","Il est revenu à 18 heures, pour se plaindre de 17 heures."]]],
bille:["Lou",5,"urg","Une bille dans le nez",["#f0c9a8","queue","#b5651d","#f0b91e","#fff",""],"Lou a mis une bille dans son nez. Sa sœur en a mis une aussi, pour comparer. Leur père a voulu montrer comment l'enlever.",[
 ["Les prendre tous les trois ensemble",0,"note+4 P+1","Trois billes. La plus grosse était celle du père."],
 ["Garder les billes pour l'accueil",0,"note+2 J-1","Le bocal est devenu un jeu. On compte onze nouveaux passages."],
 ["Les faire attendre",0,"note-3","Quatre heures. La sœur a trouvé un bouton."]]],
remi:["Rémi, sans adresse",52,"med","Guéri. Dehors, il gèle",["#e8b28c","barbe","#3a2418","#55554f","#fff","sac"],"Rémi est guéri. Il n'a pas d'adresse, il gèle, et la sortie est prévue à 11 heures.",[
 ["Lui trouver un hébergement",1,"lit.med+1 note+5 D+2","Il a une chambre, une clé et un voisin qui ronfle. Il dit merci pour les deux premiers."],
 ["Attendre une place",0,"lit.med-1 note+3 E+2","Neuf jours de plus. Il a réparé tous les stylos du service."],
 ["Le conduire à la gare",0,"lit.med+1 note-6 E-4","Il est revenu le soir même. En ambulance, cette fois."]]],
quere:["Monique Quéré",61,"blo","Opération reportée quatre fois",["#f0c9a8","queue","#9b9b95","#4fae88","#fff",""],"Monique est à jeun depuis dimanche. Son opération a été reportée quatre fois. Elle regarde son voisin d'une drôle de façon.",[
 ["L'opérer demain, en premier",1,"note+5 R-2 P+1","Opérée à 8 heures. À 11 heures, elle commandait le menu enfant et le menu adulte."],
 ["S'excuser avec un repas",0,"K-1 note+1","Elle a mangé. L'opération est donc reportée."],
 ["Reporter encore",0,"note-6 P-1","Son voisin a demandé à changer de chambre."]]],
vinaigre:["Kevin Bothorel",34,"med","Se soigne avec des vidéos",["#e8b28c","afro","#6b3f22","#e0752d","#fff","tel"],"Kevin se soigne avec une vidéo. Il a mis du vinaigre partout. Il a 39 de fièvre et il sent la salade.",[
 ["Demander au docteur Roche de lui parler",0,"R+2 note+2 P+1","Le docteur Roche a fait une vidéo. Elle a fait pleurer Kevin, puis 40 000 personnes."],
 ["Lui prendre son téléphone",0,"J-3 note-2","La fièvre est tombée. Son père, sa mère et ses abonnés ont appelé le standard."],
 ["Attendre que ça passe",0,"P-3 note-1","Il a essayé la vidéo suivante. C'était de l'ail."]]],
clown:["Pipo, clown",55,"blo","Appendice",["#fff","afro","#23479a","#4fae88","#f2a7c0",""],"Un clown est hospitalisé au bloc. Il fait peur à tout l'étage, surtout quand il ne sourit pas.",[
 ["Le présenter aux enfants des urgences",0,"note+3 E+2","Les enfants l'adorent. Les parents gardent une main sur la porte."],
 ["Le démaquiller",0,"note-1 P+1","C'était son vrai visage."],
 ["Prévenir les autres malades",0,"note-3","L'affichette disait : « Ne pas s'inquiéter ». Onze sorties contre avis médical."]]],
jambe:["Albert Stervinou",74,"ger","A perdu une jambe chez nous",["#f0c9a8","court","#d2d1cc","#197754","#fff",""],"On a perdu la jambe d'Albert. L'artificielle. L'autre va bien.",[
 ["Fouiller tout l'hôpital",1,"note+4 E+2","Elle tenait ouverte la porte de la lingerie depuis lundi. Très bien, d'ailleurs."],
 ["Lui en payer une neuve",0,"K-6 note+3 J+1","On a retrouvé l'ancienne le lendemain. Albert a maintenant une réserve."],
 ["Lui demander s'il en a une autre",0,"note-5 J-2","Il a répondu avec une grande précision."]]],
mariage:["Marie Lossec et Jo Cam",91,"ger","Veulent se marier",["#f0c9a8","chignon","#fff","#f2a7c0","#fff",""],"Marie et Jo ont 91 ans. Ils se sont rencontrés chambre 7 et veulent se marier. Les familles sont contre, à cause des meubles.",[
 ["Prêter la chapelle et l'interne pour la musique",1,"note+6 E+4 us-2","Ils ont dit oui deux fois, parce que le premier n'avait pas été entendu."],
 ["Leur donner une chambre double",0,"note+3 lit.ger-1","Ils se sont disputés dès le premier soir, au sujet de la fenêtre."],
 ["Attendre l'accord des familles",0,"note-4 J+1","Les familles réfléchissent. Elles ont tout leur temps, elles."]]],
gueguen:["Alain Guéguen",67,"med","41 pages de réclamation",["#f0c9a8","ras","#9b9b95","#23479a","#fff","papier"],"Alain a écrit 41 pages sur son séjour. Chapitre 3 : « Le thermomètre ».",[
 ["Le recevoir, avec les 41 pages",1,"J+2 note+4 D+1","Il avait raison sur 38 pages. Il a apporté le tome 2."],
 ["Lui proposer de devenir patient partenaire",0,"P+3 note+4 V-1","Il forme les internes. Le chapitre 3 est au programme."],
 ["Envoyer la lettre type",0,"J-3 note-4","Elle commençait par « Cher Monsieur NOM ». Il en a fait le chapitre 9."]]],
nedelec:["Guy Nédélec",59,"blo","S'est trompé d'hôpital",["#e8b28c","court","#6b3f22","#c22d25","#fff","montre"],"Guy devait se faire opérer à la clinique. Il est entré ici, il a suivi les flèches, et on l'a opéré. Il est ravi.",[
 ["Prévenir la clinique",0,"J+3 D+1","Elle cherche toujours l'homme qu'elle a opéré à sa place."],
 ["Changer toutes les flèches",0,"K-5 note+3","Les malades trouvent leur service. Deux visiteurs ont retrouvé leur voiture, garée en 2019."],
 ["Garder Guy, et la recette",0,"K+4 J-4","La clinique a envoyé sa facture. Guy a payé les deux."]]],
nolwenn:["Nolwenn Tréguer",31,"blo","Vient accoucher d'un bébé",["#e8b28c","long","#b5651d","#23479a","#fff",""],"Nolwenn attend un bébé. On vient de lui en annoncer trois. Le père est parti chercher la voiture. Ils sont venus à pied.",[
 ["Lui donner la grande chambre, et une aide",1,"note+6 E+3","Trois berceaux, trois prénoms. Le père est revenu. Avec une voiture plus grande."],
 ["Prêter deux berceaux",0,"K-2 note+3","Les bébés dorment. Les parents ont signé pour une chambre d'amis au service."],
 ["Lui rappeler qu'elle avait dit un seul",0,"note-5 J-1","Elle a proposé d'en laisser deux."]]],
gerard:["Gérard Pennec",62,"med","Collé à l'appareil",["#f0c9a8","ras","#9b9b95","#23479a","#fff",""],"L'IRM est un aimant géant. On a demandé à Gérard s'il avait du métal sur lui. Il a dit non. Il avait oublié la ceinture, les clés et la poêle.",[
 ["Arrêter l'appareil et tout déclarer",0,"K-8 J+4 P+2 note+2","Gérard est tombé. La poêle est au musée de l'hôpital, avec un dossier de quatre pages."],
 ["Le décrocher à la main",1,"us+2 note+3","Quatre agents, vingt minutes. Il a demandé si l'image était nette quand même."],
 ["Faire l'examen avec la poêle",0,"P-3 J-4 note-3","Le compte rendu mentionne une masse de 28 centimètres, avec un manche."]]],
huguette:["Huguette Mével",70,"med","Vient trois fois par semaine",["#f0c9a8","chignon","#d2d1cc","#f0b91e","#fff","lunettes"],"Huguette vient trois fois par semaine depuis l'ouverture. Elle a changé les fauteuils de place, les horaires, et le petit ami de l'infirmière.",[
 ["L'inviter au conseil des usagers",1,"note+5 P+2 D+1","Elle a pris la présidence en vingt minutes. Le fauteuil aussi."],
 ["Lui laisser choisir les horaires",0,"note+4 us+1","Tout le monde commence à 6 heures. Elle, à 10."],
 ["Remettre les fauteuils comme avant",0,"note-4 E-1","Elle a attendu que vous partiez."]]],
didier:["Didier Cloarec",45,"urg","Venu en hélicoptère, pour une cheville",["#c98d63","court","#3a2418","#e0752d","#fff","montre"],"Didier s'est tordu la cheville sur la plage. Il a appelé l'hélicoptère. Il demande maintenant s'il peut repartir par le même moyen.",[
 ["Lui expliquer à quoi sert l'hélicoptère",1,"J+2 note+2","Il a compris. Il a demandé s'il existait un bateau."],
 ["Lui appeler un taxi",0,"note+1","Le taxi a coûté plus cher. Didier a noté le vol cinq étoiles."],
 ["Le laisser remonter pour une photo",0,"note+3 P-2 R-2","La photo a fait le tour de la région. Onze chevilles se sont tordues le week-end suivant."]]],
fernande:["Fernande Quillien",82,"ger","Fleurit votre statue",["#f0c9a8","chignon","#d2d1cc","#6a3f9c","#fff","lunettes"],"Fernande dépose des fleurs devant votre statue, chaque matin. Elle vous croit mort. Elle dit que vous étiez quelqu'un de bien.",[
 ["Aller la détromper",1,"note+3 E+3","Elle vous a regardé longtemps. Elle préfère la statue."],
 ["La laisser faire",0,"note+3","D'autres viennent maintenant. Quelqu'un a laissé une bougie, et une facture."],
 ["Ajouter une date sur le socle",0,"E+4 J-3 V-2","Trois personnes ont demandé votre poste."]]]};
const LIEU={nolwenn:"à la maternité",gerard:"à l'IRM",huguette:"au centre de dialyse",fernande:"venue de la gériatrie"};
/* quand une histoire est possible. Sans condition : toujours. Les dernières n'existent que si le bâtiment est ouvert */
const hiver=N=>[1,2,3,11,12].includes(N.mo),NEUF={nolwenn:"mat",gerard:"irm",huguette:"dial",didier:"heli",fernande:"statue"};
const SI={remi:hiver,puree:N=>!N.pt.sj.repas,marcel:N=>N.q>.4||N.U.med.p>N.U.med.cap*.88};
const possible=(N,k)=>NEUF[k]?!!N.PJ[NEUF[k]]?.ok:!SI[k]||SI[k](N);
/* la vie du séjour : cinq réglages, trois niveaux. [nom, [niveau, coût par semaine en milliers d'euros, note]×3] */
const SJ={
accueil:["L'accueil",[["Un ticket et un écran. L'écran est en panne",0,0],["Quelqu'un explique l'attente",2,5],["Un médecin dès l'entrée",4,9]]],
repas:["Les repas",[["La purée",0,0],["Deux plats au choix, dont un que l'on reconnaît",1,4],["Une vraie cuisine, avec une cuisinière",3,9]]],
chambre:["La chambre",[["À deux, avec un rideau troué",0,0],["Un rideau neuf et la télé gratuite",1,4],["Une prise près du lit, et le silence",2,7]]],
sortie:["La sortie",[["On apprend qu'on sort en voyant son lit partir",0,0],["Papiers prêts la veille, départ avant midi",1,4],["Quelqu'un appelle le lendemain",3,8]]],
fin:["La fin de vie",[["Derrière un paravent",0,0],["Une chambre calme, la famille dort là",1,4],["Une équipe de soins palliatifs",3,8]]]};
/* les avis : [condition, étoiles, texte] */
const b1=(N,i)=>N.PJ[i]?.ok,n1=N=>N.pt.sj,AV=[
[N=>N.q>2,1,"J'ai attendu si longtemps que ma maladie est partie."],[N=>N.q>4,1,"Brancard confortable. Couloir bruyant. Très bon voisinage."],
[N=>N.U.urg.us>62,2,"L'infirmière s'est endormie avant moi. Je lui ai mis une couverture."],[N=>!n1(N).repas,2,"La purée était froide. La glace était chaude. Tout s'équilibre."],
[N=>n1(N).repas>1,5,"J'ai fait semblant d'avoir mal pour rester jusqu'au couscous."],[N=>!n1(N).accueil,1,"Mon ticket portait le numéro 312. L'écran affichait 14. Depuis 2022."],
[N=>n1(N).accueil>1,5,"Vu par un médecin en neuf minutes. Je n'avais pas fini d'inventer mes symptômes."],[N=>!n1(N).chambre,2,"Rideau troué. J'ai donc fait connaissance."],
[N=>n1(N).chambre>1,4,"Silence total. J'ai demandé si j'étais mort. On m'a dit non."],[N=>!n1(N).sortie,2,"On m'a rendu mes affaires et le pyjama de quelqu'un d'autre."],
[N=>n1(N).sortie>1,5,"On m'a appelé le lendemain. Mes enfants, non."],[N=>n1(N).fin>1,5,"Mon mari est parti en paix. Merci. Il aurait mis quatre étoiles, il était difficile."],
[N=>N.x.P>72,5,"Entré avec un genou, sorti avec deux."],[N=>N.x.P<48,1,"Ils ont soigné l'autre jambe. Elle allait très bien."],[N=>N.x.E>62,4,"L'équipe rit beaucoup. J'espère que ce n'est pas mon dossier."],
[N=>N.x.E<42,2,"Personnel charmant, mais transparent. On voyait le mur à travers."],[N=>N.greve>0,2,"Soigné par un gréviste. Il m'a posé la perfusion et un tract."],[N=>b1(N,"mat"),5,"Entrés à deux, sortis à trois. Le troisième crie."],[N=>b1(N,"irm"),4,"Vingt minutes dans un tube qui tape. Comme chez mon voisin."],[N=>b1(N,"smr"),5,"Je remarche. Heureusement, car le taxi n'est jamais venu."],[N=>b1(N,"statue"),1,"La statue est plus accueillante que le modèle."],[N=>b1(N,"cardio"),5,"Ils m'ont débouché le cœur. Ma femme dit qu'il était temps."],[()=>1,3,"Le parking est cher. Je recommande d'y mourir le moins longtemps possible."],
[()=>1,4,"Très bien. Je reviendrai, malheureusement."],[()=>1,3,"Le chirurgien ne m'a pas parlé. Il a parlé à mon genou, avec respect."]];
const FE="Yvonne Marthe Denise Simone Fatima Rozenn Thi Germaine Aline Colette Aïssata Paulette Janine Nicole Louise Hélène Zohra Bernadette".split(" "),HO="Roger Lucien Jean Ahmed Yves Marcel René Bao André Pierre Moussa Émile Guy Michel Claude Joseph Henri Antoine".split(" "),
MO={med:["Pneumonie","Diabète capricieux","Cœur qui saute des étapes","Fièvre sans explication","Foie fatigué","Malaise à la messe","Essoufflement","Jambe gonflée"],ger:["Chute dans l'escalier","Chute dans le même escalier","Confusion, surtout le dimanche","Déshydratation","Ne mange plus","Grippe","Fatigue générale","Hanche"]},
PE=["Je vais bien. Je préfère vérifier.","On m'a pris la tension onze fois. Elle a fini par monter.","Le voisin a une plus belle perfusion.","J'attends le médecin. Lui aussi, paraît-il.","À la télé, ils guérissent en quarante minutes.","J'ai sonné. J'entends la sonnette. Tout le monde l'entend.","J'ai compté 212 carreaux au plafond, et une araignée.","On m'a dit « on ». « On a bien dormi ? » Je dors seul.","Le café est tiède, comme moi.","Je m'ennuie. C'est bon signe, à mon âge."],
BL=["Attend une place en EHPAD","Vit au cinquième, sans ascenseur","Personne à la maison pour l'aider","La famille ne répond plus","Attend un lit médicalisé, livré jeudi. Un jeudi","Sa maison est inondée"],PB=["Je suis guéri depuis douze jours. Chut.","J'ai déjà dit au revoir quatre fois.","Je connais mieux le service que l'interne.","Ma valise est prête depuis Pâques."];
const H=(N,a,b)=>{let x=Math.imul((a+11)*2654435+(b+3)*40503+((N.gs||7)%9973)*97+(N.mo||1)*7919,2246822519)>>>0;x^=x>>>13;x=Math.imul(x,3266489917)>>>0;return(x^x>>>16)>>>0};
/* les lits bloqués : prêts à partir, sans solution dehors */
const bloque=(N,u)=>Math.max(0,Math.round((N.U[u].p||0)*(.15-.035*(N.pt?.sj.sortie||0))-(N.pt?.sb?.[u]||0)));
/* le malade du lit i : tout se recalcule à partir du mois et du numéro */
function malade(N,u,i){const h=k=>H(N,i*4+(u=="med"?1:2),k),f=h(1)%2,b=i<bloque(N,u),a=u=="ger"?76+h(2)%24:b?68+h(2)%26:34+h(2)%52,P=f?FE:HO;return{i,u,f,b,pn:P[h(3)%P.length]+" "+"ABCDFGHKLMPRSTV"[h(4)%15]+".",a,m:b?BL[h(5)%BL.length]:MO[u][h(5)%MO[u].length],j:b?12+h(6)%40:1+h(6)%9,d:b?PB[h(7)%PB.length]:PE[h(7)%PE.length],
  v:[["#f0c9a8","#e8b28c","#c98d63","#8a5a3c"][h(8)%4],f?["carre","chignon","long","queue"][h(9)%4]:["court","ras","barbe"][h(9)%3],a>62?["#d2d1cc","#9b9b95"][h(10)%2]:["#1e1512","#6b3f22","#b5651d"][h(10)%3],["#cfe0ee","#4fae88","#f2a7c0","#f0b91e"][h(11)%4],"#fff",h(12)%3?"":"lunettes"],hu:b?"gai":["neutre","las","inquiet","neutre","gai"][h(13)%5]}}
const init=N=>{N.pt={n:52,sj:{accueil:0,repas:0,chambre:0,sortie:0,fin:0},cas:[],vu:[],sb:{med:0,ger:0},vi:0}};
const cible=N=>{const s=N.pt.sj;let t=44+(N.x.P-60)*.45-Math.min(14,N.q*2)-Math.max(0,(N.U.urg.us+N.U.med.us+N.U.ger.us+N.U.blo.us)/4-50)*.4;for(const k in s)t+=SJ[k][1][s[k]][2];return bn(t,5,95)};
const note=(N,n)=>{if(N.pt)N.pt.n=bn(N.pt.n+n)};
const lit=(N,u,n)=>{const q=N.U[u];if(n>0){const l=Math.min(n,Math.max(0,q.p-4));q.p-=l;N.q=Math.max(0,N.q-n*.5)}else q.p=Math.max(4,q.p-n)};
/* une fois par mois : la note suit la vie du séjour, et l'hôpital en ressent les effets */
function mois(N,nt,nb){if(!N.pt)init(N);const p=N.pt;p.n0=p.n;p.n=bn(p.n+(cible(N)-p.n)*.35);p.vi=0;p.sb={med:0,ger:0};p.no={};
  const a=bn((p.n-52)*.07,-2.5,2.5);N.x.P=bn(N.x.P+a);nt(N,"P","avis",a);N.k+=Math.round((p.n-52)*.18);if(p.n<34){N.x.J=bn(N.x.J-2);nt(N,"J","avis",-2)}
  const s=p.sj;if(s.fin){N.x.E=bn(N.x.E+s.fin*.5);nt(N,"E","avis",s.fin*.5)}
  const L=Object.keys(CP).filter(k=>!p.vu.includes(k)&&possible(N,k)).sort((x,y)=>(NEUF[y]?1:0)-(NEUF[x]?1:0)||H(N,x.charCodeAt(0)*7+x.charCodeAt(1),1)-H(N,y.charCodeAt(0)*7+y.charCodeAt(1),1));if(L.length<nb){p.vu=[];}
  p.cas=L.slice(0,nb);p.vu.push(...p.cas)}
/* ce qui se passe quand personne ne s'en occupe */
const ferme=N=>{const L=(N.pt?.cas||[]).map(k=>[k,CP[k][6].length-1]);if(N.pt)N.pt.cas=[];return L};
const monte=(N,k)=>{const s=N.pt.sj,i=s[k],L=SJ[k][1];if(i>1||N.jet<1)return 0;N.jet--;(N.per??={}).k=(N.per.k||0)-(L[i+1][1]-L[i][1]);s[k]++;note(N,L[i+1][2]*.3-L[i][2]*.3);return 1};
const baisse=(N,k)=>{const s=N.pt.sj,i=s[k],L=SJ[k][1];if(!i)return 0;(N.per??={}).k=(N.per.k||0)+(L[i][1]-L[i-1][1]);s[k]--;note(N,-4);return 1};
const place=(N,u)=>{const n=Math.min(4,bloque(N,u));if(n<1||N.jet<1)return 0;N.jet--;N.pt.sb[u]+=n;lit(N,u,n);N.k+=2;note(N,1.5);return n};
const visite=(N,c)=>{if(N.pt.vi>2||N.pt.no[c])return 0;N.pt.vi++;N.pt.no[c]=1;note(N,1);return 1};
const avis=N=>{const L=AV.filter(a=>{try{return a[0](N)}catch{return 0}}),v=L.slice(0,-3),g=L.slice(-3),h=H(N,5,5),o=[];for(const T of[v,v,g])if(T.length)o.push(T.splice(h%T.length,1)[0]);return o.map(a=>[a[1],a[2]])};
return{possible,NEUF,LIEU,CP,SJ,init,mois,ferme,monte,baisse,place,visite,avis,malade,bloque,note,lit,cible}})();
