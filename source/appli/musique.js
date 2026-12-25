/* Musique 8 bits originale, jouée note par note par l'appli : mélodie et arpège en onde carrée, basse en triangle, percussions en bruit */
const NOTES={C:0,"C#":1,D:2,"D#":3,E:4,F:5,"F#":6,G:7,"G#":8,A:9,"A#":10,B:11},midi=n=>NOTES[n.slice(0,-1)]+12*(+n.slice(-1)+1),ACC={Am:"A C E",F:"F A C",C:"C E G",G:"G B D",Dm:"D F A","A#":"A# D F",Em:"E G B",A7:"A C# E",Gm:"G A# D","D#":"D# G A#",D:"D F# A","F#m":"F# A C#",E:"E G# B",Cm:"C D# G","G#":"G# C D#",Fm:"F G# C",B7:"B D# F#"};
// Chaque thème : t tempo, s swing, ac huit accords, A et B mélodies (croches), b basse, d batterie (doubles croches : x grosse caisse, s caisse claire, o charleston), a arpège, l couleur du son
const THEMES={
calme:{t:128,s:.16,ac:"Am F C G Am F G Am",A:"A4 - C5 E5 - D5 C5 - A4 - F4 A4 C5 - - - G4 - C5 E5 - G5 E5 - D5 - B4 D5 G4 - - -",B:"A5 - G5 E5 - C5 D5 E5 F5 - E5 C5 - A4 - - B4 D5 G5 - F5 D5 B4 - A4 - - E4 A4 - - -",b:"funk",d:"x.o.s.o.x.x.s.oo",a:"0.2.1.2.",l:"doux"},
urgences:{t:176,s:0,ac:"Dm Dm A# A7 Dm Gm A7 Dm",A:"D5 D5 F5 A5 - F5 D5 - D5 E5 F5 - A5 - D6 - A#5 - F5 D5 - F5 A#5 - A5 - E5 C#5 E5 - A4 -",B:"D6 - A5 F5 D5 F5 A5 - A#5 - G5 D5 G5 A#5 D6 - C#6 - A5 E5 - C#5 E5 A5 D5 - A5 - D5 - - -",b:"galop",d:"x.o.s.oxo.x.s.o.",a:"01210121",l:"vif"},
nuit:{t:126,s:.22,ac:"Em Em Am B7 Em C B7 Em",A:"E5 - - D#5 E5 - G5 - B4 - - - - - - - A4 - C5 E5 - D5 C5 - B4 - - D#5 F#5 - - -",B:"B5 - - A5 G5 - E5 - C5 - E5 G5 - F#5 E5 - D#5 - F#5 B5 - A5 F#5 - E5 - - B4 E4 - - -",b:"walk",d:"x..o..x.s..o..o.",a:"..1...2.",l:"feutre"},
evasion:{t:152,s:.08,ac:"Em Em C B7 Em Am B7 Em",A:"E4 - E4 G4 - G4 F#4 - E4 - E4 A#4 - A#4 A4 - C5 - C5 E5 - E5 D5 - B4 - D#5 F#5 - A5 - -",B:"B5 - G5 - E5 - G5 - C6 - A5 - E5 - A5 - F#5 G5 F#5 D#5 B4 - D#5 - E5 - - - - - - -",b:"espion",d:"x.oos.o.x.oos.oo",a:".0.1.2.1",l:"vif"},
pediatrie:{t:144,s:.12,ac:"C Am F G C Em F C",A:"G5 E5 C5 E5 G5 - C6 - A5 E5 C5 E5 A5 - - - F5 A5 C6 A5 F5 - A5 - G5 D5 B4 D5 G5 - - -",B:"E6 - C6 G5 - G5 A5 B5 B5 - G5 E5 - - - - A5 C6 A5 F5 - F5 G5 A5 G5 - E5 - C5 - - -",b:"polka",d:"x...s.o.x...s.oo",a:"0212.212",l:"boite"},
moniteurs:{t:132,s:0,ac:"Gm D# A# D Gm D# D Gm",A:"G5 - G5 - D5 F5 G5 - A#5 - G5 D#5 - G5 - - F5 - D5 A#4 - D5 F5 - F#5 - D5 A4 D5 - - -",B:"D6 - A#5 G5 - A#5 D6 - D#6 - A#5 G5 - A#5 G5 - A5 - F#5 D5 F#5 A5 C6 - A#5 - G5 - G5 - - -",b:"disco",d:"x.o.x.osx.o.xsos",a:".0.2.1.2",l:"vif"},
eau:{t:132,s:.05,ac:"F#m D A7 E F#m D E F#m",A:"C#5 - - F#5 - A5 G#5 - F#5 - - D5 - F#5 - - E5 - - C#5 - E5 A5 - G#5 - - E5 - B4 - -",B:"C#6 - - A5 - F#5 A5 - B5 - - A5 - F#5 D5 - E5 - G#5 B5 - G#5 E5 - F#5 - - C#5 F#4 - - -",b:"bossa",d:"x..xo.x.x..xs.o.",a:"0.12.01.",l:"doux"},
hiver:{t:118,s:.18,ac:"Dm A# F C Gm Dm A7 Dm",A:"D5 - F5 A5 - F5 E5 D5 D5 - A#4 D5 F5 - D5 - C5 - F5 A5 - G5 F5 - G5 - E5 - C5 D5 E5 -",B:"A#5 - G5 D5 - G5 A#5 - A5 - F5 D5 - E5 F5 - E5 - C#5 E5 A5 - G5 E5 D5 - - F5 D5 - - -",b:"walk",d:"x..o..xos..o..o.",a:"0..1.2..",l:"feutre"},
printemps:{t:138,s:.1,ac:"G D Em C G C D G",A:"B4 D5 G5 - D5 B4 G4 - A4 D5 F#5 - A5 - F#5 D5 G5 - E5 B4 - E5 G5 - E5 C5 G4 C5 E5 - D5 C5",B:"D6 - B5 G5 - A5 B5 - C6 - G5 E5 - G5 C6 - A5 F#5 D5 F#5 A5 - C6 A5 G5 - - D5 G5 - - -",b:"polka",d:"x.o.s.oox.x.s.oo",a:"0.2.1.2.",l:"boite"},
ete:{t:124,s:.06,ac:"C Am Dm G Em Am Dm G",A:"E5 - G5 - - E5 C5 - C5 - E5 - - D5 C5 A4 F5 - - A5 - F5 D5 - B4 - D5 G5 - - F5 D5",B:"G5 - B5 - G5 - E5 - A5 - E5 C5 - E5 A5 - F5 - A5 D6 - A5 F5 - G5 - D5 B4 D5 - - -",b:"bossa",d:"x..xo.x.x..xo.s.",a:"0.12.01.",l:"doux"},
automne:{t:134,s:.18,ac:"Am Dm G C F Dm E Am",A:"A4 C5 E5 - C5 - A4 - D5 F5 A5 - F5 - D5 - G5 - D5 B4 - D5 G5 - E5 - G5 - C5 - - -",B:"A5 - F5 C5 - F5 A5 - F5 A5 D6 - A5 F5 - D5 E5 - G#5 B5 - G#5 E5 - A5 - E5 C5 A4 - - -",b:"disco",d:"x.o.s.o.x.xos.oo",a:".0.2.1.2",l:"vif"},
crise:{t:166,s:0,ac:"Cm Cm G# G Fm Cm G Cm",A:"C5 C5 D#5 C5 G5 - D#5 C5 C5 D#5 G5 - C6 - G5 D#5 G#4 C5 D#5 G#5 - D#5 C5 - B4 D5 G5 - F5 D5 B4 -",B:"C6 - G#5 F5 - G#5 C6 - G5 D#5 C5 D#5 G5 - C6 - B5 - G5 D5 G5 B5 D6 - C6 - G5 - C5 - - -",b:"galop",d:"x.xos.oxx.xos.xx",a:"01210121",l:"vif"},
serveur:{t:160,s:0,ac:"Cm G# Fm G Cm D# G Cm",A:"C5 C6 - C5 D#5 - G5 - G#4 G#5 - G#4 C5 - D#5 - F5 F5 - G#5 C6 - G#5 - B4 D5 G5 B5 - G5 - -",B:"D#6 - C6 G5 - C6 D#6 - A#5 - G5 D#5 - G5 A#5 - D6 - B5 G5 B5 - D6 - C6 - G5 - C5 - - -",b:"techno",d:"x.o.x.o.xso.x.os",a:"01201201",l:"vif"},
// « Jingle Bells », James Pierpont, 1857, domaine public
noel:{t:172,s:.1,ac:"G G G G C G A7 D",A:"B4 - B4 - B4 - - - B4 - B4 - B4 - - - B4 - D5 - G4 - - A4 B4 - - - - - - -",B:"C5 - C5 - C5 - - C5 C5 - B4 - B4 - B4 B4 B4 - A4 - A4 - B4 - A4 - - - D5 - - -",b:"polka",d:"x.o.s.o.x.o.s.oo",a:"0.2.1.2.",l:"boite"}};
const BASSES={funk:"0.012.0.",galop:"00000120",walk:"0.1.2.1.",espion:"00.12.00",polka:"0.2.1.2.",disco:"08080818",bossa:"0..20..1",techno:"0.80.80."},SONS={doux:[.25,.1],vif:[.125,.09],feutre:[.5,.1],boite:[.5,.085]};
const MUS={ctx:null,nom:"",pas:0,quand:0,minut:0,stress:0,q:.1,tr:0,urg:0,depuis:0,gain:null,bruit:null};
const musOK=()=>reg().mus!==false;
// iPhone : demander une vraie lecture audio, sinon le mode silencieux coupe tout ; relancer l'audio qu'iOS a mis en pause
function session(){try{if(navigator.audioSession)navigator.audioSession.type=musOK()||reg().son!==false?"playback":"auto"}catch{}}
function reveille(){const C=MUS.ctx;if(!C)return;if(C.state!="running"&&C.state!="closed")C.resume().catch(()=>{});
  if(C.state=="running"&&MUS.vu!=null&&C.currentTime==MUS.vu&&performance.now()-MUS.vuA>1500){try{C.close()}catch{}const n=MUS.nom,t=MUS.stress;MUS.ctx=null;MUS.nom="";MUS.vu=null;clearInterval(MUS.minut);MUS.minut=0;if(n)musique(n,t);return}
  if(C.currentTime!=MUS.vu){MUS.vu=C.currentTime;MUS.vuA=performance.now()}}
