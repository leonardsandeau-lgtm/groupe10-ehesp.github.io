/* Huit agents, leur histoire en plusieurs épisodes, et le règlement de l'hôpital. Textes et règles, sans dessin.
   Un choix : [réponse, actions, effets, ce qui arrive ensuite, épisode suivant, mois d'attente, ce qu'on en dira au bilan].
   Effets : comme les événements, plus z.… pour ce qui dure et m.… pour ce qui revient chaque mois. */
const A1G=(()=>{
const AG={ // [nom, métier, service, quand ça va, quand c'est dur]
gwen:["Gwenola Bizien","aide-soignante de nuit","ger","La 12 respire mal. La 14 fait semblant.","J'ai compté mes jours. Puis mes doigts."],
dylan:["Dylan Perrot","aide-soignant débutant","ger","J'ai une idée. N'ayez pas peur.","Le bac était étiqueté « divers »."],
fabrice:["Fabrice Lamouche","infirmier des urgences","urg","Aujourd'hui, personne n'est tombé sur rien.","S'il parle, c'est qu'il peut attendre."],
gaspard:["Gaspard Lenormand","interne","urg","J'ai dormi. Je ne me souviens plus où.","Bonjour, monsieur le distributeur."],
hortense:["Hortense Vauquelin","anesthésiste","blo","Comptez jusqu'à dix. Personne n'y arrive.","Je bâille. C'est mauvais pour les affaires."],
moussa:["Moussa Diarra","infirmier de médecine","med","Oui, bien sûr. Vous vouliez quoi ?","J'ai dit oui à trois plannings."],
yvette:["Yvette Corlay","standardiste","med","Ne quittez pas. Personne ne quitte.","J'ai mis la préfète en attente. Elle tient bon."],
edmond:["Edmond Kervella","agent de la chambre mortuaire","med","Aucune réclamation aujourd'hui.","Je fais des heures. Eux non."]};
const EP={
gwen1:{t:"Gwenola ne se trompe jamais. Quand elle ouvre la fenêtre d'une chambre, on prévient la famille dans la journée. Hier, elle a ouvert celle de Victor Salins.",c:[
 ["Suivre ses avis pour prévenir les familles",1,"P+4 D+2","Les familles arrivent à temps. Personne n'ose écrire dans le dossier comment on savait.","gwen3",2],
 ["Lui demander d'arrêter avec les fenêtres",0,"E-1 V+2","Elle a refermé. Victor Salins a quand même fait son testament.","gwen2",2],
 ["Fermer toutes les fenêtres à clé",0,"K-4 J+1 E-2","On étouffe. La mort, elle, passe par la porte.","gwen2",2]]},
gwen2:{t:"Plus que 214 nuits avant la retraite. Gwenola les tricote. L'écharpe fait le tour du service, et elle retient déjà un résident.",c:[
 ["La nommer tutrice des nuits",1,"E+4 us-3","Elle forme trois jeunes. Première leçon : se taire. Deuxième leçon : s'asseoir.","gwen4",3],
 ["Lui demander de rester un an de plus",0,"K-5 E-3 o+1","Elle accepte. Elle défait un mètre d'écharpe devant vous, sans vous quitter des yeux.","gwen5",3],
 ["Confisquer l'écharpe",0,"J+2 E-4 D-1","L'écharpe est au coffre. Le résident est à la gare.","gwen5",3]]},
gwen3:{t:"Une famille veut offrir une voiture à Gwenola. Elle a tenu la main du père toute la nuit. Elle n'a pas le permis.",c:[
 ["Refuser la voiture, afficher la lettre",0,"J+2 E+3 D+1","La lettre est dans le couloir. Trois agents l'ont prise en photo. Un quatrième a corrigé les fautes.","gwen4",3],
 ["Proposer plutôt un don au service",1,"K+9 P+1 E+2","Le service a un fauteuil neuf. Gwenola y dort de 4 h 10 à 4 h 25.","gwen4",3]]},
gwen4:{t:"Dernière nuit de Gwenola. Elle fait le tour des chambres et ouvre toutes les fenêtres, une par une. Plus personne ne dort.",c:[
 ["Faire le tour avec elle",1,"E+5 P+2 us-3","Au matin, tout le monde est vivant. « C'était pour aérer », dit-elle.",null,0,"À la retraite. Elle envoie une carte par mois, avec un prénom et une date. On vérifie."],
 ["Organiser un pot surprise",0,"K-2 E+4","Elle avait prévu la surprise. Elle avait aussi prévu le nombre de parts.",null,0,"À la retraite. Elle avait prévu la date."]]},
gwen5:{t:"Gwenola s'est endormie debout contre un chariot. Le chariot a roulé. On l'a retrouvée en radiologie, toujours debout. On lui a fait un cliché.",c:[
 ["La renvoyer chez elle, payée",0,"K-4 E+3 D+2","Elle a dormi dix-neuf heures. Son chat avait prévenu les pompiers.",null,0,"En repos, enfin. Son cliché est affiché en radiologie."],
 ["Acheter des freins pour les chariots",0,"K-3 E-4 o-1","Elle a démissionné. Les freins sont excellents.",null,0,"Partie. Les freins, eux, sont restés."]]},
dylan1:{t:"Premier jour de Dylan. Il a lavé les dentiers du service. Tous. Ensemble. Dans le même bac.",c:[
 ["Organiser une séance d'essayage",1,"P+1 E+3","Quatre heures d'essayage. Deux résidents ont préféré garder celui du voisin.","dylan2",2],
 ["Racheter dix-huit dentiers",0,"K-11 P+1","Dix-huit dentiers neufs. Les anciens sont dans un tiroir. Ils sourient.","dylan2",2],
 ["Lui retirer la clé de la salle de bains",0,"E-2","Il a trouvé celle de la réserve. Il range par couleur.","dylan3",2]]},
dylan2:{t:"Dylan filme les résidents pour remonter le moral du pays. Rose, 99 ans, a deux millions d'abonnés. Elle demande un agent.",c:[
 ["Encadrer le compte, avec accord écrit",1,"J+2 D+2 K+8","Une marque de soupe paie un minibus. Rose exige une loge.","dylan4",3],
 ["Tout supprimer",0,"J+2 E-3 D-2","Le compte est fermé. Rose a commencé une grève de la purée.","dylan4",3],
 ["Laisser faire",0,"E+2 J-4","Un résident a été reconnu par sa femme. Il était censé être mort en 2009.","dylan3",2]]},
dylan3:{t:"Dylan a trouvé qu'un résident dormait trop bien. Il lui a mis une étiquette. Edmond est monté le chercher. Le résident s'est réveillé dans l'ascenseur.",c:[
 ["Refaire toute la procédure",1,"J+3 P+3","Désormais, on vérifie deux fois. Le résident a gardé l'étiquette, pour ses petits-enfants.","dylan4",3],
 ["Offrir des chocolats au résident",0,"K-1 J-4 P-1","Il a demandé le remboursement du trajet.","dylan4",3]]},
dylan4:{t:"Dylan veut devenir infirmier. Dans sa lettre, il cite « gestion de crise » en première compétence. Il précise : « les miennes ».",c:[
 ["Payer ses études",0,"K-12 E+4 D+2","Il a eu 17 en hygiène. Le jury connaissait l'histoire du bac.",null,0,"À l'école d'infirmiers. Premier en hygiène, pour des raisons historiques."],
 ["Le garder encore un an",0,"E-1 P+1","Il a compris. Pour se consoler, il a lavé les lunettes. Toutes ensemble.",null,0,"Toujours en gériatrie. Les lunettes sont dans un bac."]]},
fabrice1:{t:"Fabrice tient un tableau des objets retirés aux malades. La colonne « tombé dessus par hasard » est pleine depuis mardi.",c:[
 ["Effacer le tableau",0,"J+2 E-3","Il le connaissait par cœur.","fabrice2",2],
 ["Demander une version anonyme",0,"E+2","La version anonyme fait douze pages, avec un index et des croquis.","fabrice3",2],
 ["L'exposer aux portes ouvertes",0,"D+2 J-4 E+3","Record de visiteurs. Un homme a reconnu son ampoule.","fabrice3",2]]},
fabrice2:{t:"Fabrice a créé trois files : « mort dans l'heure », « mort dans la journée », « mal au doigt ». La pancarte est très lisible.",c:[
 ["Garder les files, changer la pancarte",1,"P+4 z.urg-2 J+1","L'attente baisse d'une heure. Seuls les doigts se plaignent.","fabrice4",3],
 ["Tout retirer",0,"P-1 E-3","La pancarte est partie. L'ordre aussi.","fabrice5",3]]},
fabrice3:{t:"Quatre ans sans vacances. Fabrice dit que la mer ressemble aux urgences : c'est plein, et ça rejette des gens.",c:[
 ["Le mettre en congé d'office",0,"E+3 us-4 K-3","Il a tenu trois jours. Il a réanimé un serveur, puis l'addition.","fabrice4",3],
 ["Ne pas insister",0,"us+3 E-2","Il a souri. L'équipe a appelé un médecin.","fabrice5",3]]},
fabrice4:{t:"Une malade a écrit à Fabrice pour le remercier. Il vous tend la lettre comme un résultat d'analyse : « C'est grave ? »",c:[
 ["Lui dire que c'est bénin",0,"E+4 D+1","Il l'a rangée dans son casier, derrière une grille et deux cadenas.",null,0,"Toujours aux urgences. Il a reçu une lettre. Il nie."],
 ["La publier dans le journal interne",0,"D+3 E+1","Il ne vous parle plus. Il a gardé onze exemplaires.",null,0,"Toujours aux urgences, vexé, avec onze exemplaires."]]},
fabrice5:{t:"La lettre de démission de Fabrice tient en une ligne : « Heure du départ : 7 h 02. » Il l'a remplie comme un certificat de décès.",c:[
 ["Lui proposer un poste de formateur",1,"E+3 P+2 O+2","Son premier cours s'intitule « Respirer, une option ». Il est complet.",null,0,"Formateur. Ses élèves ont peur, et retiennent tout."],
 ["Signer",0,"o-1 E-3","Il a laissé son tableau. La dernière ligne, c'est vous. Tombé dessus par hasard.",null,0,"Parti à 7 h 02. Vous êtes sur son tableau."]]},
gaspard1:{t:"Trentième heure de garde pour Gaspard, interne. Il vient d'ausculter le distributeur de boissons. Il l'a trouvé froid.",c:[
 ["L'envoyer dormir et le remplacer",0,"K-5 J+2 P+2","Il a dormi quatorze heures. Le distributeur va mieux aussi.","gaspard2",2],
 ["Lui offrir un café",0,"J-3 E-1","Il a prescrit le café. Matin, midi et soir, pendant les repas.","gaspard3",2]]},
gaspard2:{t:"Reposé, Gaspard a relu ses ordonnances du mois. Il en a corrigé neuf. Huit malades vont très bien.",c:[
 ["Déclarer les neuf erreurs",1,"J+4 P+2","La neuvième malade allait bien aussi. Elle était partie danser. Personne n'avait demandé.","gaspard4",3],
 ["Ne rien dire",0,"J-5","Il dort de nouveau très mal. Le distributeur l'a remarqué.","gaspard3",2]]},
gaspard3:{t:"Gaspard s'est endormi en pleine consultation. Le malade lui a posé sa veste sur les épaules, puis il a pris les deux appels suivants.",c:[
 ["Limiter les gardes à 24 heures",0,"z.k-1 J+4 us-3","Le malade a laissé un avis : « Service calme. Je reviendrai. » Il est revenu.","gaspard4",3],
 ["Installer un lit de camp",0,"K-2 J-2 E+1","Le lit est occupé depuis ce matin. Par un cadre.","gaspard4",3]]},
gaspard4:{t:"Fin de stage. Gaspard doit choisir où exercer. Il a fait deux colonnes. Dans les défauts d'ici, il a écrit « tout », puis il l'a barré.",c:[
 ["Lui proposer un poste, avec moins de nuits",1,"R+3 P+2 o+1","Il reste. Il a demandé le bureau à côté du distributeur.",null,0,"Médecin aux urgences. Il dort parfois chez lui."],
 ["Lui souhaiter bonne chance",0,"R-2","Il est dermatologue sur la Côte. Il envoie des photos de grains de beauté.",null,0,"Dermatologue au soleil. Rien d'urgent, jamais."]]},
hortense1:{t:"Le docteur Vauquelin endort ses malades en leur lisant le règlement intérieur. Elle utilise deux fois moins de produit.",c:[
 ["Publier sa méthode",1,"P+3 K+6 R+2","Un congrès l'a invitée. Personne n'a entendu la fin.","hortense2",3],
 ["Lui rappeler le protocole",0,"J+2 R-3","Elle vous l'a lu à voix haute. Vous vous êtes réveillé à 17 heures.","hortense3",2]]},
hortense2:{t:"La clinique lui offre le double. Elle a demandé un temps de réflexion. Au bloc. Au milieu d'une opération.",c:[
 ["Lui laisser un vendredi sur deux",0,"z.blo-2 R+5 E+1","Elle reste. Le vendredi, elle élève des abeilles. Elles dorment.","hortense4",3],
 ["Payer autant que la clinique",0,"z.k-2 R+3 D-3","Elle reste. Le montant est affiché au vestiaire avant midi.","hortense4",3],
 ["La laisser partir",0,"z.blo-7 R-3 o-1","Elle est partie. Le malade en cours a demandé qui le réveillait.",null,0,"À la clinique. Tout le monde y dort très bien."]]},
hortense3:{t:"Un malade s'est réveillé pendant son opération. Il a donné son avis au chirurgien. Le chirurgien l'a suivi.",c:[
 ["Tout déclarer, et changer la machine",1,"K-9 J+3 P+2","Le malade a reçu des excuses et une proposition d'embauche.","hortense4",3],
 ["Lui parler d'un rêve",0,"J-5 P-2","Il chante la chanson qui passait à la radio. Son avocat fait les chœurs.","hortense4",3]]},
hortense4:{t:"Le docteur Vauquelin veut ouvrir une salle de sieste pour le personnel. Elle propose de l'animer. Avec le règlement intérieur.",c:[
 ["Ouvrir la salle",0,"K-8 E+5 us-4","Douze minutes de sieste par jour. Un cadre y est depuis mercredi. On le tourne.",null,0,"Au bloc, et à la sieste de 13 heures. C'est complet."],
 ["Refuser",0,"R-3 E-2","Elle comprend. Elle assistera désormais à toutes vos réunions.",null,0,"Au bloc, et dans toutes vos réunions."]]},
moussa1:{t:"Moussa dit oui à tout. Cette semaine, il a accepté onze remplacements, la trésorerie de l'amicale et un chien.",c:[
 ["Lui apprendre à dire non",1,"E+2 us-2","Il s'entraîne. Il vous a dit non, puis s'est excusé pendant vingt minutes.","moussa2",2],
 ["Lui confier un douzième remplacement",0,"us+2 E-2","Il a dit oui. Il a aussi dit oui à son voisin, sans savoir pourquoi.","moussa3",2]]},
moussa2:{t:"Moussa a dit non à un chirurgien. Le couloir a applaudi. Le chirurgien réclame une sanction, et un verre d'eau.",c:[
 ["Soutenir Moussa",0,"E+5 D+3 R-4","Le chirurgien a eu l'eau.","moussa4",3],
 ["Couper la poire en deux",0,"R+1 E-3","Moussa garde la moitié de son non. Le chirurgien a la carafe.","moussa4",3]]},
moussa3:{t:"Le chien vit maintenant au troisième étage. Il fait les visites avec Moussa. C'est le seul à les finir à l'heure.",c:[
 ["Créer un poste de chien visiteur",0,"K-3 P+3 E+3","Badge, contrat, visite d'embauche. Il a mordu le médecin du travail. Apte.","moussa4",3],
 ["Appliquer le règlement",0,"J+2 E-5","Le chien est parti. Trois malades ont signé leur sortie pour le suivre.","moussa4",3]]},
moussa4:{t:"Les agents veulent que Moussa les représente. Il a dit oui avant la fin de la question.",c:[
 ["L'encourager",0,"D+4 E+2","Première réunion : il vous a remercié d'exister. Nadia Ferhat lui a repris le micro.",null,0,"Représentant du personnel. Il s'excuse avant chaque revendication."],
 ["Lui proposer un poste de cadre",1,"O+4 E+2 us-2","Il fait les plannings en demandant à chacun. Cela prend trois semaines. Personne ne se plaint.",null,0,"Cadre. Ses plannings commencent par « si ça ne vous dérange pas »."]]},
yvette1:{t:"Yvette tient le standard depuis 1987. Elle reconnaît les familles à leur respiration. Un vendeur vous propose un répondeur.",c:[
 ["Garder Yvette",0,"D+2 z.k-1 P+1","Le vendeur a rappelé pour insister. Elle l'a mis en attente. Il y est encore.","yvette2",2],
 ["Installer le répondeur",0,"K-6 z.k+2 D-3","« Si vous êtes décédé, tapez 4. » Le vendeur parle d'une erreur de traduction.","yvette3",2]]},
yvette2:{t:"Yvette sait tout. Qui divorce, qui postule ailleurs, et que vous avez annulé trois fois le dentiste.",c:[
 ["Lui demander qui veut partir",0,"D-1 us-2 E+2","Elle vous a donné quatre noms, dont le vôtre.","yvette4",3],
 ["Ne surtout rien demander",0,"J+2","Elle vous l'a dit quand même. Et pour le dentiste, c'est mardi, 9 heures.","yvette4",3]]},
yvette3:{t:"Le répondeur a appelé les familles de 2019 pour confirmer les rendez-vous de leurs proches. Certains rendez-vous dataient d'avant l'enterrement.",c:[
 ["Rappeler Yvette, et s'excuser",0,"K-4 D+4 P+2","Elle revient lundi. Elle avait gardé les clés, et votre numéro personnel.","yvette4",3],
 ["Mettre à jour le logiciel",0,"K-8 D-4","Nouvelle version : « Si vous êtes toujours décédé, tapez 4. »","yvette4",3]]},
yvette4:{t:"Un homme appelait chaque soir pour parler à sa femme. Elle est morte en mars. Yvette continue de décrocher à 20 heures. Elle lui raconte la météo du service.",c:[
 ["Bloquer sa ligne à 20 heures, chaque soir",0,"E+4 D+3","Personne ne la dérange. Le ciel est toujours dégagé au troisième.",null,0,"Au standard. Indisponible à 20 heures."],
 ["Lui offrir un vrai fauteuil",0,"K-1 E+4","Le premier depuis 1987. L'ancien est devant votre bureau. Il grince quand vous mentez.",null,0,"Au standard, bien assise."]]},
edmond1:{t:"Edmond tient la chambre mortuaire. Aucune plainte, aucune attente, aucun usager mécontent. Il aimerait que quelqu'un le remarque.",c:[
 ["Le citer en exemple en réunion",0,"E+2 D+1","« Un service calme, des usagers fidèles. » Il a encadré le compte rendu.","edmond2",2],
 ["Descendre le voir",1,"E+2 D+2","Café, radio, plante verte. C'est la meilleure salle de pause de l'hôpital.","edmond2",2],
 ["Lui retirer un collègue",0,"K+8 E-3","Il fait tout, tout seul. En bas, personne ne se plaint.","edmond3",2]]},
edmond2:{t:"Des agents descendent déjeuner chez Edmond. Il fait frais, et on n'y est jamais dérangé. Il a mis une nappe.",c:[
 ["Ouvrir une salle de pause à côté",0,"K-7 E+5 J+1","Elle s'appelle « Chez Edmond ». Il a fallu expliquer le panneau aux familles.","edmond4",3],
 ["Interdire les repas",0,"J+3 E-4","Ils mangent debout dans l'escalier. Edmond déjeune seul, si l'on peut dire.","edmond4",3]]},
edmond3:{t:"Edmond s'est trompé de tiroir, pour la première fois. Deux familles ont pleuré la mauvaise personne, très sincèrement.",c:[
 ["Rendre le poste et recevoir les familles",1,"K-6 P+2 J+2","Les deux familles se sont revues. Elles passent Noël ensemble.","edmond4",3],
 ["Envoyer une lettre d'excuses",0,"J-4 D-2 P-2","La lettre est partie à une troisième famille. Qui a eu très peur.","edmond4",3]]},
edmond4:{t:"Edmond part à la retraite. En trente ans, pas un mot plus haut que l'autre avec ses usagers. Il demande une faveur : un pot, avec des vivants.",c:[
 ["Venir, et faire un discours",1,"E+5 D+2","Vous avez dit « paix à son âme ». Il a ri pour la première fois depuis 1996.",null,0,"À la retraite. Il a promis de ne pas revenir trop vite."],
 ["Envoyer des fleurs",0,"K-1 E-3","Le fleuriste a livré une couronne. Edmond l'a trouvée bien faite.",null,0,"À la retraite, avec une couronne."]]}};
const qui=id=>id.replace(/\d$/,"");
/* l'épisode du mois : d'abord une suite attendue, sinon un nouvel agent */
function mois(N){N.agf??=[];N.agv??=[];if(N.mo<2||N.mo>12)return null;const d=N.agf.find(f=>f.m<=N.mo);if(d){N.agf.splice(N.agf.indexOf(d),1);return d.id}
  const L=Object.keys(AG).filter(k=>!N.agv.includes(k));if(!L.length||N.agf.length>1)return null;const k=L[(N.cri[0].g*7+N.mo*13+N.agv.length*5)%L.length];N.agv.push(k);return k+"1"}
function choix(N,id,i){const c=EP[id].c[i];if(c[4])(N.agf??=[]).push({id:c[4],m:N.mo+c[5]});else(N.age??={})[qui(id)]=c[6];return c}
/* ---------- le règlement : une règle signée par trimestre, qui reste jusqu'à la fin */
const RG={
rappel:{t:"Les rappels sur repos",s:"Le téléphone sonne le dimanche. C'est l'hôpital. Le chien aboie avant même que ça sonne.",c:[
 ["Interdire les rappels","Les agents dorment. Certains dimanches, il manque quelqu'un","D+3 m.D+1 m.E+2 m.P-2"],
 ["Les payer double","3 000 € par semaine. On décroche plus vite","z.k-3 m.D+1 m.P+1"],
 ["Continuer comme avant","Rien à payer. Les agents changent de numéro","m.E-2 m.D-1"]]},
visite:{t:"Les heures de visite",s:"Une famille de quatorze personnes tient dans une chambre de neuf mètres carrés. Elle a apporté un réchaud.",c:[
 ["Ouvert jour et nuit","Les malades vont mieux. Les équipes enjambent les cousins","D+2 m.P+3 m.E-2"],
 ["De 14 à 18 heures","Les équipes respirent. Les familles font la queue","m.E+2 m.D-1"],
 ["Une personne à la fois","Un minuteur est posé sur la table de nuit","J+2 m.E+2 m.P-2"]]},
erreur:{t:"Les erreurs",s:"Officiellement, l'hôpital a fait deux erreurs l'an dernier. Officiellement.",c:[
 ["Qui déclare une erreur n'est pas puni","212 déclarations le premier mois. Puis on corrige","P-2 J+3 m.P+3"],
 ["Une erreur, un blâme","Zéro erreur déclarée. Le silence est total, surtout en salle de réveil","J+3 m.P-3 m.E-1"]]},
parking:{t:"Le parking",s:"340 agents, 190 places, et un hérisson protégé qui en occupe deux.",c:[
 ["Le rendre payant","3 000 € par semaine. Les pneus du directeur vieillissent mal","z.k+3 D-3 m.D-1"],
 ["Gratuit, premier arrivé","Les gens arrivent à 5 heures. Certains dorment là","m.E-1 E+1"],
 ["Tirer les places au sort","Une cérémonie chaque lundi. Le hérisson a encore gagné","m.E+1 J-2"]]},
mail:{t:"Les messages du soir",s:"À 23 h 40, un cadre a répondu « bien reçu » à 412 personnes. 90 lui ont répondu.",c:[
 ["Couper la messagerie à 19 heures","Le calme. Une fuite d'eau signalée à 19 h 02 est lue le lendemain","m.E+3 V-4 J-1"],
 ["Exiger une réponse sous deux heures","Tout va plus vite, sauf le sommeil","z.k+2 m.E-3"]]},
pot:{t:"Les pots de départ",s:"Trois départs cette semaine. Le mousseux a coûté plus cher que les pansements.",c:[
 ["Un vrai pot à chaque départ","2 000 € par semaine. On part plus volontiers, mais fâché avec personne","z.k-2 m.E+2 m.D+1"],
 ["Du jus de pomme, debout","Quinze minutes. Le discours en dure quatorze","J+1 m.E-1"],
 ["Un seul pot par an, pour tout le monde","On fête aussi les morts, pour simplifier","z.k+1 m.D-1"]]},
tenue:{t:"Les tenues",s:"Un malade a confié son testament à l'électricien. La blouse était blanche, il a demandé trois signatures.",c:[
 ["Une couleur par métier","14 000 €. On sait enfin à qui l'on parle","K-14 m.P+2 J+2"],
 ["Le même blanc pour tous","Égalité totale. L'électricien a opéré un orteil","m.D+1 m.P-2"]]},
silence:{t:"Le silence la nuit",s:"À 3 heures du matin, on a mesuré 92 décibels en gériatrie. Autant qu'une tondeuse. Il y avait aussi une tondeuse.",c:[
 ["Chaussons obligatoires","4 000 €. On n'entend plus venir personne. Cardiologie se plaint","K-4 m.P+2"],
 ["Supprimer les alarmes en trop","Il en reste quatre utiles sur soixante. On espère les bonnes","m.E+2 J-2"],
 ["Distribuer des bouchons d'oreilles","Aux malades. Puis aux équipes. Puis plus personne ne répond","K-1 m.E+1 m.P-2"]]}};
const regle=N=>{const L=Object.keys(RG).filter(k=>!(N.reg||[]).some(r=>r[0]==k));return L.length?L[(N.cri[0].g*3+N.mo*17)%L.length]:null};
/* une seule grande scène par mois. L : ce qui est déjà prévu ; un dossier ou un vote prend la place, le rendez-vous du trimestre non. Une règle attend son tour, un épisode aussi */
function scene(N,L){const pris=L.some(z=>!["etape","ratio"].includes(z[0]));if([2,5,8,11].includes(N.mo))N.rdu=1;if(pris)return null;if(N.mo>11)N.rdu=0;const r=N.rdu&&regle(N);if(r){N.rdu=0;return["reg",r]}const a=mois(N);return a?["ag",a]:null}
return{AG,EP,qui,choix,RG,scene}})();
