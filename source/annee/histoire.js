/* Année 1, premier trimestre aux ressources humaines. Hôpital, personnages et événements inventés.
   Réplique : [qui, texte, humeur, condition]. Choix : {t texte, e effets, m mémoire, v suite, si condition}. Effets : E équipes, D dialogue, J droit, P patients, K budget en milliers d'euros. */
const A1T=(()=>{
const PERS={josiane:["Josiane Pellerin","gestionnaire à la DRH"],bernard:["Bernard Quéméner","directeur des ressources humaines"],samira:["Samira Lenoir","cadre de gériatrie"],nadia:["Nadia Ferhat","représentante du personnel"],patrice:["Patrice Gomont","représentant du personnel"],kevin:["Kévin Duhamel","aide-soignant"],ines:["Inès Barry","aide-soignante aux urgences"],odile:["Odile Marchetti","directrice des soins"],roche:["Docteur Anselme Roche","président de la commission médicale"],victor:["Victor Salins","directeur des finances"],marthe:["Marthe Le Goff","aide-soignante de nuit"],castaing:["Hélène Castaing","cheffe d'établissement"],yanis:["Yanis Morel","candidat"],francoise:["Françoise Abgrall","candidate"],thomas:["Thomas Riva","candidat"]};
const S={
tiroir:{s:1,t:"Le tiroir",l:"bureau",th:"calme",n:{
 a:{q:[[0,"Lundi, 8 h 10. Hôpital de Port-Clair, direction des ressources humaines. Votre nom est déjà sur la porte, avec une faute."],["josiane","Vous êtes en avance. Votre prédécesseur aussi, le premier jour.","neutre"],["josiane","Il a tenu dix-huit mois. Il est parti un vendredi, sans vider ce tiroir.","las"],[0,"Elle pose une petite clé sur le bureau."]],j:"tiroir",v:["b","b","b"]},
 b:{q:[["josiane","Voilà. Vous savez tout. Par quoi commence-t-on ?","neutre"]],c:[
  {t:"Demander le projet social, les lignes directrices de gestion, le rapport social et les accords locaux",e:"J+2 D+1",m:"docs",v:"c"},
  {t:"Faire le tour des services avant d'ouvrir un seul dossier",e:"E+2 D+2",m:"tour",v:"d"},
  {t:"Réunir l'encadrement ce soir et annoncer vos trois priorités",e:"D-2 E-1",m:"annonce",v:"e"}]},
 c:{q:[["josiane","Enfin quelqu'un qui lit avant de parler. Je vous fais un café.","gai"],[0,"L'accord sur les plannings date de 2002. Il est agrafé à une photo de vacances."]],v:"z"},
 d:{q:[[0,"À midi, vous avez serré soixante mains. On vous a parlé des plannings, du parking et des plannings."],["samira","Un directeur en gériatrie. Attendez, je vais chercher les autres, ils ne me croiront pas.","gai"]],v:"z"},
 e:{q:[["odile","Trois priorités ? Vous êtes là depuis quatre heures.","dur"],[0,"Quarante cadres notent poliment. Personne ne pose de question."]],v:"z"},
 z:{q:[["bernard","Un conseil : pendant quinze jours, regardez. Après, on vous écoutera.","neutre"]],f:1}},
 k:["Regarder d'abord","Les premiers jours servent à comprendre. Quatre documents à demander en arrivant : le projet social, les lignes directrices de gestion, le rapport social et les accords locaux.","Bon réflexe, enseigné à l'EHESP"]},
postes:{s:2,t:"Trois postes",l:"geria",th:"moniteurs",n:{
 a:{q:[["samira","Il me faut une aide-soignante au fond du couloir. Jour et nuit, toute l'année.","las"],["samira","Le matin, l'après-midi, la nuit. Trois personnes, donc. Vous signez ?","neutre"]],j:"etp",v:["b","c","d"]},
 b:{q:[["samira","Merci. On m'a déjà fait cette promesse. En mars, il manquera quelqu'un un jour sur deux.","triste"]],m:"trois",e:"E-2 J-1",v:"x"},
 c:{q:[["samira","C'est mieux que d'habitude. Il y aura des trous, mais moins grands.","las"]],e:"D+1",v:"x"},
 d:{q:[["samira","Six ? Six.","inquiet"],["samira","On m'en promet trois depuis dix ans. Voilà pourquoi ça ne tenait jamais.","gai"]],m:"six",e:"J+2 D+2",v:"x"},
 x:{q:[["samira","Et concrètement, vous me donnez quoi ?","neutre"]],c:[
  {t:"Deux recrutements maintenant, le reste quand vous aurez le budget. Le dire franchement.",e:"D+2 K-10",m:"franc",v:"y"},
  {t:"Lui promettre toute l'équipe avant le printemps",e:"E+3 D+1",m:"promesse",v:"z"},
  {t:"Renvoyer la demande au prochain arbitrage",e:"E-2 D-2",v:"w"}]},
 y:{q:[["samira","Deux vraies personnes valent mieux que six promesses. Je prends.","neutre"]],f:1},
 z:{q:[["samira","Je l'écris dans mon cahier. Avec la date.","gai"]],f:1},
 w:{q:[["samira","Le prochain arbitrage. Bien sûr.","triste"],[0,"Elle referme doucement la porte. C'est pire que si elle l'avait claquée."]],f:1}},
 k:["Un poste, six agents","Trois équipes, 365 jours, des repos et des congés. Matin : 7,5 h × 365 ÷ 1 547 h = 1,77 agent. Après-midi : autant. Nuit de 10 h : 2,51. Total : environ six temps pleins.","Décrets n° 2002-8 et n° 2002-9"]},
arret:{s:3,t:"L'arrêt de travail",l:"bureau",th:"evasion",n:{
 a:{q:[["samira","Kévin Duhamel. Aide-soignant, neuf ans de maison.","neutre"],["samira","Son arrêt de travail est signé par un médecin à la retraite depuis deux ans.","dur"],["samira","Et d'après ce qu'on raconte, il y aurait pire.","inquiet"]],j:"faits",v:["b","b","c"]},
 b:{q:[["josiane","Dans un rapport, une rumeur fait tomber tout ce qui est vrai autour d'elle.","las"]],e:"J-1",v:"x"},
 c:{q:[["josiane","Trois faits, trois dates. Ça tient debout.","neutre"]],e:"J+2",v:"x"},
 x:{q:[[0,"Le dossier fait maintenant une page. Kévin est en service ce soir."]],c:[
  {t:"Lui écrire qu'une procédure est ouverte, et lui ouvrir son dossier",e:"J+3",m:"procedure",v:"d"},
  {t:"Le suspendre dès ce soir",e:"E-2 D-2",m:"suspendu",v:"e"},
  {t:"Le recevoir en tête à tête pour obtenir des aveux",e:"J-3",m:"aveu",v:"f"},
  {t:"Classer l'affaire, il manque déjà du monde",e:"J-2",m:"classe",v:"g"}]},
 d:{q:[["kevin","J'ai reçu votre lettre. Je peux vraiment tout lire ?","inquiet"],[0,"Il lit son dossier entier, debout. Neuf ans tiennent dans une chemise verte."]],f:1},
 e:{q:[["kevin","Devant toute l'équipe ?","triste"],["josiane","La suspension écarte quelqu'un quand sa présence pose un problème grave. Là, il servait les dîners.","las"]],f:1},
 f:{q:[["kevin","D'accord. C'est moi qui ai fait le papier.","triste"],["kevin","Vous ne m'aviez pas dit que je pouvais me taire.","inquiet"]],f:1},
 g:{q:[["samira","Donc rien. L'équipe va adorer.","dur"]],e:"E-1",f:1}},
 k:["Des faits, des dates","Un rapport disciplinaire repose sur des faits précis, datés et prouvés. L'administration a trois ans pour agir, à partir du jour où elle connaît vraiment les faits. L'agent doit savoir qu'il peut se taire.","Code général de la fonction publique, article L. 532-2 ; Conseil constitutionnel, 4 octobre 2024, n° 2024-1105 QPC"]},
entretien:{s:4,t:"L'entretien",l:"entretien",th:"pediatrie",n:{
 a:{q:[["bernard","Le poste de cadre de nuit est vide depuis cinq mois. Trois candidats ce matin. Vous menez.","neutre"],["odile","À deux, c'est la règle pour un poste pareil. Je m'assieds à côté de vous.","neutre"]],j:"questions",v:["b","c","c"]},
 b:{q:[["odile","Cette question-là, vous ne la poserez plus jamais. Ni ici ni ailleurs.","dur"]],e:"J-3",v:"x"},
 c:{q:[["odile","Bonnes questions. Je crois que nous les avons vus, pour de vrai.","gai"]],e:"J+1 D+1",v:"x"},
 x:{q:[["yanis","J'ai tenu une réanimation avec quatre intérimaires et une panne de courant. J'ai adoré.","gai"],["francoise","Je connais les nuits. Je sais surtout qui pleure à quatre heures.","neutre"],["thomas","Mes plannings sont justes. Les gens finissent par s'y faire.","dur"]],c:[
  {t:"Yanis Morel, 29 ans, l'énergie",e:"E+2",m:"yanis",v:"y",p:"yanis"},
  {t:"Françoise Abgrall, 51 ans, l'expérience",e:"E+1 D+1",m:"francoise",v:"z",p:"francoise"},
  {t:"Thomas Riva, 38 ans, la rigueur",e:"J+1",m:"thomas",v:"w",p:"thomas"}]},
 y:{q:[["yanis","Je commence quand ? Ce soir ? Je peux ce soir.","gai"]],f:1},
 z:{q:[["francoise","Bien. Montrez-moi d'abord où ils prennent leur pause.","neutre"]],f:1},
 w:{q:[["thomas","Envoyez-moi les effectifs. Tous.","neutre"]],f:1}},
 k:["Recruter à deux","Pour recruter un contractuel sur un poste à responsabilités, ou en contrat à durée indéterminée, l'entretien est mené par au moins deux personnes. Famille, santé, origine, syndicat : ces questions sont interdites.","Code général de la fonction publique, articles R. 332-15 et L. 131-1"]},
retrait:{s:5,t:"23 h 40",l:"urgences",th:"urgences",u:.6,n:{
 a:{q:[[0,"Le téléphone, dans le noir. Vous roulez sans musique."],[0,"Un homme a frappé une aide-soignante au visage. L'équipe a posé ses gants sur le comptoir. Tous les gants, bien alignés."],["ines","Je n'y retourne pas tant qu'il est dans le box 4.","triste"],["nadia","Droit de retrait. J'ai le registre, j'ai un stylo et j'ai toute la nuit.","dur"]],j:"ordre",v:["b","b","c"]},
 b:{q:[["nadia","Vous réfléchissez à voix haute pendant qu'elle saigne.","dur"]],e:"E-2 D-1",v:"x"},
 c:{q:[["nadia","D'accord. Vous, vous savez dans quel ordre on fait les choses.","neutre"],[0,"Minuit vingt. L'homme est parti avec la police. Les gants sont de nouveau sur les mains."]],e:"E+2 D+2 P+1",v:"x"},
 x:{q:[["ines","Et moi, maintenant, je fais quoi ?","inquiet"]],c:[
  {t:"Lui proposer la protection de l'hôpital et l'accompagner pour sa plainte",e:"E+3 D+2 J+2",m:"protege",v:"d"},
  {t:"Lui rappeler que les urgences ne peuvent pas s'arrêter",e:"E-3 D-3",m:"sec",v:"e"},
  {t:"Annoncer une retenue sur la paie de ceux qui se sont retirés",e:"D-4 J-3 E-2",m:"retenue",v:"f"}]},
 d:{q:[["ines","Vous restez pendant que je raconte ?","triste"],[0,"Vous restez. Elle raconte. Le café du commissariat est imbuvable et vous en reprenez."]],f:1},
 e:{q:[["ines","Je sais. J'y travaille.","dur"]],f:1},
 f:{q:[["nadia","Répétez-le. Lentement. Je note.","dur"]],f:1}},
 k:["Le droit de retrait","Danger grave et imminent : l'alerte est inscrite au registre et l'employeur enquête aussitôt avec le représentant du personnel. En cas de désaccord, l'instance se réunit sous vingt-quatre heures. L'hôpital doit protéger l'agent agressé.","Code général de la fonction publique, articles R. 253-58 et suivants, L. 134-5"]},
instance:{s:6,t:"L'instance",l:"salle",th:"serveur",n:{
 a:{q:[[0,"14 heures. Cinq points, quatre-vingt-dix minutes, douze personnes. La pendule est arrêtée."],["patrice","Premier point, le procès-verbal. J'ai quelques remarques. Une quarantaine.","neutre"]],j:"temps",v:["b","c","d"]},
 b:{q:[[0,"16 h 40. Vous en êtes au deuxième point. Trois personnes sont parties, dont une en claquant la porte."]],e:"D-3 E-1",v:"x"},
 c:{q:[["nadia","On a parlé des nuits. Vite, mais on en a parlé.","neutre"]],e:"D+1",v:"x"},
 d:{q:[["nadia","Quarante minutes sur les nuits et les agressions. C'est la première fois.","gai"]],e:"D+3 E+1",v:"x"},
 x:{q:[["patrice","Dernière chose. Le lave-linge du troisième est en panne depuis octobre.","las"]],c:[
  {t:"« C'est noté. »",e:"D-3",m:"note",v:"e"},
  {t:"Donner un nom et une date : le service technique, vendredi",e:"D+3",m:"date",v:"f"},
  {t:"Proposer de l'inscrire à la prochaine séance",e:"D-1",v:"g"}]},
 e:{q:[["patrice","C'est noté. Nous l'avons fait broder sur un coussin.","dur"]],f:1},
 f:{q:[["patrice","Vendredi. Avec un nom. Josiane, il a de la fièvre, votre service ?","gai"]],f:1},
 g:{q:[["patrice","La prochaine séance est en mai. On lavera à la main.","las"]],f:1}},
 k:["Demander un avis","Le comité social est consulté sur les réorganisations de service et sur le temps de travail. Son avis n'oblige pas la direction. Mais décider sans l'avoir demandé rend la décision irrégulière.","Code général de la fonction publique, articles R. 253-11 et suivants"]},
preavis:{s:7,t:"Cinq jours francs",l:"bureau",th:"moniteurs",u:.45,neige:1,n:{
 a:{q:[[0,"Vendredi 18 février, 16 h 50. Il neige sur le parking."],["josiane","Reçu à l'instant. J'ai mis le tampon.","inquiet"],[0,"« Préavis de grève. Gériatrie, équipes de nuit. À partir du mercredi 23 février. »"]],j:"jours",v:["b","b","c"]},
 b:{q:[["josiane","On compte cinq jours entiers, week-end compris. Ni celui du tampon, ni celui du départ.","las"]],v:"x"},
 c:{q:[["josiane","Jeudi 24. Leur préavis part un jour trop tôt.","neutre"]],e:"J+2",v:"x"},
 x:{q:[[0,"Le téléphone de Nadia est dans vos contacts. Il est 17 h 05."]],c:[
  {t:"L'appeler, lui signaler l'erreur et proposer de négocier lundi",e:"D+4 J+1",m:"loyal",v:"n"},
  {t:"Se taire, et sanctionner ceux qui s'arrêteront le 23",e:"D-5 E-3",m:"piege",v:"d"},
  {t:"Ne rien dire et espérer que la neige règle le problème",e:"D-1 J-2",v:"e"}]},
 d:{q:[["nadia","Sur le papier, vous avez raison. Dans la presse, on lira que la direction a piégé des aides-soignantes.","dur"]],v:"n"},
 e:{q:[[0,"La neige fond dimanche. Le préavis corrigé arrive lundi à 8 heures."]],v:"n"},
 n:{q:[["nadia","Trois demandes. Je vous écoute.","neutre"]],j:"nego",v:["g","g","h"]},
 g:{q:[["nadia","Alors on se verra dehors. Prenez un bonnet.","dur"]],m:"greve",e:"D-2",f:1},
 h:{q:[["nadia","Je retire le préavis. Je garde le brouillon, au cas où.","gai"],[0,"Elle signe avec le stylo de Josiane, qui le récupère."]],m:"accord",e:"D+4 E+2",f:1}},
 k:["Le préavis","Il arrive cinq jours francs avant la grève : on ne compte ni le jour de réception, ni celui du départ. Pendant ce délai, les deux parties ont l'obligation de négocier.","Code du travail, article L. 2512-2"]},
greve:{s:8,si:"greve",t:"Le piquet",l:"piquet",th:"evasion",u:.55,n:{
 a:{q:[[0,"Jeudi, 21 heures. Moins quatre degrés. Trente personnes devant les urgences."],["odile","Il me faut les assignations avant minuit. Combien, et où ?","inquiet"]],j:"minimum",v:["b","c","d"]},
 b:{q:[["odile","Il manque du monde là où ça peut tuer. Je rappelle deux infirmières, à mes frais.","dur"]],e:"P-4 J-2",v:"x"},
 c:{q:[["nadia","Vous avez assigné presque tout le monde. Le tribunal aura votre tableau demain.","dur"]],e:"J-3 D-2",v:"x"},
 d:{q:[["odile","Les malades sont en sécurité et la grève reste une grève. Je signe.","neutre"]],e:"J+3 P+2",v:"x"},
 x:{q:[["patrice","On a fait un feu. Il gèle.","las"],[0,"La fumée monte tout droit vers les prises d'air du bloc opératoire."]],c:[
  {t:"Faire déplacer le feu avec eux et rapporter du café",e:"D+4 P+2",m:"cafe",v:"e"},
  {t:"Appeler la police",e:"D-5",v:"f"},
  {t:"Laisser faire, il fait froid pour tout le monde",e:"P-4 J-2",v:"g"}]},
 e:{q:[["patrice","Prenez l'autre bout. Attention, c'est chaud.","neutre"],["nadia","Payez la moitié des heures dues et on rentre. Sérieusement. J'ai les pieds gelés.","las"],[0,"À 3 heures du matin, l'accord tient sur un gobelet en carton."]],e:"K-30 D+3",m:"accord",f:1},
 f:{q:[[0,"Les gyrophares éclairent la neige en bleu. La photo fait le tour du département."]],f:1},
 g:{q:[["roche","Mon bloc sent le barbecue. J'ai arrêté deux opérations.","dur"]],f:1}},
 k:["Assigner","Le directeur organise un service minimum et assigne par lettre individuelle. Seul le préfet peut réquisitionner. À l'hôpital, une journée de grève coûte un trentième de la paie, une heure 1/151,67.","Service-public.fr, fiche F499"]},
marthe:{s:8,si:"!greve",t:"La nuit de Marthe",l:"nuit",th:"nuit",n:{
 a:{q:[["marthe","Trente-six ans de nuits. C'est la première fois que je vois quelqu'un de la direction après 22 heures.","gai"],["marthe","La 12, elle s'appelle Rose. Elle ne dort que si on laisse la porte ouverte. Ce n'est écrit nulle part.","neutre"]],c:[
  {t:"Rester jusqu'à l'aube et faire la tournée avec elle",e:"E+4 D+2",m:"nuit",v:"b"},
  {t:"Prendre un café et noter ce qui manque",e:"E+2 D+1",v:"c"},
  {t:"Dire bonsoir et rentrer : comité à 8 heures",e:"E-1",v:"d"}]},
 b:{q:[[0,"4 heures. Un couloir, trois sonnettes, deux soignantes. Vous tenez une main pendant que Marthe en lave une autre."],["marthe","Vous voyez, quand il en manque une, ce n'est pas le travail qui saute. C'est ça.","las"]],e:"P+1",f:1},
 c:{q:[["marthe","Un lève-malade qui marche, et des piles. On rêve petit.","gai"]],f:1},
 d:{q:[["marthe","Bonne nuit. Éteignez en sortant, on travaille mieux dans le noir.","neutre"]],f:1}},
 k:["Le repos","Entre deux journées de travail, un agent a droit à douze heures de repos d'affilée, onze si un accord local le prévoit. Sur le planning, un soir suivi d'un matin pose presque toujours un problème.","Décret n° 2002-9, article 6"]},
lettre:{s:9,t:"Sans signature",l:"bureau",th:"nuit",u:.3,n:{
 a:{q:[[0,"Une enveloppe brune, glissée sous votre porte pendant la nuit."],[0,"« Au bloc, il nous parle comme à des chiens. Une collègue ne mange plus. Regardez les arrêts de novembre. »"],["roche","Le bloc ? C'est un très bon chirurgien. Très. Nous avons tous besoin de lui.","neutre"]],c:[
  {t:"Ouvrir une enquête interne et rappeler à tout le bloc comment signaler",e:"E+2 J+3",m:"enquete",v:"b"},
  {t:"Classer : une lettre anonyme ne vaut rien",e:"E-3 J-3",m:"etouffe",v:"c"},
  {t:"Convoquer le chirurgien et lui montrer la lettre",e:"J-2 E-3",m:"montre",v:"d"}]},
 b:{q:[["josiane","Les arrêts de novembre : quatre, la même semaine, le même secteur.","inquiet"],["roche","Je suppose que je mène l'enquête ? Je connais bien l'équipe.","neutre"]],c:[
  {t:"La confier à deux personnes extérieures au bloc",e:"J+2 E+1",m:"dehors",v:"e"},
  {t:"Accepter : il connaît tout le monde",e:"J-2 E-2",v:"f"}]},
 c:{q:[["josiane","Je la range où ? Avec l'autre ?","triste"],[0,"Il y en avait donc une autre."]],f:1},
 d:{q:[[0,"Le lendemain, le chirurgien fait recopier une phrase à la main à chaque infirmière du bloc."],["odile","Il compare les écritures. Vous comprenez ce que vous avez fait ?","dur"]],f:1},
 e:{q:[[0,"Onze personnes demandent à être entendues. La première parle deux heures."],["roche","Je ne savais pas. Ou je n'ai pas voulu savoir.","triste"]],f:1},
 f:{q:[[0,"L'enquête dure vingt minutes. Tout va bien, paraît-il."]],f:1}},
 k:["Signaler","Chaque employeur public tient un dispositif qui recueille les signalements de violences, de harcèlement et de discriminations, et qui oriente les victimes. Une lettre anonyme ne prouve rien : elle oblige à vérifier.","Code général de la fonction publique, article L. 135-6"]},
conseil:{s:10,t:"Le cas Duhamel",l:"salle",th:"moniteurs",u:.35,n:{
 a:{q:[["josiane","Le dossier que vous aviez classé est revenu. Avec une copie pour l'agence régionale.","inquiet","classe"],["nadia","Il a avoué sans qu'on lui dise qu'il pouvait se taire. On recommence tout, proprement.","dur","aveu"],["nadia","Sept semaines à la maison pour quatre jours d'arrêt. Vous avez le sens des proportions.","dur","suspendu"],["josiane","Avant tout, relisez la lettre. S'il manque une ligne, tout tombe.","neutre"]],j:"courrier",v:["b","c","d"]},
 b:{q:[["nadia","Il manque l'essentiel. Le tribunal annulera avant même d'ouvrir le dossier.","dur"]],e:"J-4",v:"x"},
 c:{q:[["josiane","J'ai ajouté une ligne derrière vous. Ne me remerciez pas.","las"]],e:"J+1",v:"x"},
 d:{q:[["nadia","Rien à redire. C'est agaçant.","neutre"]],e:"J+3 D+1",v:"x"},
 x:{q:[["kevin","Ma mère est malade. J'avais fini mes congés. J'ai eu honte de demander.","triste"],[0,"Neuf ans de maison. Aucun antécédent. Quatre jours d'absence."]],c:[
  {t:"Révocation",e:"E-4 J-5 D-3",m:"revoque",v:"e"},
  {t:"Exclusion de dix jours, dont huit avec sursis",e:"J+3 D+1",m:"juste",v:"f"},
  {t:"Un blâme, et un rendez-vous pour organiser un congé de proche aidant",e:"J+2 E+3 D+2",m:"aidant",v:"g"}]},
 e:{q:[["nadia","Le juge regarde si la sanction est proportionnée. Il va avoir l'embarras du choix.","dur"]],f:1},
 f:{q:[["kevin","Deux jours sans paie. Je comprends.","triste"],["samira","Je le reprends dans l'équipe. Il fait les meilleurs plateaux du service.","neutre"]],f:1},
 g:{q:[["kevin","Ça existe, un congé pour ça ?","inquiet"],[0,"Personne ne le lui avait dit. Vous notez de l'écrire quelque part, en gros."]],f:1}},
 k:["Punir juste","L'avertissement, le blâme et l'exclusion de trois jours au plus se décident sans conseil de discipline. Au-delà, il faut l'avis du conseil, et quinze jours entre la convocation et la séance. Le juge vérifie que la sanction est proportionnée.","Code général de la fonction publique, articles L. 532-5 et L. 533-1 ; décret n° 89-822, article 2"]},
paie:{s:11,t:"La paie de mars",l:"finances",th:"serveur",u:.3,n:{
 a:{q:[["victor","Vous dépassez. Pas de beaucoup. Assez pour que je me déplace.","neutre"],["victor","Gelez les recrutements jusqu'à l'été et je redescends d'un étage.","dur"]],c:[
  {t:"Geler tous les recrutements",e:"K+60 E-5 D-3 P-2",m:"gel",v:"b"},
  {t:"Lui montrer ce que coûtent l'intérim et les heures dues, et proposer une équipe de remplacement permanente",e:"K+20 E+3 J+1",m:"equipe",v:"c"},
  {t:"Fermer dix lits jusqu'à l'été",e:"K+40 P-5 E+1",m:"lits",v:"d"}]},
 b:{q:[["victor","Merci. La colonne est redevenue verte.","gai"],["samira","Verte comme quoi ? Comme mes plannings ?","dur"]],f:1},
 c:{q:[["victor","Refaites-moi la ligne « intérim ». Encore une fois.","inquiet"],["victor","D'accord. Six mois. Et vous m'apportez les chiffres vous-même, tous les mois.","neutre"]],f:1},
 d:{q:[["roche","Dix lits. Vous viendrez l'expliquer aux familles ?","dur"]],f:1}},
 k:["Un trou coûte cher","Un remplacement trouvé au dernier moment se paie deux fois : tout de suite, puis en fatigue, en arrêts et en départs. Chaque mois, on compare les effectifs et la paie avec la direction des soins et celle des finances.","Bon réflexe, enseigné à l'EHESP"]},
pot:{s:12,t:"Le pot de Marthe",l:"pot",th:"pediatrie",n:{
 a:{q:[[0,"Vendredi 24 mars, 17 heures. Des gobelets, un gâteau, cent vingt personnes dans une salle pour soixante."],["marthe","Cette nuit-là, je ne l'ai pas oubliée. Rose non plus. Elle demande quand vous repassez.","gai","nuit"],["marthe","On m'a dit que vous avez porté un feu à la main. J'aurais voulu voir ça.","gai","cafe"],["marthe","Je pars. Prenez soin de ceux qui restent, c'est tout ce que je demande.","neutre"],["castaing","Un trimestre. Marchons un peu, vous voulez bien ?","neutre"]],c:[
  {t:"Commencer par ce que vous avez raté",e:"D+2 J+1",v:"b"},
  {t:"Sortir vos chiffres",e:"K+5",v:"c"},
  {t:"Parler de Josiane, de Samira, de Marthe",e:"E+3",v:"d"}]},
 b:{q:[["castaing","C'est rare, comme entrée en matière. Continuez.","gai"]],f:1},
 c:{q:[["castaing","Je les ai lus. Racontez-moi plutôt ce qu'ils ne disent pas.","neutre"]],f:1},
 d:{q:[["castaing","Bien. Vous avez compris de quoi ce métier est fait.","gai"]],f:1}},
 k:["L'entretien professionnel","Il est annoncé au moins huit jours avant et mené par le supérieur direct. Le compte rendu arrive sous trente jours. Pour en demander la révision, l'agent a quinze jours francs.","Décret n° 2020-719 du 12 juin 2020"]}};
// ce qui revient, plus tard : [semaine, condition, qui, texte, humeur, effets]
const ECHO=[
[3,"annonce","odile","Vos trois priorités. Quelqu'un les a affichées dans l'ascenseur, avec des annotations.","dur","D-1"],
[4,"trois","samira","Vos trois recrues ont fait leur planning. Il y a un trou tous les mercredis.","las","E-3"],
[4,"six","samira","Pour la première fois, mon planning de mars tient sur une seule page.","gai","E+2"],
[6,"suspendu","nadia","Kévin est chez lui, payé, depuis trois semaines. Vous aviez besoin de l'éloigner à ce point ?","dur","D-2"],
[7,"protege","ines","L'avocat m'a appelée. J'ai repris hier. Merci.","gai","E+2 D+1"],
[7,"retenue","josiane","Le tribunal administratif a reçu une requête. Elle porte sept signatures.","inquiet","J-3"],
[7,"sec","samira","Aux urgences, quatre arrêts de travail ce matin. Le même jour, oui.","triste","E-2 P-1"],
[8,"date","patrice","Le lave-linge tourne. Vendredi, comme promis. Je l'ai pris en photo.","gai","D+2"],
[8,"note","patrice","Le lave-linge ? Toujours noté.","dur","D-2"],
[9,"yanis","josiane","Yanis a posé sa démission. Il a trouvé mieux, à une heure d'ici.","triste","E-3"],
[9,"francoise","josiane","Françoise a affiché le planning d'avril. En mars. Des gens viennent le regarder.","gai","E+3"],
[9,"thomas","samira","Thomas a refusé onze congés ce mois-ci. Le planning est très beau.","dur","E-3 J+1"],
[10,"promesse","samira","Dans mon cahier, il y a une date. C'était hier.","triste","D-3 E-2","tenu"],
[10,"tenu","samira","Dans mon cahier, il y a une date. Je l'ai entourée en vert.","gai","D+3 E+2"],
[11,"etouffe","josiane","Une infirmière du bloc a parlé au journal local. Elle dit qu'elle avait écrit deux fois.","triste","J-4 D-3"],
[11,"montre","odile","Trois infirmières du bloc demandent leur mutation. Trois sur neuf.","dur","E-3 P-2"],
[11,"dehors","odile","Au bloc, on recommence à se parler. À voix basse, mais c'est un début.","gai","E+2 P+1"],
[12,"revoque","josiane","Le juge a suspendu la révocation. Kévin revient lundi.","inquiet","J-3"],
[12,"aidant","kevin","Je l'ai emmenée voir la mer. J'ai repris ce matin.","gai","E+2"],
[12,"gel","samira","Il me manque quatre personnes. Je ne demande plus. Je vous informe.","las","E-2 P-2"]];
const QZ={5:["Pour tenir un poste jour et nuit toute l'année, il faut combien d'agents ?",["Trois","Quatre","Six"],2],8:["Une faute est connue aujourd'hui. Jusqu'à quand peut-on ouvrir une procédure ?",["Trois mois","Un an","Trois ans"],2],10:["Préavis reçu un lundi. La grève commence au plus tôt…",["le samedi","le dimanche","le lundi suivant"],1],12:["Qui peut réquisitionner un gréviste ?",["Le directeur","Le préfet","L'agence régionale de santé"],1]};
const VIG={urg:["Dans le box 2, un enfant dessine sur un masque. Personne ne le dérange.","Une infirmière mange debout, en onze bouchées. Vous avez compté.","Le tableau affiche six heures d'attente. Quelqu'un a ajouté : « courage »."],med:["Au troisième, on vous prend pour le réparateur du téléviseur. Vous le réparez.","Un interne dort assis. Une aide-soignante lui a mis une couverture.","Un patient vous demande si vous êtes quelqu'un d'important. Vous hésitez."],ger:["Rose, chambre 12, vous raconte la guerre. Puis encore une fois, avec une autre fin.","Samira a scotché le planning au mur. Il y a plus de scotch que de planning.","On danse dans la salle à manger. Ils sont neuf, et la moyenne d'âge est de 88 ans."],blo:["Au bloc, on vous fait enfiler des sabots trop grands. Personne ne rit. Presque.","Une infirmière compte les compresses à voix haute. Quarante. Toujours quarante.","Entre deux opérations, quelqu'un arrose une plante en plastique."]};
return{PERS,S,ECHO,QZ,VIG};
})();

