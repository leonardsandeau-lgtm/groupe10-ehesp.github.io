// Ouvre l'appli construite dans Chrome, avec T_("code") pour lire ses variables internes, et I_("code") pour celles du jeu
const fs=require("fs"),path=require("path"),http=require("http");const pp=require("puppeteer-core");
const RAC=path.join(__dirname,".."),PUB=path.join(RAC,"publie"),CAP=path.join(RAC,"captures");fs.mkdirSync(CAP,{recursive:true});
const TYPE={html:"text/html; charset=utf-8",js:"text/javascript",png:"image/png",webmanifest:"application/manifest+json"};
exports.CAP=CAP;exports.attend=ms=>new Promise(r=>setTimeout(r,ms));
exports.ouvre=async({W=390,H=844,fige=false,interne=true,calme=fige}={})=>{
  const srv=http.createServer((q,r)=>{const f=q.url.split("?")[0].slice(1)||"index.html";try{let b=fs.readFileSync(path.join(PUB,f));
    if(interne&&f=="index.html"){const s=b.toString(),i=s.lastIndexOf("\n}\n</script>");b=s.slice(0,i)+"\nwindow.T_=t=>eval(t);"+s.slice(i);b=b.replace("return{init,ouvre:()=>","window.I_=t=>eval(t);return{init,ouvre:()=>")}r.writeHead(200,{"content-type":TYPE[f.split(".").pop()]});r.end(b)}catch{r.writeHead(404);r.end()}});
  await new Promise(r=>srv.listen(0,r));const url=`http://127.0.0.1:${srv.address().port}/`;
  const nav=await pp.launch({executablePath:process.env.CHROME||"/usr/bin/google-chrome",protocolTimeout:0,args:["--no-sandbox"]}),g=await nav.newPage(),er=[];
  g.on("pageerror",e=>er.push((e.stack||e.message).slice(0,300)));await g.setViewport({width:W,height:H});
  if(calme)await g.emulateMediaFeatures([{name:"prefers-reduced-motion",value:"reduce"}]);
  if(fige)await g.evaluateOnNewDocument(()=>{let s=7;Math.random=()=>(s=s*16807%2147483647)/2147483647;const D=Date,t0=new D(2026,11,25,10).getTime();window.Date=class extends D{constructor(...a){a.length?super(...a):super(t0)}static now(){return t0}}});
  const a1=(s,n=0)=>g.evaluate((s,n)=>{const e=document.querySelectorAll("#a1 "+s)[n];if(!e||e.disabled)return false;e.dispatchEvent(new MouseEvent("click",{bubbles:true}));if(s.includes('data-a="dep:')||s.includes('data-a^="dep:'))document.querySelector('#a1 [data-a="mt:'+(window.MT||"dg")+'"]')?.click();if(s.includes('data-a="sty:')||s.includes('data-a^="sty:'))document.querySelector("#a1 [data-g=spok]")?.click();return true},s,n).then(r=>{if(!r)er.push("introuvable : "+s);return r});
  return{g,er,url,a1,va:async h=>{await g.goto(url+(h||""));await g.evaluate(()=>window.T_&&T_("ecrit('reglages',{dit:['fin'],ville:'Paris',son:0})"));await exports.attend(300)},
    large:()=>g.evaluate(()=>document.documentElement.scrollWidth-innerWidth),photo:n=>g.screenshot({path:path.join(CAP,n+".png")}),fin:async()=>{await nav.close();srv.close()}}};
