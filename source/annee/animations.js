let lent=0;
/* ---------- la vie autour des projets */
const NSV="http://www.w3.org/2000/svg",PEAU=["#c98d63","#f0c9a8","#8a5a3c","#e8b28c"],au=l=>l[Math.random()*l.length|0];
/* un passant : t tenue, s ce qu'il porte, e enfant, c chapeau, v gilet */
const passant=(o={})=>{const k=o.e?.62:1;return`<g transform="scale(${k})">${ovale(0,0,7,3,"#262624",'opacity=".2"')}<g class="j1">${dr(-4,-7,3.4,7,"#17264f")}</g><g class="j2">${dr(.8,-7,3.4,7,"#17264f")}</g>${dp("M-5.5-6V-13Q0-17 5.5-13V-6z",o.t||au(["#c22d25","#23479a","#f0b91e","#6a3f9c","#fff"]))}${o.v?dr(-5.5,-11,11,3.4,o.v):""}${dc(0,-19,5,au(PEAU))}${dp("M-5.2-19C-5.6-26 5.6-26 5.2-19 2-22-2-22-5.2-19z",o.h||au(["#1e1512","#6b3f22","#9b9b95","#b5651d"]))}${o.c?dp("M-6.4-20.5Q0-29 6.4-20.5z",o.c):""}${o.s?dr(6,-8,8,7,o.s):""}</g>`};
const velo=()=>`${ovale(0,1,11,3,"#262624",'opacity=".2"')}${dc(-7,-3,4.4,"none",'stroke="#262624" stroke-width="1.8"')}${dc(7,-3,4.4,"none",'stroke="#262624" stroke-width="1.8"')}${dl("M-7-3L-2-10H5L7-3M-2-10L1-3","#c22d25",1.8)}${dp("M-5-10V-18Q0-22 5-17L7-11H3z",au(["#197754","#23479a","#fff"]))}${dc(1,-23,4.6,au(PEAU))}${dp("M-4-24Q1-32 6-24z","#f0b91e")}`;
/* par où l'on passe pour rejoindre chaque terrain : u depuis le service voisin, g depuis la rue, c le calque qui garde l'ordre des plans */
const CHE=[{c:"mi",u:[[3.5,7.7],[-3.3,7.1]],g:[[-6.8,8.7],[-3.3,7.1]]},{c:"ar",u:[[7.4,7.2],[7.4,-.4],[4.2,-.4]],g:[[8.7,-6.8],[8.7,-.4],[4.2,-.4]]},{c:"ar",u:[[10.1,7.2],[10.1,-.4],[14,-.4]],g:[[8.7,-6.8],[8.7,-.4],[14,-.4]]},{c:"mi",u:[[14,7.8],[20.9,7.4]],g:[[24.4,8.8],[20.9,7.3]]},{c:"rue",u:[[3.5,18.2],[-3.3,17.8]],g:[[-6.7,10],[-6.4,17.8],[-3.3,17.8]]},{c:"ev",u:[[7.2,18.3],[7.2,24],[4,24]],g:[[8.8,24.4],[4,24]]},{c:"ev",u:[[14,18.2],[20.9,18]],g:[[24.4,9],[24.1,18],[20.9,18]]},{c:"ev",u:[[11.2,18.3],[11.2,24],[14,24]],g:[[8.8,24.4],[14,24]]}];
const PORTE={med:[3.5,7.8],urg:[14,7.8],ger:[3.5,18.3],blo:[14,18.3]};
/* fait suivre un chemin à un dessin, à vitesse constante */
function suit(html,pts,o={}){const g=q1(`[data-${o.c||"rue"}]`);if(!g||calmeA()||g.childElementCount>(lent?7:16))return;const P=pts.map(p=>I(...p)),D=P.map((p,i)=>i?Math.hypot(p[0]-P[i-1][0],p[1]-P[i-1][1]):0),L=D.reduce((a,b)=>a+b,0)||1;let s=0;const e=document.createElementNS(NSV,"g");e.innerHTML=html;e.style.opacity=0;g.append(e);
  const a=e.animate(P.map((p,i)=>{s+=D[i];return{transform:`translate(${p[0]}px,${p[1]}px)`,opacity:1,offset:s/L}}),{duration:L*(o.v||24)/(vit>1?2:1),delay:o.d||0,easing:"linear"});a.onfinish=()=>e.remove()}
