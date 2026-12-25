/* Tous les agents, un par un : identité, caractère, grade, poste, camp. Règles, sans dessin.
   Un agent ordinaire est un numéro : tout ce qui le décrit se recalcule à partir de lui. Seuls les changements sont gardés (N.gx). */
const A1P=(()=>{
const bn=(x,a=0,b=100)=>Math.max(a,Math.min(b,x)),UK=["urg","med","ger","blo"];
const FE="Lucie Aïcha Nolwenn Chantal Mei Soizic Fatima Brigitte Océane Rozenn Delphine Awa Monique Solène Karine Linh Josette Amandine Yasmina Gaëlle Véronique Mariama Élodie Simone Katell Nora Sandrine Agathe".split(" "),HO="Karim Loïc Bertrand Mamadou Erwan Didier Kenji Tristan Abdel Yannick Olivier Samuel Gildas Noé Franck Ousmane Ronan Christophe Basile Idriss Alban Serge Malo Farid Corentin Luc Armand Diego".split(" "),
NO="Morvan Le Bris Benali Cariou Nguyen Le Guen Traoré Pichon Riou Haddad Lagadec Moreau Kerdoncuff Diallo Tanguy Costa Le Roux Bouvier Cloarec Amrani Jaouen Petit Floch Da Silva Guillou Sow Queffelec Lopez Hamon Rault Belkacem Coatmeur Roussel Mercier Seznec Konaté Bozec Lemoine Abiven Garcia Prigent Tan Goasguen Fournier Salaün Cissé Kermarrec Blanchard".replace(/(Le|Da) /g,"$1_").split(" ").map(x=>x.replace("_"," "));
/* caractère : [nom, phrase, effet par mois quand il encadre, ce qu'il pense quand ça va, quand ça va mal] */
const TR={
organise:[["Organisé","Organisée"],"Range ses soucis par ordre alphabétique.",{us:-4,dette:-120},"Tout est à sa place. Même Didier.","J'ai perdu mon classeur des choses perdues."],
doux:[["Bienveillant","Bienveillante"],"S'excuse auprès des portes.",{E:2,us:-2},"J'ai dit bonjour à tout le monde. Deux fois.","Je n'ose pas dire que je suis debout sur un pied."],
tyran:[["Autoritaire","Autoritaire"],"Son ombre arrive avant tout le monde, et prend des notes.",{E:-3,P:2,dette:-60},"On m'obéit. C'est reposant.","Quelqu'un a souri dans le couloir. Je cherche qui."],
soigneux:[["Méticuleux","Méticuleuse"],"Lave le savon.",{P:3},"J'ai recompté les compresses. Elles vont bien.","Il manque une compresse. Je ne dors plus. Le malade non plus."],
drole:[["Drôle","Drôle"],"Raconte la même blague depuis 2011. Elle s'améliore.",{E:3,P:-1},"Un malade a ri. On surveille ses points de suture.","Même ma blague est en arrêt."],
econome:[["Économe","Économe"],"Coupe les pansements en quatre.",{k:4,E:-1},"J'ai éteint la lumière. Il y avait des gens.","On gâche. J'ai vu un gant servir une seule fois."],
bavard:[["Bavard","Bavarde"],"Annonce les divorces avant les intéressés.",{E:1,D:-2},"Vous ne devinerez jamais. Asseyez-vous.","Je ne dirai rien. Sauf si on me demande."],
dormeur:[["Dormeur","Dormeuse"],"Déjà déclaré mort deux fois, pendant la pause.",{P:-2,us:2},"Je réfléchis les yeux fermés.","On m'a réveillé. Je vais le signaler."],
ambitieux:[["Ambitieux","Ambitieuse"],"A déjà choisi la couleur des murs de votre bureau.",{P:2,D:-1},"Votre fauteuil est confortable. J'ai essayé.","Toujours pas promu. Je note les dates."],
fidele:[["Fidèle","Fidèle"],"Était là avant le bâtiment.",{D:2},"Vous êtes mon neuvième directeur. Je les ai tous aimés, ou enterrés.","Le deuxième directeur était pire. Il est mort."],
superst:[["Superstitieux","Superstitieuse"],"Refuse la chambre 13. Et la 12 bis, qui fait semblant.",{E:1,P:-1},"Personne n'a dit le mot « calme ». Tout va bien.","Quelqu'un a dit que c'était calme. Fuyez."],
casse:[["Casse-cou","Casse-cou"],"A déjà été hospitalisé dans chacun des quatre services.",{E:2,P:-1,k:-1},"Je peux porter les deux malades. Regardez.","J'ai glissé. Sur le panneau « sol glissant »."]},TK=Object.keys(TR);
/* camps : [nom, ce qu'ils veulent, effet par mois s'ils sont contents, s'ils sont fâchés, camp rival, couleur] */
const CA={
heures:["Les Heures dues","Qu'on paie les heures, et qu'on recrute",{D:2},{D:-3},"comptes","#c22d25"],
anciens:["Les Anciens","Que rien ne change. Surtout pas la cafetière",{E:2},{E:-3},"modernes","#55554f"],
modernes:["Les Modernes","Des projets, des écrans, des mots en anglais",{P:2},{P:-3},"anciens","#197754"],
comptes:["Les Comptes ronds","Une réserve qui monte, et des tableaux qui tombent juste",{k:8},{k:-10},"heures","#d06a12"]},CK2=Object.keys(CA);
const PO={cu:["Cadre des urgences","urg"],cm:["Cadre de médecine","med"],cg:["Cadre de gériatrie","ger"],cb:["Cadre du bloc","blo"],plan:["Responsable des plannings",null],form:["Tuteur des recrues",null]};
const GR=[["Débutant","Débutante"],["Confirmé","Confirmée"],["Expert","Experte"],["Pilier","Pilier"]];
/* les huit agents qui ont une histoire : [prénom, nom, féminin, service, métier, caractère, camp, grade, ancienneté, visage] */
const FX={gwen:["Gwenola","Bizien",1,"ger","aide-soignante de nuit","superst","anciens",3,34,["#f0c9a8","chignon","#d2d1cc","#fff","#c2409a","montre"]],
dylan:["Dylan","Perrot",0,"ger","aide-soignant","casse","modernes",0,0,["#e8b28c","court","#e0a020","#fff","#4fae88","badge"]],
fabrice:["Fabrice","Lamouche",0,"urg","infirmier","drole","heures",2,17,["#f0c9a8","barbe","#3a2418","#7fb2d9","#fff","stetho"]],
gaspard:["Gaspard","Lenormand",0,"urg","interne","dormeur","modernes",0,1,["#c98d63","afro","#1e1512","#fff","#23479a","stetho"]],
hortense:["Hortense","Vauquelin",1,"blo","anesthésiste","soigneux","anciens",3,22,["#8a5a3c","long","#1e1512","#197754","#4fae88","lunettes"]],
moussa:["Moussa","Diarra",0,"med","infirmier","doux","heures",1,6,["#8a5a3c","ras","#1e1512","#fff","#c22d25","badge"]],
yvette:["Yvette","Corlay",1,"med","standardiste","bavard","anciens",2,38,["#f0c9a8","carre","#c22d25","#6a3f9c","#fff","lunettes"]],
edmond:["Edmond","Kervella",0,"med","agent de la chambre mortuaire","fidele","comptes",2,31,["#f0c9a8","ras","#9b9b95","#44443f","#fff","papier"]]};
const H=(N,id,k)=>{let x=Math.imul(id*2654435+k*40503+(N.gs||1)*97,2246822519)>>>0;x^=x>>>13;x=Math.imul(x,3266489917)>>>0;return(x^x>>>16)>>>0};
const svc=(N,id)=>UK.find(u=>N.gens[u].includes(id));
function fiche(N,id){const x=N.gx?.[id]||{},u=svc(N,id);if(typeof id=="string"){const f=FX[id];return{id,pn:f[0],nm:f[1],f:f[2],u:u||f[3],me:f[4],t:f[5],c:f[6],g:x.g??f[7],a:f[8],v:f[9],x}}
  const h=k=>H(N,id,k),f=h(1)%100<68?1:0,P=f?FE:HO,m=h(4)%100,a=h(6)%31,me=u=="blo"?m<60?["infirmier de bloc","infirmière de bloc"]:["aide-soignant","aide-soignante"]:m<46?["infirmier","infirmière"]:m<90?["aide-soignant","aide-soignante"]:["agent hôtelier","agente hôtelière"];
  return{id,pn:P[(id*11+(N.gs||0))%P.length],nm:NO[(id*7+(N.gs||0))%NO.length],f,u,me:me[f],t:TK[h(5)%TK.length],c:h(7)%100<28?null:CK2[h(8)%4],g:x.g??(x.neuf?0:a>20?2:a>6?1:0),a:x.neuf?0:a,x,
    v:[["#f0c9a8","#e8b28c","#c98d63","#8a5a3c"][h(9)%4],(f?["carre","queue","chignon","long","afro","tresses","court"]:["court","ras","barbe","afro","court","barbe"])[h(10)%(f?7:6)],["#1e1512","#3a2418","#6b3f22","#b5651d","#9b9b95","#d2d1cc"][a>22?4+h(11)%2:h(11)%4],"#fff",{urg:"#c22d25",med:"#23479a",ger:"#f0b91e",blo:"#197754"}[u]||"#fff",["","badge","montre","stetho","lunettes","","sac"][h(12)%7]]}}
/* l'humeur d'un agent : le climat, la fatigue de son service, son caractère, et ce que vous avez fait pour lui */
const humeur=(N,p)=>{const q=N.U[p.u]||{us:50};return Math.round(bn(54+(N.x.E-50)*.45-(q.us-50)*.45+(typeof p.id=="string"?6:H(N,p.id,13)%31-15)+(p.x.h||0)-(p.t=="ambitieux"&&!p.x.pr?10:0)+(p.t=="fidele"?8:0)+(p.c?(N.cp[p.c]-50)*.2:0)))};
const poste=(N,id)=>Object.keys(PO).find(k=>N.po[k]===id);
function init(N,r){N.gs=1+Math.floor(r()*9e5);N.gid=0;N.gens={urg:[],med:[],ger:[],blo:[]};N.gx={};N.po={};N.cp={heures:46,anciens:52,modernes:48,comptes:50};for(const k in FX)if(!(N.hop>1&&(N.agv||[]).includes(k)))N.gens[FX[k][3]].push(k);aligne(N);
  const bon=(u,no)=>{const L=N.gens[u].filter(i=>typeof i=="number"&&!no.includes(i));return L.sort((a,b)=>fiche(N,b).g-fiche(N,a).g||H(N,a,20)-H(N,b,20))[0]};const pris=[];for(const k in PO){const i=bon(PO[k][1]||(k=="plan"?"med":"ger"),pris);pris.push(i);N.po[k]=i}}
/* autant de fiches que d'agents dans le modèle */
function aligne(N){const s=[];for(const u of UK){const n=Math.max(1,Math.round(N.U[u].o)),L=N.gens[u];while(L.length<n){const id=++N.gid;L.push(id);if(N.gsv)N.gx[id]={neuf:1}}
  while(L.length>n){const c=[...L].filter(i=>typeof i=="number"&&!poste(N,i));if(!c.length)break;const i=c.sort((a,b)=>(N.gx[b]?.va||0)-(N.gx[a]?.va||0)||humeur(N,fiche(N,a))-humeur(N,fiche(N,b)))[0];L.splice(L.indexOf(i),1);const f=fiche(N,i);s.push(f.pn+" "+f.nm);delete N.gx[i]}}N.gsv=1;return s}
/* qui veut partir : les plus mécontents du service, jamais les fidèles ni ceux qui ont une histoire */
function volontaires(N,u,n){const L=N.gens[u].filter(i=>typeof i=="number"&&!N.gx[i]?.va).map(i=>fiche(N,i)).filter(p=>p.t!="fidele").sort((a,b)=>humeur(N,a)-humeur(N,b)).slice(0,n).map(p=>p.id);for(const i of L)(N.gx[i]??={}).va=1;return L}
const effetP=(N,k)=>{const id=N.po[k];if(id==null)return{};const p=fiche(N,id),e=TR[p.t][2],m=.7+.15*p.g,r={};if(k=="plan"){r.dette=Math.round(({organise:-480,tyran:-340,econome:-260,dormeur:300,superst:60,bavard:-40}[p.t]??-140)*m);return r}if(k=="form"){r.fid={doux:3,soigneux:3,drole:2,fidele:2,dormeur:-1,tyran:-2,casse:-1}[p.t]??1;return r}for(const z in e)r[z]=Math.round(e[z]*(e[z]>0==(z!="us"&&z!="dette")?m*.65:m)*10)/10;return r};
/* l'effet qu'aurait cet agent à ce poste */
const essaiP=(N,k,id)=>{const a=N.po[k];N.po[k]=id;const e=effetP(N,k);N.po[k]=a;return e};
/* certains épisodes font partir l'agent, ou lui donnent un poste */
const PART={gwen4:[0,1],gwen5:[1],dylan4:[0],edmond4:[0,1],fabrice5:[1],hortense2:[2],gaspard4:[1]},NOM={gwen2:[0,"form"],fabrice5:[0,"form"],moussa4:[1,"cm"]};
function suite(N,id,i){if(!N.gens)return;const k=id.slice(0,-1),u=svc(N,k);if(PART[id]?.includes(i)&&u){N.gens[u]=N.gens[u].filter(z=>z!=k);for(const p in N.po)if(N.po[p]===k)N.po[p]=null}
  if(NOM[id]?.[0]==i)N.po[NOM[id][1]]=k;aligne(N)}
const camp=(N,c,n)=>{if(!c||!N.cp)return;N.cp[c]=bn(N.cp[c]+n)};
/* une fois par mois : les cadres agissent, les camps jugent */
function mois(N,nt){if(!N.gens)return;const aj=(k,v,c)=>{if(k=="k")N.k+=v;else if(k=="dette")N.dette=Math.max(0,N.dette+v);else{N.x[k]=bn(N.x[k]+v);nt(N,k,c,v)}};
  for(const k in PO){const e=effetP(N,k),u=PO[k][1];for(const z in e)if(z=="us")N.U[u].us=bn(N.U[u].us+e[z]*.6,5);else if(z=="fid"){for(const v of UK)N.U[v].fid=bn(N.U[v].fid+e[z]*.002,.7,2)}else aj(z,e[z],"cadres")}
  const pj=N.pjn||0;N.pjn=0;
  if(N.k0c!=null){camp(N,"comptes",N.k>N.k0c+4?4:N.k<N.k0c-30?-5:0)}N.k0c=N.k;camp(N,"heures",N.hpay?4*N.hpay:N.dette>5500?-4:N.dette<2500?2:-1);N.hpay=0;camp(N,"modernes",pj?5*pj:-3);camp(N,"anciens",pj?-4*pj:2);
  for(const c of CK2){N.cp[c]+=(50-N.cp[c])*.06;const e=N.cp[c]>=66?CA[c][2]:N.cp[c]<=32?CA[c][3]:null;if(e)for(const z in e)aj(z,e[z],"camps")}
  for(const i in N.gx)if(N.gx[i].h)N.gx[i].h*=.9;N.pro1=0}
const COP=4,peutProm=(N,id)=>{const p=fiche(N,id);return p.g<3&&(N.pro1||0)<2&&N.k>=COP+4};
function promeut(N,id,nt){if(!peutProm(N,id))return 0;const p=fiche(N,id);N.pro1=(N.pro1||0)+1;N.k-=COP;(N.per??={}).k=(N.per.k||0)-.3;const x=(N.gx[id]??={});x.g=p.g+1;x.pr=1;x.h=(x.h||0)+30;const q=N.U[p.u];q.fid=bn(q.fid+.02,.7,2);N.x.E=bn(N.x.E+1);nt(N,"E","cadres",1);if(p.c){camp(N,p.c,5);camp(N,CA[p.c][4],-3)}
  if(x.va&&N.int){const i=N.int.find(z=>z.p?.includes(id));if(i&&i.r!="retraite"){i.p=i.p.filter(z=>z!=id);i.n--;x.va=0;N.ret=(N.ret||0)+1;if(!i.n)N.int=N.int.filter(z=>z!=i)}}return 1}
const peutNom=(N,k,id)=>{const p=fiche(N,id);return N.po[k]!==id&&!poste(N,id)&&N.jet>=1&&p.g>=1&&(!PO[k][1]||PO[k][1]==p.u)};
function nomme(N,k,id,nt){if(!peutNom(N,k,id))return 0;N.jet--;const v=N.po[k];if(v!=null){const a=fiche(N,v);(N.gx[v]??={}).h=(N.gx[v].h||0)-30;camp(N,a.c,-6)}N.po[k]=id;const p=fiche(N,id);(N.gx[id]??={}).h=(N.gx[id].h||0)+20;if(p.c){camp(N,p.c,10);camp(N,CA[p.c][4],-6)}return 1}
const nbC=(N,c)=>UK.reduce((s,u)=>s+N.gens[u].filter(i=>fiche(N,i).c==c).length,0);
return{svc,essaiP,suite,UK,TR,CA,CK2,PO,GR,FX,fiche,humeur,poste,init,aligne,volontaires,effetP,camp,mois,peutProm,promeut,peutNom,nomme,nbC,COP}})();
