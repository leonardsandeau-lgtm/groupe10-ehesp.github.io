/* ---------- l'onglet « Vraie vie » : les fiches, et le retour au jeu là où on l'a laissé */
let vvK=null,vvJeu=0;
const vraiL=k=>VERS[k]?`<a class="a1vv" href="#reel" data-vv="${VERS[k]}">Dans la vraie vie</a>`:"";
document.addEventListener("click",e=>{const b=e.target.closest("[data-vv]");if(!b)return;vvK=b.dataset.vv||null;if(b.closest("#a1"))vvJeu=1;if(location.hash=="#reel"){e.preventDefault();vReel();scrollTo(0,0)}});
function vReel(){const K=Object.keys(VRAI),i=K.indexOf(vvK),enc=c=>c=="#f0b91e"?"#262624":"#fff",ret=vvJeu?`<a class="bt" href="#annee" data-ret>Retourner au jeu</a>`:"",n=$("vv");
  if(i<0)n.innerHTML=`<h1>Dans la vraie vie</h1><p>Ce que le jeu « Année 1 » invente, et ce qui est vrai.</p>${ret}<div class="vvg">${K.map(k=>`<button data-vv="${k}" style="background:${VRAI[k][1]};color:${enc(VRAI[k][1])}">${esc(VRAI[k][0])}</button>`).join("")}</div>`;
  else{const[t,c,j,v,s]=VRAI[vvK],x=K[(i+1)%K.length];n.innerHTML=`<article class="vvf"><h1 style="background:${c};color:${enc(c)}">${esc(t)}</h1><section><h2>Ce qui est vrai</h2>${v.map(p=>`<p>${esc(p)}</p>`).join("")}</section><section class="vvj"><h2>Ce que le jeu invente</h2><p>${esc(j)}</p></section><p class="vvs">Sources : ${s.map(([a,u])=>`<a href="${u}" target="_blank" rel="noopener">${esc(a)}</a>`).join(", ")}. Relevées en décembre 2026.</p>${ret}<button class="bt gris" data-vv="${x}">Fiche suivante</button><button class="bt gris" data-vv="">Toutes les fiches</button></article>`}
  const r=n.querySelector("[data-ret]");if(r)r.onclick=()=>{vvJeu=0;vvK=null}}
