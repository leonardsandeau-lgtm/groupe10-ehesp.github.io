// Photographie une quarantaine d'écrans dans un état figé. Avec un dossier en argument, compare image par image.
const{ouvre,attend,CAP}=require("./outil.cjs"),fs=require("fs"),path=require("path"),cr=require("crypto");const ref=process.argv[2];
(async()=>{const sortie=[];for(const[W,H]of[[390,844],[1440,900]]){const o=await ouvre({W,H,fige:true}),{g,a1}=o;let n=0;
  const ph=async t=>{await attend(250);const f=`a${W}_${String(n++).padStart(2,"0")}_${t}`;const l=await o.large();if(l>0)console.log("DÉBORDE",f,l);await o.photo(f);sortie.push(f)};
  await o.va("#duels");await ph("duels");for(const h of["postes","garde","reel","profil","parcours"]){await g.evaluate(h=>location.hash=h,h);await attend(300);await ph(h)}
  await g.evaluate(()=>location.hash="#annee");await attend(300);await ph("annee");await a1("[data-a=libre]");await ph("hopitaux");await a1('[data-a="dep:bout"]');await ph("styles");await a1('[data-a="sty:parole"]');await ph("situation");
  for(const k of["P","E","D","J","K"]){await a1(`[data-g="jg:${k}"]`);await ph("jauge"+k)}
  for(const k of["ag","pj","bu","al","ca"]){await a1(`[data-g="ong:${k}"]`);await ph("onglet_"+k);if(k=="ca"&&W>999)break}
  await a1('[data-g="ong:ag"]');await a1("[data-g=pourquoi]");await ph("causes");await a1("[data-g=valide]");await a1("[data-g=valide]");await attend(300);await ph("compte");
  for(let i=0;i<5;i++){await g.evaluate(()=>{const q=s=>document.querySelector("#a1 "+s);for(const s of["[data-g=kouvre]","[data-g=kva]","[data-g=kfin]",'[data-g^="rep:"]:not([disabled])',"[data-g=mini]","[data-g=suite]","[data-g=spok]","[data-g=valide]"]){const e=q(s);if(e){e.dispatchEvent(new MouseEvent("click",{bubbles:true}));break}}});await ph("suite"+i)}
  await g.evaluate(()=>localStorage.clear());await o.va("#duels");await g.reload();await attend(300);await g.evaluate(()=>location.hash="#annee");await attend(300);await a1("[data-a=neuf]");await ph("trimestre");
  await g.evaluate(()=>localStorage.clear());await g.reload();await attend(300);await g.evaluate(()=>location.hash="#annee");await attend(300);await a1("[data-a=tuto]");await ph("tutoriel");
  if(o.er.length)console.log(W,[...new Set(o.er)]);await o.fin()}
 let dif=0;if(ref)for(const f of sortie){const h=p=>{try{return cr.createHash("md5").update(fs.readFileSync(p)).digest("hex")}catch{return 0}};if(h(path.join(CAP,f+".png"))!=h(path.join(ref,f+".png"))){dif++;console.log("différent",f)}}
 console.log(sortie.length,"écrans",ref?dif+" différents":"")})()