function musCtx(){try{session();if(!MUS.ctx){const C=MUS.ctx=new(window.AudioContext||window.webkitAudioContext)();MUS.gain=C.createGain();MUS.gain.gain.value=.0001;const cp=C.createDynamicsCompressor(),vo=C.createGain();cp.threshold.value=-20;cp.ratio.value=5;vo.gain.value=2.6;MUS.gain.connect(cp).connect(vo).connect(C.destination);MUS.sortie=vo;const n=C.createBuffer(1,C.sampleRate*.2,C.sampleRate),d=n.getChannelData(0);let s=0x7fff;for(let i=0;i<d.length;i++){if(i%6==0){s=s>>1|((s^s>>1)&1)<<14}d[i]=s&1?.8:-.8}MUS.bruit=n}reveille();return MUS.ctx}catch{return null}}
const PUL=new WeakMap();
function pulse(C,k){let m=PUL.get(C);if(!m)PUL.set(C,m={});if(m[k])return m[k];const N=24,r=new Float32Array(N),q=new Float32Array(N);for(let n=1;n<N;n++)r[n]=2*Math.sin(Math.PI*n*k)/(Math.PI*n);return m[k]=C.createPeriodicWave(r,q)}
const voix=(...a)=>voixB(...a);
function voixB(C,out,type,m,t,d,v,vib){const o=C.createOscillator(),g=C.createGain(),f=440*2**((m-69)/12);if(typeof type=="number")o.setPeriodicWave(pulse(C,type));else o.type=type;o.frequency.setValueAtTime(f,t);
  if(vib&&d>.28)for(let x=.16;x<d;x+=.045)o.frequency.setValueAtTime(f*(1+.009*Math.sin(x*42)),t+x);
  g.gain.setValueAtTime(v,t);g.gain.setValueAtTime(v*.8,t+d*.5);g.gain.linearRampToValueAtTime(.0001,t+d);o.connect(g).connect(out);o.start(t);o.stop(t+d+.02)}