const terr=id=>N.PJ[id]?.pl,actif=id=>M.on(N,id),envers=a=>[...a].reverse();
const TENUE={urg:"#fff",med:"#fff",ger:"#fff",blo:"#4fae88"};
const vers=(id,qui,sens,n=1)=>{const t=CHE[terr(id)],p=t[qui];for(let i=0;i<n;i++)suit(passant(qui=="u"?{t:"#fff"}:{}),sens>0?p:envers(p),{c:t.c,d:i*520})};
/* chaque huit heures, ce que les projets changent se voit */
function vieP(h=0){const sem=1;
  if(actif("self")&&h==2)vers("self","u",1,3);if(actif("self")&&h==0)vers("self","u",-1,2);
  if(actif("repos"))vers("repos","u",Math.random()<.5?1:-1,h==2?2:1);
  if(actif("creche")&&sem&&h<2){const t=CHE[terr("creche")],p=h?envers(t.g):t.g;for(let i=0;i<2;i++)suit(passant()+`<g transform="translate(11 3)">${passant({e:1,s:"#f0b91e"})}</g>`,p,{c:t.c,d:i*750,v:30})}
  if(actif("sortie")&&h<2){const t=CHE[terr("sortie")];suit(passant({s:"#8a4b12"}),t.u,{c:t.c});suit(voiture(0,0,"#f0b91e",1),envers(t.g),{c:t.c,d:1300,v:15})}
  if(actif("loge")&&h!=1){const t=CHE[terr("loge")];for(let i=0;i<2;i++)suit(velo(),h==0?envers(t.u):t.u,{c:t.c,d:i*600,v:15})}
  if(actif("garde")){const t=CHE[terr("garde")];suit(passant({t:"#17264f",v:"#f0b91e",c:"#17264f"}),[...t.u,...envers(t.u)],{c:t.c,v:30})}
  if(actif("jour")&&sem&&h<2){const t=CHE[terr("jour")];for(let i=0;i<3;i++)suit(passant({s:h?"#4fae88":""}),h?envers(t.g):t.g,{c:t.c,d:i*560})}
  // la relève : trois par jour, deux seulement avec les journées de 12 heures
  if(!actif("douze")||h!=1){const u=UK[Math.random()*4|0],n=actif("douze")?3:2,g=[8.8,24.4],p=PORTE[u],m=u=="ger"?[[7.6,18.3]]:u=="blo"?[[9.9,18.3]]:u=="med"?[[8.4,8.6]]:[[9.2,8.6]];for(let i=0;i<n;i++){suit(passant({t:TENUE[u]}),[g,...m,p],{d:i*380});suit(passant({t:TENUE[u]}),[p,...m,g],{d:900+i*380,v:actif("douze")?40:24})}}
  // le pool, en orange, va où il manque du monde
  if(actif("pool")){M.presents(N);const c=JSON.stringify(N.poolou);if(c!=poolC){const av=poolC?JSON.parse(poolC):{};poolC=c;const de=UK.filter(u=>(av[u]||0)>(N.poolou[u]||0)),a=UK.filter(u=>(N.poolou[u]||0)>(av[u]||0));a.forEach((u,i)=>{const d=de[i%Math.max(1,de.length)];for(let z=0;z<2;z++)suit(passant({t:"#e0752d",c:"#e0752d"}),[d?PORTE[d]:[8.8,24.4],[8.75,8.75],PORTE[u]],{d:z*420,v:17})})}}
  if(actif("tuteur")&&h==0){const u=au(UK),p=PORTE[u];suit(passant({t:"#fff",v:"#197754"})+`<g transform="translate(13 5)">${passant({t:"#7fb2d9",s:"#f0b91e"})}</g>`,[[8.8,24.4],[8.75,8.75],p],{v:32})}
  if(actif("ecole")&&h==1&&sem){const p=PORTE[au(UK)];for(let i=0;i<4;i++)suit(passant(i?{t:"#7fb2d9",s:"#fff"}:{t:"#197754"}),[[8.8,24.4],[8.75,8.75],p],{d:i*330})}
  if(actif("retour")&&h==0){const u=[...UK].sort((a,b)=>N.U[b].a-N.U[a].a)[0],p=PORTE[u];suit(passant({t:"#9c9b95",s:"#c22d25"}),[[8.8,24.4],[8.75,8.75],p],{v:28});setTimeout(()=>ecr=="passe"&&flotte(u,"Bon retour","#197754"),2600)}
  if(actif("prime")&&h==2)UK.forEach((u,i)=>setTimeout(()=>ecr=="passe"&&piece1(u),i*230));
  if(actif("codage")&&h==0&&sem)["med","ger","blo"].forEach((u,i)=>dossier1(u,i*260));
  if(actif("plan")&&h==0)for(let i=0;i<2;i++)suit(passant({t:"#fff"}),[PORTE[au(UK)],[10.9,9.4],[10.9,9.4]],{d:i*500})}
