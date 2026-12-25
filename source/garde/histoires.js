// Bourbiers de la garde. Une histoire = des scènes reliées par les choix.
// Scène : {l lieu, w qui appelle, t titre, x situation, ici ce qu'on voit en venant, u:1 si on ne peut pas attendre, s:{fait:[phrase, effets]}, d:1 si le directeur doit savoir,
//   c:[[texte, minutes, valeur 0-3, effets, ce qui se passe, scène suivante, délai, {ici:1 sur place, tel:1 à distance, luc:1 lucide, va:1 se déplacer, f:fait}]]}
// Fin : {f titre, x nuit, j lendemain, e effets, v valeur 0-3}
const HIST={
lits:{t:"Le seizième brancard",l:"urg",n:{
 a:{w:"interne des urgences",x:"Quatorze patients attendent un lit. Elle vient de sortir le seizième brancard de la réserve et vous demande où elle peut ouvrir des places.",ici:"Vous comptez avec elle. Cinq dossiers sont prêts, et personne n'a encore appelé les étages.",s:{detenu:["Deux policiers occupent déjà le sas.","E-1"],eau:["Une aile est fermée à cause de l'eau : quatre lits de moins.","P-1"]},c:[
  ["Demander au cadre le compte exact des lits, service par service, et rappeler dans vingt minutes",20,2,"P1 E1","Trois lits sont libres en chirurgie. Le service les gardait pour demain.","b",30],
  ["Faire le tour des étages avec le cadre, chambre par chambre",45,3,"P2 E1","Vous trouvez cinq lits, dont deux que l'ordinateur croyait occupés.","c",50,{ici:1}],
  ["Demander à chaque service de prendre un patient, sans discussion",5,1,"P1 E-2","Deux services obéissent. Trois ne répondent plus au téléphone.","b",40,{tel:1}],
  ["Lui dire de tenir jusqu'à la réunion des lits de huit heures",3,0,"E-2","« Bien », dit-elle. Elle raccroche très vite.","d",60]]},
 b:{l:"srv",w:"chirurgien d'astreinte",t:"Trois lits, un propriétaire",x:"Il opère quatre personnes demain matin. « Si vous prenez ces lits, c'est vous qui annulez les opérations. »",ici:"Le tableau du service est affiché. Une des quatre opérations est déjà reportée.",c:[
  ["Prendre deux lits cette nuit et lui écrire qu'ils seront rendus avant onze heures",15,3,"P1 E1","Il soupire, puis il choisit lui-même les deux chambres.","c",50],
  ["Prendre les trois lits et prévenir vous-même les patients reportés",10,2,"P2 E-1 I-1","Il vous laisse les numéros de téléphone. Sans un mot de plus.","c",50],
  ["Lui laisser ses lits, les opérations sont prévues depuis un mois",3,0,"P-1 E-1","Il vous remercie. Aux urgences, on s'organise sans vous.","d",50]]},
 c:{w:"médecin des urgences",t:"Trois ambulances en route",x:"Le couloir respire. Le SAMU annonce trois patients graves et veut savoir si vous pouvez les prendre.",u:1,s:{eau:["L'eau coupée empêche d'ouvrir le bloc avant l'aube.","P-1"],papier:["Le tableau des lits est sur une feuille quadrillée.",""]},c:[
  ["Dire au SAMU qu'il y a deux places, et refaire le point avec lui toutes les heures",8,3,"P2 D1","Le troisième patient part vers l'hôpital voisin, où un lit l'attend.","z1",70,{f:"samu"}],
  ["Accepter les trois, vous trouverez bien une solution",3,1,"P-1 E-1","Le troisième patient est installé dans la salle des plâtres.","e",45],
  ["Demander au SAMU de ne plus rien envoyer jusqu'au matin",5,1,"P-1 I-1","Le régulateur vous demande votre nom, et comment il s'écrit.","g",50]]},
 d:{w:"infirmière d'accueil",t:"Une chute dans le couloir",x:"Une patiente de quatre-vingt-un ans est tombée de son brancard. Elle attendait un lit depuis neuf heures. Sa fille est en route.",ici:"Elle vous serre la main. Le frein du brancard est cassé, et ce n'est pas le seul.",u:1,d:1,c:[
  ["La faire examiner tout de suite, appeler sa fille et ouvrir une déclaration",10,3,"P1 D2","La hanche est cassée. Sa fille l'apprend par vous, avant d'entrer.","c",45],
  ["Recevoir la fille à l'entrée et lui montrer ce qui s'est passé",25,3,"I2 E1","Elle regarde le brancard, puis vous. Elle demande qui va réparer les autres.","c",40,{ici:1}],
  ["La faire examiner et attendre les résultats avant de prévenir sa fille",5,1,"P1 I-1","La fille l'apprend dans la salle d'attente, par un inconnu.","h",40],
  ["Demander à l'équipe de noter la chute et de garder un œil sur elle",3,0,"P-2 D-1","Elle ne se plaint plus. C'est ce qui inquiète l'infirmière.","h",50]]},
 e:{w:"médecin des urgences",t:"« On ferme »",x:"Il a compté : vingt-deux patients pour trois soignants. Il refuse d'en recevoir un de plus et tient la porte.",ici:"Il a les yeux rouges. L'équipe s'est rangée derrière lui.",u:1,d:1,s:{cadre:["Le cadre de nuit, que vous avez déjà épuisé, a pris son parti.","E-1"]},c:[
  ["Venir ouvrir avec lui une seconde zone et rappeler deux soignants",30,3,"P2 E2 B-1","Vous poussez des lits. Au troisième, il vous tutoie.","z2",80,{ici:1}],
  ["Prévenir le SAMU, rappeler deux soignants et lui donner une heure d'arrivée",15,2,"P1 E1 B-1","Il rouvre la porte à moitié, le temps de voir venir.","z2",80],
  ["Lui rappeler que les urgences n'ont pas le droit de fermer",3,0,"E-3","« Venez le dire ici. » Il a déjà raccroché.","z4",60]]},
 g:{w:"agent d'accueil",t:"L'ambulance est là quand même",x:"Une équipe du SAMU attend dans la cour avec un homme en détresse. L'agent n'ose pas ouvrir : on lui a dit que c'était fermé.",u:1,d:1,c:[
  ["Faire ouvrir immédiatement et lever la consigne auprès du SAMU",3,3,"P2 D1","La porte s'ouvre. Personne ne parle de la consigne.","z2",70],
  ["Demander un avis médical dans la cour avant d'ouvrir",10,1,"P-2","Le médecin sort en courant. Il était inutile de demander.","z3",60],
  ["Maintenir la consigne et les orienter vers l'hôpital voisin",4,0,"P-3 I-1","Le camion repart. Le gyrophare éclaire la cour encore longtemps.","z4",60]]},
 h:{l:"dir",w:"agent du standard",t:"La fille est dans votre bureau",x:"Elle a trouvé l'étage de la direction. Elle filme, elle pleure, et elle demande qui a décidé de laisser sa mère dans un couloir.",ici:"La caméra se baisse un peu quand vous entrez.",d:1,c:[
  ["Venir la recevoir avec le médecin, donner les heures et reconnaître le retard",30,3,"I2 D1","Elle éteint son téléphone à la première heure exacte que vous citez.","z2",70,{ici:1}],
  ["Lui parler au téléphone et lui proposer un rendez-vous le matin même",10,2,"I1","Elle accepte. Elle dort dans le hall en attendant.","z2",70],
  ["La faire raccompagner par la sécurité",4,0,"I-3 D-1","La vidéo se termine sur la main de l'agent.","z4",50]]},
 z1:{f:"Une place pour chacun",x:"À cinq heures, le couloir est vide. Quelqu'un a plié le seizième brancard.",j:"Votre point horaire avec le SAMU devient la règle du service.",e:"E1 I1",v:3},
 z2:{f:"Rattrapé de justesse",x:"Le dernier patient trouve un lit à six heures.",j:"L'interne vous a mis en copie du compte rendu. Il est exact.",e:"E1",v:2},
 z3:{f:"Dix minutes dans la cour",x:"L'homme est en réanimation. Ses dix minutes sont dans tous les rapports.",j:"Le SAMU et l'hôpital analysent l'épisode ensemble.",e:"D-2",v:1},
 z4:{f:"La porte fermée",x:"Les urgences tournent à trois soignants et beaucoup de silence.",j:"La vidéo, le registre du SAMU et la lettre des médecins arrivent le même matin.",e:"I-2 E-2 D-1",v:0}}},

corps:{t:"Un certificat à signer",l:"srv",n:{
 a:{w:"infirmier de chirurgie",x:"Un patient est mort à vingt et une heures. Le médecin hésite à signer le certificat : l'homme était tombé de son lit la veille. Sa famille veut le ramener chez lui cette nuit.",ici:"La chute est notée au dossier en une ligne, au crayon.",c:[
  ["Demander au médecin ce qui le fait hésiter, et ne rien déplacer avant sa réponse",10,3,"D2","Il dit le mot qu'il gardait pour lui : la chute a peut-être tout déclenché.","b",35],
  ["Aller lire le dossier avec le médecin et voir la famille",35,3,"D2 E1","Il vous montre la radio. La famille, elle, ne sait rien de la chute.","b",30,{ici:1,f:"famille"}],
  ["Rappeler au médecin que la famille attend et que la nuit avance",3,1,"E-1 D-1","Il signe. Il a coché la case qui permet de partir.","c",50],
  ["Autoriser la famille à préparer le départ pendant que le médecin réfléchit",4,0,"D-2","Le transporteur est commandé pour une heure.","c",40]]},
 b:{w:"médecin de garde",t:"La case qui bloque tout",x:"S'il signale un problème médico-légal, le corps ne bouge plus et la police vient. S'il se trompe, il aura blessé une famille pour rien.",d:1,c:[
  ["Lui dire que la décision est médicale et que vous l'appuierez, quelle qu'elle soit",8,3,"D2 E2","Il coche la case. Sa main ne tremble pas.","d",40],
  ["Lui conseiller d'appeler un collègue légiste avant de choisir",15,3,"D2","Le légiste est formel : une chute récente se signale.","d",35,{luc:1}],
  ["Lui suggérer d'écrire « mort naturelle » pour épargner la famille",3,0,"D-3 E-2","Il vous regarde longtemps. Même au téléphone, cela s'entend.","c",45]]},
 c:{l:"dir",w:"agent du standard",t:"Le fourgon est dans la cour",x:"Le transporteur charge le corps. L'infirmier vous rappelle : il a relu le dossier et la chute n'est pas mentionnée sur le certificat.",u:1,d:1,s:{police:["Le policier rencontré plus tôt vous donne le numéro direct du bon service.","D1"]},c:[
  ["Faire arrêter le départ, rappeler le médecin et prévenir la police",10,2,"D2 I-1","Le moteur s'arrête. La famille descend de voiture.","e",30],
  ["Laisser partir le corps et régler le certificat au matin",3,0,"D-3","Le fourgon prend l'autoroute. L'infirmier garde une copie du dossier.","g",60],
  ["Descendre dans la cour et parler vous-même à la famille",20,3,"D1 I2","Vous dites la chute, avec le médecin. Personne ne crie.","d",30,{ici:1}]]},
 d:{l:"dir",w:"officier de police judiciaire",t:"Le procureur veut des pièces",x:"L'officier demande le dossier complet et la liste des soignants présents la veille. L'équipe de nuit pense qu'elle est accusée.",c:[
  ["Demander la réquisition écrite, joindre le médecin et expliquer la procédure à l'équipe",15,3,"D2 E1","Tout est remis dans les formes. L'équipe pose enfin ses questions.","z1",80,{f:"police"}],
  ["Remettre tout de suite le dossier pour montrer votre bonne foi",5,1,"D-2","L'officier vous remercie. Le médecin, moins.","z2",70,{f:"police"}],
  ["Venir accompagner l'équipe pendant les premières questions",40,3,"E3 D1","Vous restez près de la machine à café. On vient vous parler un par un.","z1",80,{ici:1,f:"police"}],
  ["Dire à l'équipe de ne parler à personne avant demain",4,0,"E-2 D-1","L'officier note que l'on refuse de lui parler.","z3",60]]},
 e:{l:"dir",w:"fils du défunt",t:"« Vous nous l'aviez rendu »",x:"Il était dans la voiture quand on a arrêté le fourgon. Il veut savoir ce qu'on lui cache.",ici:"Sa mère est assise sur la bordure, le sac de vêtements sur les genoux.",c:[
  ["Reconnaître la chute, l'erreur de certificat, et lui dire ce qui va se passer heure par heure",15,3,"I2 D1","Il répète les heures pour les retenir. Il vous serre la main, trop fort.","d",40],
  ["Répondre que la justice l'informera et que vous ne pouvez rien dire",4,1,"I-2","C'est la phrase exacte qu'il citera au journal.","z2",70],
  ["Lui promettre que le corps partira avant midi",3,0,"D-1 I-1","Cette promesse n'était pas à vous.","z3",60]]},
 g:{l:"dir",w:"officier de police judiciaire",t:"Un corps sur l'autoroute",x:"L'infirmier a appelé la police. Un officier vous demande à quelle heure vous avez su pour la chute, et pourquoi le corps est parti.",u:1,d:1,c:[
  ["Donner l'heure exacte, reconnaître votre décision et transmettre le numéro du fourgon",10,2,"D1","Il écrit sans lever la tête. Le fourgon fait demi-tour à la sortie suivante.","z2",70],
  ["Dire que vous n'aviez pas compris qu'il y avait eu une chute",5,0,"D-3 E-2","L'infirmier avait noté l'heure de son appel. Et vos mots.","z4",60]]},
 z1:{f:"Dans les formes",x:"La police est repartie avec les copies. L'infirmier vous a laissé un café.",j:"L'examen confirme que la chute a joué un rôle. Personne n'a rien eu à cacher.",e:"D1 E1",v:3},
 z2:{f:"La vérité en retard",x:"Le corps est à l'institut médico-légal. La famille est à l'hôtel.",j:"La famille demande le dossier, par avocat. Il est complet.",e:"I-1",v:2},
 z3:{f:"Le silence se voit",x:"L'équipe finit sa nuit sans parler.",j:"Le procureur demande pourquoi l'équipe a reçu l'ordre de se taire.",e:"D-2 E-1",v:1},
 z4:{f:"Deux versions",x:"Vous relisez votre déclaration. Elle ne tient pas jusqu'au bas de la page.",j:"Vous êtes convoqué. L'infirmier aussi, comme témoin.",e:"D-3 I-2 E-1",v:0}}},

enfant:{t:"Personne ne vient le chercher",l:"urg",n:{
 a:{w:"infirmière d'accueil",x:"Un garçon de sept ans attend aux urgences. Sa mère vient de partir au bloc. Il ne connaît aucun numéro par cœur. Une voisine propose de l'emmener.",ici:"Il a gardé son cartable sur le dos. Il vous demande si l'école est prévenue.",c:[
  ["Le garder à l'hôpital avec un adulte, chercher la famille et ne le confier à personne sans l'accord de sa mère",10,3,"P1 D2","Il choisit la chambre avec le poisson peint. Une aide-soignante reste avec lui.","b",50],
  ["Laisser la voisine l'emmener, elle a l'air très bien",3,0,"D-3","Il lui donne la main. L'infirmière note le nom, puis le prénom, puis plus rien.","c",60],
  ["Demander à la voisine de rester avec lui dans la salle d'attente",4,1,"P-1 E1","Ils partagent un paquet de biscuits. Elle regarde l'heure.","d",60]]},
 b:{l:"srv",w:"aide-soignante de pédiatrie",t:"Un homme demande l'enfant",x:"Il dit être le père. Il n'a pas de papiers et parle fort. Le garçon s'est caché derrière le lit.",ici:"Sur l'écran de son téléphone, il y a une photo du garçon. Elle date de plusieurs années.",u:1,c:[
  ["Le recevoir à l'écart avec la sécurité, sans lui remettre l'enfant, et joindre le parquet",12,3,"P2 D2","Il s'assoit. Le magistrat de permanence rappelle en neuf minutes.","e",40,{f:"parquet"}],
  ["Descendre lui parler vous-même, pendant que l'aide-soignante reste avec l'enfant",25,2,"E2 D1","Il finit par dire qu'il n'a pas vu son fils depuis deux ans.","e",35,{ici:1}],
  ["Demander à l'enfant si c'est bien son père",4,1,"P-2","Il dit oui, tout bas. Il ne dit que cela.","g",40],
  ["Lui remettre l'enfant contre une signature",4,0,"P-3 D-3","Il signe. Le cartable est resté sur le lit.","g",30]]},
 c:{l:"mat",w:"cadre du bloc",t:"La mère se réveille",x:"Elle demande où est son fils. La voisine ne répond pas au téléphone, et son adresse est illisible.",u:1,d:1,c:[
  ["Prévenir la police, aller voir la mère et lui dire la vérité",20,3,"D2 I1","Elle vous donne le nom de famille de la voisine. Vous l'épelez à la police.","h",35,{ici:1}],
  ["Prévenir la police et demander au médecin de parler à la mère",8,2,"D2 P-1","Le médecin y va. Il aurait préféré que ce soit vous.","h",40],
  ["Dire à la mère que tout va bien, le temps de retrouver la voisine",4,0,"D-2 I-2","Elle vous remercie. Trois fois.","z4",60]]},
 d:{w:"infirmière d'accueil",t:"La voisine est partie",x:"Elle avait un enfant à elle, seul à la maison. Le garçon dort sur trois chaises, à côté d'un homme ivre.",ici:"Il dort les poings fermés. L'homme ivre lui a mis sa veste.",c:[
  ["Le faire monter en pédiatrie et prévenir la permanence du département",10,3,"P2 D1","Il se réveille à peine. Il demande si le poisson est vrai.","b",45],
  ["Le laisser dormir, on verra au matin",2,0,"P-2 D-1","À quatre heures, une des trois chaises est vide.","g",50]]},
 e:{l:"dir",w:"magistrat de permanence",t:"Deux solutions avant l'aube",x:"Le père n'a peut-être plus le droit de voir l'enfant : il faut vérifier. Le foyer d'urgence est à une heure de route. La mère sort du bloc bientôt.",s:{lits:["La pédiatrie a justement un lit, grâce au tri du début de nuit.","P1"]},c:[
  ["Proposer de garder l'enfant en pédiatrie jusqu'à ce que sa mère puisse parler",10,3,"P2 D1","Le magistrat accepte et vous l'écrit.","z1",90],
  ["Le faire conduire tout de suite au foyer",10,2,"D1 P-1","Il part à trois heures avec un éducateur et son cartable.","z2",70],
  ["Dire que l'hôpital n'est pas un hôtel et qu'il faut trouver ailleurs",4,0,"I-2 E-2","L'aide-soignante a tout entendu. Elle a retiré son badge.","z3",60]]},
 g:{l:"dir",w:"cadre de nuit",t:"L'enfant n'est plus là",x:"Personne ne sait où il est. La mère va se réveiller. La nuit est à moins deux degrés.",ici:"Vous trouvez son bonnet près de la porte des livraisons.",u:1,d:1,c:[
  ["Prévenir la police et le parquet, fermer les issues et lancer la fouille en même temps",10,3,"P1 D2","Tout l'hôpital cherche. Même le chirurgien.","h",30],
  ["Faire d'abord le tour des services, pour ne pas alerter tout le monde pour rien",35,0,"P-3 D-2","Il était dehors depuis le début du tour.","z4",50],
  ["Venir diriger les recherches depuis le hall, police comprise",20,3,"P2 E2","Vous donnez une zone à chacun et une heure de retour.","h",25,{ici:1}]]},
 h:{l:"dir",w:"policier",t:"Il est retrouvé",x:"Le garçon va bien. Il cherchait sa mère. Un journaliste a capté la fréquence des secours et appelle déjà.",c:[
  ["Ne rien dire au journaliste et organiser les retrouvailles avec la mère",10,3,"P1 I1","Il entre dans la chambre sur la pointe des pieds.","z2",60],
  ["Raconter la belle histoire au journaliste, avec le prénom",5,0,"D-2 I-1","L'article est très touchant. Le père l'a lu.","z3",50]]},
 z1:{f:"La chambre au poisson",x:"À six heures, il prend son petit-déjeuner sur le lit de sa mère.",j:"Le département salue la décision. L'école est prévenue.",e:"P1 I1",v:3},
 z2:{f:"Un détour",x:"Il dort enfin, avec son cartable.",j:"Une réunion fixe qui garde un enfant seul la nuit.",e:"D1",v:2},
 z3:{f:"Un prénom de trop",x:"L'aide-soignante a fini sa nuit en silence.",j:"La mère a changé l'enfant d'école.",e:"D-2 E-1",v:1},
 z4:{f:"Le bonnet",x:"Il est en réanimation pédiatrique. Il va vivre.",j:"La mère porte plainte. L'enquête commence par votre premier appel.",e:"P-2 D-3 I-2",v:0}}},

planning:{t:"Il manque quelqu'un",l:"srv",n:{
 a:{w:"cadre de nuit",x:"L'infirmière des soins continus n'est pas venue et ne répond pas. Huit patients fragiles, et sa collègue du soir veut rentrer après douze heures.",ici:"La collègue a déjà enlevé ses chaussures de travail. Elle les remet en vous voyant.",s:{plan:["Des renforts rappelés plus tôt sont encore là.","P1"]},c:[
  ["Chercher un renfort qualifié au pool et dans les hôpitaux du groupement",20,3,"P2 B-1","Une infirmière du site voisin peut venir. Elle sera là dans une heure.","b",50],
  ["Demander à la collègue du soir de rester, juste cette nuit",3,1,"E-2 P-1","Elle dit oui. Elle prévient chez elle à voix basse.","c",70,{f:"cadre"}],
  ["Prendre une infirmière en chirurgie et la mettre en soins continus",6,1,"P-1 E-1","Elle connaît la chirurgie. Les pousse-seringues, beaucoup moins.","d",60],
  ["Venir chercher la solution avec le cadre, planning en main",30,3,"P1 E2","À deux, vous trouvez un échange que l'ordinateur refusait.","b",45,{ici:1}]]},
 b:{w:"infirmière de renfort",t:"Le renfort est bloqué",x:"Elle est à l'entrée de l'hôpital. Son badge ne marche pas et elle n'a pas les accès au logiciel. Huit patients attendent leurs traitements.",u:1,s:{papier:["Le logiciel est tombé : tout le monde est au papier, elle comme les autres.",""]},c:[
  ["Faire ouvrir par la sécurité et demander au cadre de la doubler la première heure",8,3,"P2 E1","Elle repère une erreur de dose avant minuit et demi.","z1",90],
  ["Lui dire d'emprunter le code d'une collègue pour ce soir",2,1,"D-2 P1","Les traitements partent à l'heure. Sous le mauvais nom.","e",70],
  ["Lui demander d'attendre l'informaticien",4,0,"P-2 E-1","Elle attend quarante minutes, en blouse, dans le hall.","d",40]]},
 c:{w:"infirmière des soins continus",t:"« Je ne suis plus sûre »",x:"C'est la collègue restée après ses douze heures. Elle ne sait plus si elle a donné l'anticoagulant une fois ou deux.",ici:"Elle a recopié trois fois la même ligne sur sa main.",u:1,d:1,c:[
  ["Faire venir le médecin auprès du patient, la relever tout de suite et l'écrire avec elle",10,3,"P2 E1 D1","Le patient est surveillé. Elle s'endort dans la salle de pause.","f",40],
  ["Faire venir le médecin et la laisser finir, il reste cinq heures",5,1,"P1 E-2","Le médecin passe. Elle reste debout, une main sur le mur.","g",60],
  ["Lui dire de se fier à ce qui est écrit dans le dossier",2,0,"P-3 E-1","Le dossier était rempli d'avance.","g",35]]},
 d:{w:"médecin de garde",t:"Un pousse-seringue mal réglé",x:"Un patient a reçu dix fois la dose prévue. L'infirmière prêtée par la chirurgie est effondrée. Le médecin veut savoir qui l'a mise là.",u:1,d:1,c:[
  ["Répondre que c'est votre décision, lui demander ce qu'il lui faut, et relever l'infirmière",10,3,"P2 E2 D1","Il cesse d'accuser et commence à demander.","f",40],
  ["Lui dire que le cadre a proposé son nom",3,0,"E-3","Le cadre l'apprend dans les dix minutes.","g",45,{f:"cadre"}],
  ["Ouvrir une enquête cette nuit et entendre l'infirmière",25,1,"P-1 E-2","Elle raconte. Pendant ce temps, personne n'est auprès des sept autres.","g",45]]},
 e:{l:"tec",w:"pharmacien d'astreinte",t:"Deux signatures impossibles",x:"Le code emprunté a servi dans deux services à la même minute. Il a bloqué toutes les délivrances de l'étage.",c:[
  ["Dire que vous avez demandé ce prêt, faire créer un accès et contrôler les traitements donnés",15,3,"D1 P1","Il débloque l'étage. Il ajoute une ligne à son registre, avec votre nom.","z2",70],
  ["Lui demander de débloquer, on réglera la question du code demain",4,1,"D-1 P1","L'étage repart. Le registre, lui, garde tout.","z3",70],
  ["Laisser croire à une panne",3,0,"D-3 E-1","L'informaticien trouve la vraie raison en six minutes.","z4",60]]},
 f:{w:"cadre de nuit",t:"Il faut finir la nuit",x:"Le patient est stable. Il reste sept patients et plus personne pour les soins continus jusqu'à l'aube.",s:{lits:["Le tri des lits du début de nuit a libéré deux places en réanimation.","P1"]},c:[
  ["Transférer les trois plus fragiles en réanimation et rappeler un renfort pour les autres",20,3,"P2 B-1","La réanimation râle, puis pousse les murs.","z2",80],
  ["Appeler l'infirmière absente, chez elle, une dernière fois",10,2,"E1","Sa sœur répond : elle est aux urgences d'un autre hôpital depuis dix-huit heures.","z2",80],
  ["Demander au cadre de tenir le poste lui-même",3,1,"E-2 P1","Il était infirmier il y a onze ans. Il tient.","z3",70,{f:"cadre"}]]},
 g:{l:"dir",w:"représentante du personnel",t:"Le service s'est réuni",x:"Toute l'équipe est dans le couloir. Elle a écrit la liste des décisions de la nuit. La vôtre est en haut.",ici:"La liste est exacte. Elle est même assez bien écrite.",d:1,c:[
  ["Venir, lire la liste à voix haute et dire ce que vous changez cette nuit",30,3,"E3 D1","Deux points sont réglés avant la fin de la lecture.","z2",60,{ici:1}],
  ["Proposer un rendez-vous à neuf heures avec le directeur",5,1,"E-1","Ils acceptent. Ils viendront à trente.","z3",60],
  ["Demander le nom de celui qui a écrit la liste",2,0,"E-3 I-1","Ils signent tous, devant votre interlocutrice.","z4",50]]},
 z1:{f:"Une nuit bien doublée",x:"Le renfort repart à sept heures avec un badge à son nom.",j:"Le groupement copie votre façon d'accueillir les renforts.",e:"E1 P1",v:3},
 z2:{f:"Le trou est comblé",x:"Les soins continus passent la relève sans incident nouveau.",j:"L'erreur est déclarée et analysée. L'infirmière a été rappelée, elle va bien.",e:"D1",v:2},
 z3:{f:"Ça a tenu",x:"Ça a tenu. Personne ne sait très bien comment.",j:"Le cadre demande trois jours de repos. Il les a gagnés.",e:"E-2",v:1},
 z4:{f:"La liste",x:"La liste est affichée devant les ascenseurs.",j:"Un préavis de grève est déposé. Il reprend vos phrases.",e:"E-3 D-1 I-1",v:0}}},

eau:{t:"Une tache au plafond",l:"tec",n:{
 a:{w:"agent de sécurité",x:"Une tache d'eau s'élargit au plafond du sous-sol, près du local électrique. « Rien de grave, dit-il. Je mets un seau ? »",ici:"Le seau est plein. Derrière le mur, vous entendez couler.",c:[
  ["Réveiller le plombier d'astreinte et faire surveiller le local électrique",8,3,"P1 B-1","Il arrive en trente minutes, en bottes. Il ne plaisante pas.","b",50],
  ["Aller voir avant de réveiller quelqu'un",25,2,"P1","Vous touchez le mur. Il est tiède. C'est l'eau chaude de tout l'hôpital.","b",40,{ici:1}],
  ["Dire oui pour le seau et demander une photo dans une heure",2,0,"B-1","La photo arrive. On ne voit plus le seau.","c",60]]},
 b:{w:"plombier d'astreinte",t:"Couper, mais quoi ?",x:"Pour réparer, il doit couper l'eau trois heures. La dialyse commence à six heures et la maternité est pleine.",s:{lits:["Les urgences, enfin dégagées, peuvent accueillir du monde.","P1"]},c:[
  ["Appeler la dialyse et la maternité, choisir l'heure avec elles, puis couper",20,3,"P2 E1","On coupe à deux heures. Chacun a rempli ce qu'il pouvait remplir.","d",90,{f:"eau"}],
  ["Couper tout de suite, plus vite c'est fait mieux c'est",3,1,"P-2 E-1","Une sage-femme vous appelle, les mains pleines de savon.","e",30,{f:"eau"}],
  ["Attendre le matin et limiter la fuite avec une bâche",4,0,"B-2 P-1","La bâche tient bien. Le tuyau, moins.","c",80]]},
 c:{w:"agent de sécurité",t:"Il y a dix centimètres d'eau",x:"Le sous-sol est inondé. L'eau approche du tableau électrique et des archives. L'ascenseur des lits vient de s'arrêter.",ici:"Un carton de dossiers passe devant vous, à la surface.",u:1,d:1,c:[
  ["Faire couper l'eau et l'électricité du sous-sol, et vérifier les patients qui dépendent d'une machine",10,3,"P2 B-1","Le noir se fait en bas. En haut, tout tient.","d",70,{f:"eau"}],
  ["Venir organiser la chaîne : pompes, archives, ascenseur",40,2,"E2 B1 P-1","Vous finissez en chaussettes. La moitié des dossiers est sauvée.","d",60,{ici:1}],
  ["Envoyer toute l'équipe de sécurité sauver les archives",5,0,"P-2 D1 E-1","Un agent met la main sur une armoire métallique. Il lâche le carton.","g",30]]},
 d:{l:"srv",w:"infirmière de dialyse",t:"Vingt patients à six heures",x:"L'eau revient, mais trouble. Vingt patients sont attendus pour leur dialyse. Il faut décider maintenant qui vient, et où.",d:1,c:[
  ["Faire contrôler l'eau, et placer les plus urgents dans un autre centre en attendant",20,3,"P3 B-1","Six patients partent ailleurs. Les autres arrivent à dix heures.","z1",80],
  ["Reporter tout le monde au lendemain",5,1,"P-2 I-1","Le néphrologue vous rappelle. Deux patients ne peuvent pas attendre.","z3",60],
  ["Laisser le programme, l'eau finira par s'éclaircir",3,0,"P-3 D-2","L'infirmière refuse de brancher qui que ce soit. Elle a raison.","z4",50]]},
 e:{l:"mat",w:"sage-femme",t:"Une naissance sans eau",x:"Un bébé arrive dans vingt minutes. Il reste deux bidons et beaucoup de monde.",u:1,c:[
  ["Faire remettre l'eau une heure et monter des bidons des cuisines",6,3,"P2","Le plombier jure, puis il rouvre. Trois kilos cent.","d",60],
  ["Transférer la mère vers la maternité voisine",10,1,"P-2","L'enfant naît sur le parking. Il fait bon dans le camion.","d",60],
  ["Lui dire que cela ne durera que trois heures",2,0,"P-2 E-3","Elle répète votre phrase à toute la salle.","z3",60]]},
 g:{l:"tec",w:"agent de sécurité",t:"Un agent au sol",x:"Il a pris une décharge. Il respire et parle, mais il ne sent plus son bras.",ici:"Il s'excuse pour le carton.",u:1,d:1,c:[
  ["Faire couper le courant, le faire voir par un médecin et interdire le sous-sol",5,3,"P1 E1 D1","Il est aux urgences, à deux étages de sa chute.","d",70],
  ["Le faire voir aux urgences et envoyer un autre agent sauver les archives",4,0,"P-1 E-3","L'autre agent refuse. Les suivants aussi.","z4",60]]},
 z1:{f:"Les pieds secs",x:"Le plombier dort dans le fauteuil de l'accueil.",j:"Le tuyau avait trente ans. Le remplacement est voté.",e:"B1 I1",v:3},
 z3:{f:"Assez d'eau pour tout le monde",x:"Vous signez des transferts jusqu'à l'aube.",j:"Les associations de patients demandent une réunion.",e:"I-1 E-1",v:1},
 z4:{f:"Le sous-sol",x:"À sept heures, le sous-sol est une piscine et l'hôpital manque de bras.",j:"L'inspection du travail et l'assureur se croisent dans l'escalier.",e:"D-2 B-3 E-1",v:0}}},

detenu:{t:"La chambre 214",l:"srv",n:{
 a:{w:"infirmière de médecine",x:"Un détenu est hospitalisé depuis midi, sous la garde de deux policiers. L'un d'eux vient d'être rappelé. L'autre a sommeil, et les voisins de chambre ont peur.",ici:"Le policier est assis dos à la porte. La fenêtre donne sur un toit plat.",c:[
  ["Appeler le commissariat pour demander un second policier, et déplacer les voisins",10,3,"P1 E1 D1","Le commissariat promet quelqu'un avant une heure.","b",50,{f:"detenu"}],
  ["Placer un agent de sécurité de l'hôpital devant la chambre",4,1,"E-1","L'agent accepte. Il vous fait remarquer que garder un détenu n'est pas son métier.","c",60,{f:"detenu"}],
  ["Aller voir la chambre et parler au policier",25,3,"E2 D1","Vous faites changer le détenu de chambre. La nouvelle n'a pas de toit sous la fenêtre.","b",50,{ici:1,f:"detenu"}],
  ["Répondre que la surveillance concerne la police",2,0,"E-2","« C'est noté », dit l'infirmière. Elle l'a vraiment noté.","c",50]]},
 b:{w:"médecin de garde",t:"Il doit passer un scanner",x:"Le détenu a très mal au ventre. Le médecin veut le descendre au scanner sans menottes. Le policier refuse.",s:{police:["Le policier vous connaît depuis tout à l'heure. Il écoute.","D1"]},c:[
  ["Faire parler le médecin et le policier ensemble, et chercher la mesure la plus légère possible",15,3,"P2 D2","Le policier descend avec eux et reste derrière la vitre. Le scanner montre une appendicite.","d",60],
  ["Donner raison au policier, la sécurité d'abord",3,1,"P-2 D-1","Le médecin renonce à l'examen. Il l'écrit, avec l'heure.","e",60],
  ["Donner raison au médecin et demander au policier d'attendre dans le couloir",3,1,"P1 D-1","Le policier attend. Le couloir a deux sorties.","c",30]]},
 c:{w:"infirmière de médecine",t:"La chambre est vide",x:"La fenêtre est ouverte. Le détenu est parti avec sa perfusion. Il est peut-être encore dans l'hôpital.",ici:"Il y a des traces dans la neige du toit. Elles vont vers la crèche.",u:1,d:1,c:[
  ["Laisser la police chercher, faire fermer les services et prévenir le personnel",8,3,"P2 E1 D1","Les portes se ferment une à une. Les radios grésillent.","g",40],
  ["Lancer vos agents à sa poursuite",5,0,"P-1 E-3","Deux agents, un toit, de la neige. Vous y pensez trop tard.","h",25],
  ["Ne rien dire aux services pour éviter la panique",2,0,"E-2 I-1 P-1","Une aide-soignante le croise dans l'escalier. Elle lui tient la porte.","g",45]]},
 d:{l:"urg",w:"chirurgien d'astreinte",t:"Il refuse l'opération",x:"L'appendice peut se rompre cette nuit. Le détenu refuse d'être opéré tant qu'il n'a pas parlé à sa fille.",c:[
  ["Chercher avec la police et le parquet comment autoriser un appel court",20,3,"P2 D1 I1","L'appel dure quatre minutes. Il signe l'accord d'opération après.","z1",90],
  ["Demander au chirurgien d'opérer quand même",3,0,"P-1 D-3","Le chirurgien refuse. L'homme est conscient, il a le droit de dire non.","e",50],
  ["Attendre qu'il change d'avis, avec une surveillance chaque heure",5,1,"P-1","Il change d'avis à quatre heures, en hurlant.","z2",80]]},
 e:{l:"urg",w:"infirmière de médecine",t:"Quarante et un de fièvre",x:"Le détenu ne tient plus debout. Le médecin parle d'infection grave. Le policier demande s'il peut encore refuser l'escorte.",u:1,d:1,c:[
  ["Faire partir le patient au bloc, le policier suivra",4,3,"P3","Le lit passe. Le policier court derrière.","z2",80],
  ["Appeler le commissariat pour obtenir un accord écrit",15,0,"P-3 D-1","L'accord arrive par courriel. Le patient est inconscient.","z4",60]]},
 g:{l:"dir",w:"officier de police",t:"Il est dans la chapelle",x:"L'homme s'est assis au premier rang. Il tremble et demande un médecin. L'officier veut entrer en force.",ici:"Par la porte entrouverte, vous le voyez. Il a froid.",u:1,c:[
  ["Proposer qu'un médecin lui parle depuis la porte, si l'officier l'accepte",12,3,"P2 D1 I1","Il tend le bras pour la prise de tension.","d",45],
  ["Laisser l'officier faire son métier, sans rien ajouter",3,2,"D1 P-1","C'est rapide et bruyant. Personne n'est blessé.","e",50],
  ["Entrer le raisonner vous-même",15,0,"P-1 E-1 D-2","L'officier vous sort par la veste.","z3",60,{ici:1}]]},
 h:{l:"tec",w:"agent de sécurité",t:"Un agent est tombé",x:"Il a glissé du toit. Il a la jambe cassée. Son collègue veut savoir qui a donné l'ordre.",u:1,d:1,c:[
  ["Dire que c'est vous, et l'accompagner aux urgences",20,2,"E2 D1","Vous poussez le fauteuil. Il plaisante, un peu.","g",40,{va:1}],
  ["Dire que c'est vous et demander à être tenu au courant",4,1,"E-1","« On vous tiendra au courant », dit son collègue.","g",35],
  ["Rappeler que la prudence fait partie de leur formation",2,0,"E-3 D-1","La phrase fait le tour des vestiaires.","z4",50]]},
 z1:{f:"Quatre minutes",x:"L'opération se termine à quatre heures. Le policier a apporté un café à l'infirmière.",j:"La fille a laissé un dessin à l'accueil. Il est pour le chirurgien.",e:"P1 I1",v:3},
 z2:{f:"Opéré à temps",x:"Il est au réveil, menotté au lit.",j:"L'hôpital et le commissariat écrivent enfin une procédure.",e:"D1",v:2},
 z3:{f:"Par la veste",x:"L'homme est repris. Vous avez perdu un bouton.",j:"L'officier a raconté la scène à votre directeur. En riant, d'abord.",e:"I-1 D-1",v:1},
 z4:{f:"La garde de personne",x:"Le service a fermé sa porte à clé, de l'intérieur.",j:"Trois administrations se demandent qui surveillait. Le seul nom au bas de la page est le vôtre.",e:"D-2 E-2 I-1",v:0}}},

ecran:{t:"Ça rame",l:"tec",n:{
 a:{w:"interne de garde",x:"Les ordinateurs sont lents depuis une heure. Il redémarre le sien toutes les dix minutes. Il vous appelle surtout pour se plaindre.",ici:"Sur trois postes, les noms de fichiers ont changé. Personne ne l'avait remarqué.",c:[
  ["Demander si d'autres services sont touchés, puis réveiller l'informaticien",10,3,"P1 D1","Quatre services, la même heure de début. L'informaticien ne finit pas sa phrase.","b",20],
  ["Lui conseiller la patience et rappeler dans deux heures",3,0,"E-1","Il attend. Le virus aussi avait besoin de temps.","c",70],
  ["Venir voir de quoi il s'agit",20,2,"E1 P1","Un écran affiche un message en anglais. Il est très poli.","b",15,{ici:1}]]},
 b:{w:"informaticien d'astreinte",t:"Il veut tout couper",x:"C'est une attaque. Il veut isoler le réseau tout de suite : plus de dossiers, plus de résultats, plus de téléphone interne.",u:1,d:1,c:[
  ["Couper, en laissant les machines allumées, et prévenir les services un par un",15,3,"P1 D2","Les écrans se figent. Les cadres sortent les classeurs rouges.","d",50,{f:"papier"}],
  ["Garder les urgences et la réanimation en ligne, couper le reste",8,1,"P1 D-2","Il prévient que le virus ne lit pas les organigrammes.","c",50,{f:"papier"}],
  ["Attendre d'avoir l'accord écrit du directeur",10,0,"D-2 P-1","L'accord arrive en onze minutes. Le chiffrement en a mis neuf.","c",15]]},
 c:{w:"informaticien d'astreinte",t:"Tout est noir",x:"Le réseau est tombé d'un coup. Le laboratoire, la pharmacie et la réanimation n'ont plus rien. Les sauvegardes sont peut-être touchées.",ici:"Dans les couloirs, on entend des gens qui se parlent.",u:1,d:1,c:[
  ["Ouvrir la cellule de crise, détourner les ambulances et passer au papier",20,3,"P2 E1 D1","La cellule tient dans une salle, avec un paperboard. Cela suffit.","d",60,{f:"papier"}],
  ["Venir et ouvrir la cellule de crise vous-même",25,3,"P2 E2","Quand vous entrez, trois personnes se lèvent. Vous les faites asseoir.","d",50,{ici:1,f:"papier"}],
  ["Laisser chaque service s'organiser, ils ont l'habitude des pannes",3,0,"P-3 E-1","Deux services inventent deux méthodes. Elles se contredisent.","e",45,{f:"papier"}]]},
 d:{l:"srv",w:"biologiste de garde",t:"Des résultats par coursier",x:"Les analyses circulent sur papier. Il y a deux patients du même nom, et l'écriture de l'interne est difficile.",s:{cadre:["Le cadre de nuit, à bout, a confondu deux étages.","P-1"]},c:[
  ["Exiger le nom, la date de naissance et une seconde lecture par téléphone",8,3,"P2","Le biologiste appelle onze fois dans la nuit. Il en évite une grave.","g",70],
  ["Demander à l'interne d'écrire mieux",2,1,"E-1 P-1","Il écrit en capitales. Les deux patients ont toujours le même nom.","e",50],
  ["Arrêter toutes les analyses qui ne sont pas urgentes",4,2,"P1 E-1","Le laboratoire respire. Les services trient en râlant.","g",70]]},
 e:{l:"urg",w:"médecin de réanimation",t:"Le mauvais sang",x:"Une poche de sang était prête pour le mauvais patient. L'infirmière s'en est aperçue au lit, à la dernière vérification.",ici:"Elle tient encore la poche. Ses mains vont bien, sa voix moins.",u:1,d:1,c:[
  ["Arrêter toute transfusion le temps de recontrôler, et déclarer l'incident",12,3,"P2 D2","Une seconde poche était fausse. On ne l'aurait pas su.","g",50],
  ["Féliciter l'infirmière et continuer",2,0,"P-3","La seconde erreur passe à cinq heures.","z4",60]]},
 g:{l:"dir",w:"journaliste",t:"« Combien demandent-ils ? »",x:"La nouvelle est sortie. Il parle d'un million. Les pirates, eux, menacent de publier des dossiers.",d:1,c:[
  ["Confirmer l'attaque, dire que les soins continuent, et préparer la plainte et la déclaration à la CNIL",15,3,"I2 D2","Il cite vos trois phrases, dans l'ordre.","z1",80],
  ["Dire que c'est une simple panne",3,0,"I-3 D-1","Il a la capture d'écran.","z3",60],
  ["Répondre aux pirates pour gagner du temps",10,0,"D-2 B-1","Ils sont très disponibles. Ils ont vos horaires.","z3",60]]},
 z1:{f:"Au crayon",x:"L'hôpital finit sa nuit au crayon, et il la finit bien.",j:"Les sauvegardes étaient saines. Retour des écrans dans quatre jours.",e:"B1 I1",v:3},
 z3:{f:"La capture d'écran",x:"Le téléphone du standard ne s'arrête plus.",j:"La radio du matin compare vos deux versions.",e:"I-2 D-1",v:1},
 z4:{f:"La seconde poche",x:"Le patient est en réanimation. Il réagit au traitement.",j:"L'infirmière qui avait repéré la première erreur demande à changer de métier.",e:"P-2 D-2 E-2",v:0}}}
};
const HK=Object.keys(HIST);