function tape(C,out,t,q,buf){ // 0 charleston, 1 caisse claire, 2 grosse caisse
  if(q==2){const o=C.createOscillator(),g=C.createGain();o.type="triangle";o.frequency.setValueAtTime(170,t);o.frequency.exponentialRampToValueAtTime(46,t+.1);g.gain.setValueAtTime(.42,t);g.gain.exponentialRampToValueAtTime(.001,t+.13);o.connect(g).connect(out);o.start(t);o.stop(t+.15);return}
  const s=C.createBufferSource(),g=C.createGain(),f=C.createBiquadFilter(),d=q?.11:.035;s.buffer=buf;f.type=q?"bandpass":"highpass";f.frequency.value=q?1900:6500;f.Q.value=.6;g.gain.setValueAtTime(q?.3:.07,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f).connect(g).connect(out);s.start(t);s.stop(t+d+.02);
}
// joue la croche n : intro, A, B, A orné à deux voix, B, solo improvisé sur les accords, puis on recommence
const PLANM2=["A","S0","H","B","S1","A","H"],PLANM=["i","A","B","H","B","S0","S1"],LONG=PLANM.length*32;
// q : tension de 0 à 1. Calme : tout s'allège. Tendu : charleston, basse battante, ton qui monte, sirène.
const TEMPO=q=>.8+.62*q;
function croche(C,out,T,n,t,dur,q,buf,tr=0){
  const stress=q>.6,dens=q>.42,cool=q<.18,voix=(C,out,l,m,...z)=>voixB(C,out,l,m+tr,...z);
  const k=n%LONG,part=(n/LONG%2|0?PLANM2:PLANM)[k>>5],i=k%32,b=k&7,x=part[0],mes=(x=="B"||part=="S1"?4:0)+(i>>3),acc=ACC[T.ac.split(" ")[mes]].split(" "),[lar,vol]=SONS[T.l],sw=b%2?dur*T.s:0;t+=sw;
  const ton=(j,o)=>{const p=acc[j%3]+o;return midi(p)+(NOTES[acc[j%3]]<NOTES[acc[0]]?12:0)};
  if(x=="A"||x=="B"||x=="H"){const L=(x=="B"?T.B:T.A).split(" "),no=L[i];if(no!="-"){let l=1;while(L[i+l]=="-"&&l<6&&i+l<32)l++;const m=midi(no),d=dur*l*.92;voix(C,out,lar,m,t,d,vol,1);voix(C,out,lar,m,t+dur*1.5,d*.6,vol*.22);
    if(x=="H"){const bas=[0,1,2].flatMap(j=>[ton(j,"4"),ton(j,"5"),ton(j,"3")]).filter(y=>y<m-2).sort((a,c)=>c-a)[0];if(bas)voix(C,out,.5,bas,t,d,vol*.55);if(l>1)voix(C,out,lar,m+12,t+dur*.5,dur*.3,vol*.5)}}}
  else if(x=="S"){const h=(k*2654435761>>>0)/4294967296;if(b%2==0||h<.62){const r=[0,1,2,1,2,3,2,1][(b+(mes*3)%8)%8],m=ton(r,"5")+(r>2?12:0);voix(C,out,lar,m,t,dur*.8,vol*.9);if(h>.7)voix(C,out,lar,m+[12,7,-5][k%3],t+dur*.5,dur*.35,vol*.7)}}
  else{const j="0..12.1.0..21.0."[(i%16)];if(j!=".")voix(C,out,lar,ton(+j,"5"),t,dur*1.4,vol*.8,1)} // motif commun à tous les thèmes
  if(q>.82&&b%2==0)voix(C,out,.125,ton(b%4?1:0,"6"),t,dur*.9,.022);
  const bz=BASSES[T.b][b];if(bz!=".")voix(C,out,"triangle",bz=="8"?ton(0,"2")+12:ton(+bz,"2"),t,dur*(stress?.7:.9),.3);else if(stress&&b%2==0)voix(C,out,"triangle",ton(0,"2"),t,dur*.6,.24);
  const a=T.a[b];if(a!="."&&x!="i"){const m=ton(+a,"4");voix(C,out,.5,m,t,dur*.4,.026);if(stress)voix(C,out,.5,m+12,t+dur*.5,dur*.3,.022)}
  const fin=i>=28&&k<LONG-1;for(const h of[0,1]){if(cool&&(h||x=="i"))continue;const c=fin&&T.t>120&&!cool?"s.sosxss"[(b-4)*2+h]:T.d[b*2+h],u=t+h*dur*.5;if(c=="x")tape(C,out,u,2,buf);else if(c=="s"&&!cool)tape(C,out,u,1,buf);else if(c=="o"||c=="s"||dens&&h)tape(C,out,u,0,buf)}
}
function musique(nom,stress=0){ // change de thème, ou accélère si la situation dérape
  if(!musOK()||!THEMES[nom])return musStop();const C=musCtx();if(!C)return;
  MUS.stress=stress;if(MUS.nom!=nom){MUS.nom=nom;MUS.pas=0;MUS.q=stress;MUS.tr=0;MUS.quand=C.currentTime+.12}
  MUS.gain.gain.cancelScheduledValues(C.currentTime);MUS.gain.gain.setTargetAtTime(.55,C.currentTime,.25);
  if(!MUS.minut)MUS.minut=setInterval(()=>{if(C.state!="running"||!MUS.nom)return;const T=THEMES[MUS.nom];if(MUS.quand<C.currentTime-.3)MUS.quand=C.currentTime+.05;while(MUS.quand<C.currentTime+.35){const but=Math.min(1,MUS.stress+(MUS.urg?Math.min(.3,(performance.now()-MUS.depuis)/200000):0));MUS.q+=Math.max(-.035,Math.min(.025,but-MUS.q));if(MUS.pas%16==0)MUS.tr=MUS.q>.88?2:MUS.q>.68?1:0;const d=30/(T.t*TEMPO(MUS.q));croche(C,MUS.gain,T,MUS.pas++,MUS.quand,d,MUS.q,MUS.bruit,MUS.tr);MUS.quand+=d}},90);
}
function musStop(){if(!MUS.ctx)return;clearInterval(MUS.minut);MUS.minut=0;MUS.nom="";MUS.gain.gain.setTargetAtTime(.0001,MUS.ctx.currentTime,.08)}
document.addEventListener("visibilitychange",()=>{if(document.hidden)musStop();else if(G?.v==3&&!$("garde").hidden)ambiance()});
addEventListener("hashchange",()=>{location.hash=="#garde"&&G?.v==3?ambiance():musStop()});
for(const e of["touchend","click"])document.addEventListener(e,()=>{if(MUS.ctx&&(!$("garde").hidden||!$("annee").hidden))reveille()},{capture:true,passive:true});
async function testeSon(){ // joue une gamme et dit ce que l'appareil répond
  const C=musCtx(),m=$("gmsg");if(!C){m.textContent="Cet appareil ne permet pas de jouer le son.";return}
  try{await Promise.race([C.resume(),new Promise(f=>setTimeout(f,800))])}catch{}
  const t=C.currentTime+.05;[60,64,67,72,76,79,84].forEach((n,i)=>voix(C,MUS.sortie,"square",n,t+i*.13,.12,.12));
  m.textContent=C.state=="running"?"Vous devriez entendre sept notes. Sinon, montez le volume et vérifiez qu'aucun casque Bluetooth n'est connecté.":"Le son est bloqué par l'appareil ("+C.state+"). Fermez l'appli, rouvrez-la et touchez de nouveau ce bouton.";m.scrollIntoView({block:"center"});
}