let poolC="";
const tombe=(html,u,z0,z1,d,dur)=>{const g=q1("[data-ev]");if(!g||calmeA())return;const[a,b]=I(POS[u][0]+3.5,POS[u][1]+5.2,HAU(u)),e=document.createElementNS(NSV,"g");e.innerHTML=html;e.style.opacity=0;g.append(e);e.animate([{transform:`translate(${a}px,${b+z0}px)`,opacity:0},{opacity:1,offset:.2},{transform:`translate(${a}px,${b+z1}px)`,opacity:1,offset:.85},{transform:`translate(${a}px,${b+z1}px)`,opacity:0}],{duration:dur,delay:d,easing:"ease-in"}).onfinish=()=>e.remove()};
const piece1=u=>tombe(dc(0,0,10,"#f0b91e",'stroke="#262624" stroke-width="2.4"')+dl("M3-4Q-5-7-5 0T3 4M-7-1.4H1M-7 1.6H1","#262624",1.6),u,-70,-8,0,1100);
function dossier1(u,d){const g=q1("[data-ev]");if(!g||calmeA())return;const A=I(POS[u][0]+3.5,POS[u][1]+3.5,HAU(u)),B=I(6.3,.8,HAU("med")+2),e=document.createElementNS(NSV,"g");e.innerHTML=dr(-9,-7,18,14,"#fff",'stroke="#262624" stroke-width="2"')+dr(-9,-10,9,4,"#f0b91e")+dl("M-5-2H5M-5 2H3","#23479a",2);e.style.opacity=0;g.append(e);e.animate([{transform:`translate(${A[0]}px,${A[1]}px) scale(.4)`,opacity:1},{transform:`translate(${(A[0]+B[0])/2}px,${Math.min(A[1],B[1])-60}px) rotate(-14deg)`,opacity:1},{transform:`translate(${B[0]}px,${B[1]}px) scale(.35)`,opacity:1}],{duration:1500/(vit>1?1.6:1),delay:d,easing:"ease-in-out"}).onfinish=()=>e.remove()}
/* les projets sans bâtiment laissent aussi une trace fixe */
function traces(){let s="";
  if(actif("plan")){const[a,b]=I(10.7,9.1);s+=dl(`M${a-15} ${b}v-34M${a+15} ${b}v-34`,"#6b3a0d",3)+dr(a-20,b-38,40,24,"#fff",'stroke="#262624" stroke-width="2"')+rep(15,i=>dr(a-17+(i%5)*7,b-35+(i/5|0)*6.6,5.6,5,["#23479a","#f0b91e","#d2d1cc","#197754","#d2d1cc"][(i*3)%5]))}
  if(actif("maq"))UK.forEach(u=>{const[x,y]=PORTE[u],[a,b]=I(x+2.2,y+.1);s+=dl(`M${a} ${b}v-14`,"#262624",2.4)+dr(a-13,b-31,26,18,"#23479a",'stroke="#fff" stroke-width="2"')+`<text data-mq="${u}" x="${a}" y="${b-17}" text-anchor="middle" fill="#fff" class="mq">${Math.ceil(M.besoin(N,u))}</text>`});
  return s}
