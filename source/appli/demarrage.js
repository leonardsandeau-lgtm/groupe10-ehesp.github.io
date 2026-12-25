/* Deviner les choix d'un ami, à partir du code qu'il a envoyé */
function devine(k){
  const a=E[k],n=esc(a.n),oui=melange(a.l.filter(i=>ID[i]),Math.random).slice(0,5),non=melange(rang26.filter(p=>!a.l.includes(p.id)),Math.random);let i=0,s=0;const D=$("fiche");
  const pose=()=>{if(i==oui.length){D.innerHTML=`<div class="dt" style="min-height:100%"><button class="bt" data-x>Fermer</button><h2 style="font-size:64px">${s} sur ${oui.length}</h2><p style="font-size:20px">${s==oui.length?`Vous lisez dans les pensées de ${n}.`:s>=oui.length*.6?`Vous connaissez bien ${n}.`:`${n} vous réserve des surprises.`}</p></div>`;D.querySelector("[data-x]").onclick=()=>D.close();return}
    const v=ID[oui[i]],f=non[i],g=Math.random()<.5,X=g?[v,f]:[f,v];
    D.innerHTML=`<div class="page" style="padding:calc(8px + var(--ht)) 8px 8px;min-height:100%;display:flex;flex-direction:column;gap:8px"><div class="rang" style="grid-template-columns:auto 1fr"><button class="bt gris" data-x>Fermer</button><output>${i+1} sur ${oui.length}</output></div><h1 style="font-size:28px">${n} prendrait lequel&nbsp;?</h1>${X.map((p,j)=>`<button class="tuile" style="${teint(p.f)}" data-v="${p==v?1:0}"><strong>${esc(p.i)}</strong><span>${esc(p.e)}</span><span>${esc(p.v)}, ${esc(p.n)}</span></button>`).join("")}<p role="status" id="dmsg" style="min-height:26px;font-weight:700;margin:0"></p></div>`;
    D.querySelector("[data-x]").onclick=()=>D.close();let fait=false;
    D.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{if(fait){return}fait=true;const ok=b.dataset.v=="1";s+=ok;D.querySelectorAll("[data-v='0']").forEach(x=>x.style.opacity=.3);$("dmsg").textContent=ok?"Bien vu.":"Raté : c'était l'autre.";setTimeout(()=>{if(D.open){i++;pose()}},1300)})};
  D.onclose=null;pose();if(!D.open)D.showModal();D.scrollTop=0;
}

const VUES={duels:vDuels,postes:vPostes,garde:vGarde,annee:()=>A1.ouvre(),reel:vReel,profil:vProfil,parcours:vParcours};
function rendu(){
  const neuf=!E.reglages?.dit,h=location.hash.slice(1),v=VUES[h]?h:"duels";
  $("debut").hidden=!(neuf&&v=="duels");
  for(const k in VUES){$(k).hidden=k!=v||(neuf&&k=="duels");document.querySelector(`nav a[href="#${k}"]`).toggleAttribute("aria-current",k==v)}
  if(neuf&&v=="duels")vDebut();else VUES[v]();
}
addEventListener("keydown",e=>{if($("duels").hidden||$("fiche").open||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||e.metaKey||e.ctrlKey||e.altKey)return;const k={ArrowLeft:1,ArrowRight:0,ArrowDown:.5}[e.key];if(k!=null){e.preventDefault();tranche(k)}else if(e.key=="Backspace"&&!$("undo").disabled)$("undo").click()});
addEventListener("hashchange",()=>{rendu();scrollTo(0,0)});
try{Object.assign(E,JSON.parse(localStorage.getItem("premier-poste")||"{}"))}catch{}
A1.init();calcule();rendu();
$("inst").hidden=!/iPhone|iPad/.test(navigator.userAgent)||navigator.standalone===true;
navigator.storage?.persist?.().catch(()=>{});
if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).catch(()=>{});
// Version : affichée dans Parcours, vérifiée à l'ouverture et à chaque retour dans l'appli
const VERSION="{{version}}";$("version").textContent="Version "+VERSION+".";
const verifie=async()=>{try{const t=await(await fetch("sw.js?"+Date.now(),{cache:"no-store"})).text(),m=t.match(/C=P\+"([0-9a-f]{8})"/);if(m)$("neuve").hidden=m[1]==VERSION}catch{}};
$("neuve").onclick=()=>location.reload();
document.addEventListener("visibilitychange",()=>{if(!document.hidden)verifie()});verifie();
}