const ondes=u=>{if(!actif("logi"))return"";const[a,b]=I(POS[u][0]+.6,POS[u][1]+5.6,HAU(u));return dl(`M${a} ${b}v-13`,"#262624",2.4)+dc(a,b-14,3,"#3566cc")+rep(3,i=>`<path d="M${a-5-i*5} ${b-18-i*4}Q${a} ${b-25-i*7} ${a+5+i*5} ${b-18-i*4}" fill="none" stroke="#3566cc" stroke-width="2.4" class="a1ond" style="animation-delay:${i*.3}s"/>`)};
/* ce qui bouge en permanence devant les bâtiments */
const animP={repos:(x,y)=>{const[a,b]=I(x+3.3,y+5.3);return dl(`M${a-20} ${b}v-20M${a+20} ${b}v-20`,"#6b3a0d",3)+`<g class="a1ham" style="transform-origin:${a}px ${b-20}px"><path d="M${a-20} ${b-19}Q${a} ${b+3} ${a+20} ${b-19}Q${a} ${b-5} ${a-20} ${b-19}z" fill="#c22d25"/>${dc(a-9,b-14,4.4,"#c98d63")}${dr(a-5,b-14,14,4,"#fff")}</g>`+rep(3,i=>`<text x="${a-8}" y="${b-22}" class="a1zz" style="animation-delay:${-i*.9}s">z</text>`)},
self:(x,y)=>{const[a,b]=I(x+3.9,y+.8,2.1);return rep(3,i=>dc(a,b,4+i*2,"#fff",`class="a1fumT" style="animation-delay:${-i*1.1}s"`))+(()=>{const[c,d]=I(x+1,y+5.4);return`<g transform="translate(${c+13} ${d+3})">${passant({t:"#fff",c:"#fff"})}</g>`})()},
sortie:(x,y)=>{const[a,b]=I(x+4.6,y+5.1);return dl(`M${a} ${b}v-30`,"#55554f",2.6)+dr(a-9,b-38,18,13,"#f0b91e")+dl(`M${a-4} ${b-31.5}h8`,"#262624",2.4)+`<g class="a1att" transform="translate(${a-13} ${b+4})">${passant({t:"#6a3f9c",s:"#8a4b12",h:"#d2d1cc"})}</g>`}};
/* le chantier monte jour après jour */
function chantier(){for(const id in N.PJ){const p=N.PJ[id];if(p.ok||p.pl==null)continue;const g=q1(`[data-ch="${id}"]`);if(g){const[,x,y]=M.TER[p.pl];g.innerHTML=murs(id,x,y)}}}
const avance=id=>bn((N.w-N.PJ[id].w+N.t/21)/M.PJ[id][3],.08,1),murs=(id,x,y)=>{const f=avance(id),H=(id=="loge"?3.2:1.7)*f;return boite(x,y,4.6,4.6,H,"#9c9b95")+rep(3,i=>dl("M"+I(x+.8+i*1.5,y+4.6,0).map(v=>v.toFixed(1)).join(" ")+"L"+I(x+.8+i*1.5,y+4.6,H+.7).map(v=>v.toFixed(1)).join(" "),"#f0b91e",2.4))+dl("M"+I(x,y+4.6,H*.6).map(v=>v.toFixed(1)).join(" ")+"L"+I(x+4.6,y+4.6,H*.6).map(v=>v.toFixed(1)).join(" "),"#f0b91e",2.4)};
const ouvriers=(x,y)=>rep(2,i=>{const[a,b]=I(x+1.2+i*2.1,y+5.3);return`<g transform="translate(${a} ${b})">${passant({t:"#e0752d",c:"#f0b91e",v:"#f0b91e"})}<g class="a1mar" style="animation-delay:${-i*.3}s"><path d="M5-11L12-17" stroke="#6b3a0d" stroke-width="2.4"/><path d="M9-20l6 5" stroke="#262624" stroke-width="4"/></g></g>`});
/* ---------- l'inauguration : foule, ruban, confettis, puis le service voisin réagit */
const SIGNE={med10:"Dix lits de plus. Il faut maintenant trouver les neuf soignants.",ger8:"Huit lits de plus. Les brancards des urgences se vident.",salle:"Une salle de plus. Le docteur Roche a coupé le ruban avec un bistouri.",uhcd:"Huit lits pour 24 heures, juste derrière les urgences.",had:"Les infirmières partent en voiture. Le malade reste chez lui.",repos:"Le service voisin récupère plus vite.",self:"La nuit, les équipes traversent pour manger chaud.",creche:"Regardez les parents, à 6 heures.",loge:"Les nouveaux habitent sur place et viennent à vélo.",sortie:"Les malades attendent leur taxi ici. Les lits se libèrent.",garde:"Un agent de sécurité fait sa ronde.",jour:"On arrive le matin, on repart le soir.",pool:"Les agents en orange vont où il manque du monde. Leurs fenêtres aussi.",plan:"Le tableau est au carrefour. On vient y lire son mois.",douze:"Deux relèves par jour au lieu de trois. Elles repartent lentement.",maq:"Devant chaque service, un panneau dit combien d'agents il faut.",ecole:"Les élèves en bleu clair suivent leur formatrice.",tuteur:"Un gilet vert accompagne chaque recrue.",retour:"Quelqu'un attend ceux qui reviennent d'arrêt.",logi:"Les ondes bleues : les plannings et la paie se parlent.",prime:"Une pièce tombe sur chaque toit, la nuit.",codage:"Les dossiers partent chaque matin vers le DIM, en médecine."};
let ina=null,vise=null;
function finIna(){if(!ina)return;clearTimeout(ina.m);const s=ina.suite;ina=null;q1(".a1ina")?.remove();q1("[data-fete]")?.remove();vise=null;zo=1;if(ecr!="passe")return;taille();s?.()}
function inaugure(id,suite){
  if(ecr!="passe"||!N.PJ[id])return suite?.();carte1();
  const pl=N.PJ[id].pl,lieu=pl!=null,t=lieu?M.TER[pl]:null,che=lieu?CHE[pl]:null,P=lieu?che.u[che.u.length-1]:[8.75,19.4],vo=lieu?t[0]:null;
  ina={suite,m:0};if(!calmeA()){{const[m,n]=I(...P);vise=[lieu?(m+I(t[1]+2.3,t[2]+2.3)[0])/2:m,n+(innerWidth>999?-10:26)]}zo=1.7;taille()}
  const[a,b]=I(...P),top=q1("[data-ev]"),fond=q1(`[data-${lieu?che.c:"ev"}]`),e=document.createElementNS(NSV,"g");e.setAttribute("data-fete","");
  const C=["#c22d25","#23479a","#f0b91e","#197754","#f2a7c0"],[x,y]=lieu?I(t[1]+2.3,t[2]+2.3,2.6):[a,b-40];
  e.innerHTML=`<g transform="translate(${a} ${b})">${rep(7,i=>`<g class="a1fou" style="--x:${(i-3)*17}px;--y:${10+(i%2)*8}px;animation-delay:${i*.09}s">${passant(i==3?{t:"#262624",s:"#c22d25"}:{t:i%3?undefined:"#fff"})}</g>`)}${dl("M-32 0v-19M32 0v-19","#f0b91e",4)}<path class="a1ru1" d="M-32-15H0" stroke="#c22d25" stroke-width="6"/><path class="a1ru2" d="M32-15H0" stroke="#c22d25" stroke-width="6"/></g>${rep(26,i=>`<g transform="translate(${x} ${y})"><rect class="a1con" x="-3" y="-4" width="6" height="8" fill="${C[i%5]}" style="--x:${((i*37)%170)-85}px;--h:${-46-(i*23)%60}px;animation-delay:${1.25+(i%6)*.06}s"/></g>`)}`;
  if(!calmeA())(lieu&&che.c!="ar"?top:top||fond).append(e);
  const d=document.createElement("button");d.className="a1ina";d.dataset.g="fete";d.innerHTML=`<strong>${M.PJ[id][0]}</strong><span>${h(SIGNE[id])}</span>`;q1(".a1vue").append(d);bruit("bien");
  setTimeout(()=>{if(!ina)return;bruit("fin");(vo?[vo]:UK).forEach(u=>{q1(`[data-v="${u}"]`)?.animate([{translate:"0 0"},{translate:"0 -18px"},{translate:"0 0"},{translate:"0 -9px"},{translate:"0 0"}],{duration:900});if(vo)flotte(u,"Merci","#197754")})},1500);
  ina.m=setTimeout(()=>finIna(),calmeA()?3500:4800)}

