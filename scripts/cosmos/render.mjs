// node render.mjs [--preview] [scene ...]   Renders scenes in Chrome and encodes looping WebP into assets/cosmos.
import puppeteer from 'puppeteer-core';import sharp from 'sharp';import fs from 'fs';import {fontCss} from './fonts.mjs';import {mux} from './webpmux.mjs';import path from 'path';import {fileURLToPath} from 'url';
const D=path.dirname(fileURLToPath(import.meta.url)),OUT=path.join(D,'../../assets/cosmos');
const args=process.argv.slice(2),preview=args.includes('--preview');
const pdir=process.env.PREVIEW_DIR||path.join(D,'.preview');
const CHROME=process.env.CHROME||{win32:'C:/Program Files/Google/Chrome/Application/chrome.exe',darwin:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'}[process.platform]||'/usr/bin/google-chrome';
const tile={w:640,h:440},card={w:1200,h:330};
export const SCENES={
 blackhole:{w:1200,h:560,n:96,ms:70,q:56,opt:{bloom:.11}},
 galaxy:{w:1200,h:560,n:110,ms:80,q:64,opt:{bloom:.09}},
 wormhole:{...tile,n:84,ms:80,q:64,opt:{bloom:.08}},
 neutron:{...tile,n:72,ms:60,q:64,opt:{bloom:.1}},
 supernova:{...tile,still:.5,n:96,ms:65,q:64,opt:{bloom:.1}},
 nebula:{...tile,n:84,ms:90,q:64,opt:{bloom:.07}},
 asteroids:{w:1200,h:440,n:120,ms:75,q:54,opt:{bloom:.06}},
 launch:{w:1200,h:460,n:120,ms:80,q:64,still:.5,opt:{bloom:.07}},
 arcade:{w:1200,h:360,n:150,ms:70,q:64,still:.3,opt:{bloom:.07}},
 tesseract:{w:1200,h:440,n:84,ms:100,q:42,opt:{bloom:.09}},
 stack:{w:1200,h:420,n:144,ms:100,q:46,opt:{bloom:.07}},
 atlas:{...card,n:96,ms:75,q:64,opt:{bloom:.07}},
 network:{...card,n:96,ms:85,q:64,opt:{bloom:.08}},
 forge:{...card,n:96,ms:85,q:64,opt:{bloom:.06}},
 horizon:{w:1200,h:300,n:64,ms:100,q:64,opt:{bloom:.08}},
};
const names=args.filter(a=>!a.startsWith('--'));const list=names.length?names:Object.keys(SCENES);
const read=f=>fs.readFileSync(path.join(D,f),'utf8');
const sprites=Object.fromEntries(fs.readdirSync(path.join(D,'sprites')).map(f=>[f.slice(0,-5),fs.readFileSync(path.join(D,'sprites',f)).toString('base64')]));
const css=await fontCss(path.join(D,'.fonts.css'));
const b=await puppeteer.launch({executablePath:CHROME,headless:true,protocolTimeout:300000,args:['--use-angle='+(process.platform=='win32'?'d3d11':'default'),'--ignore-gpu-blocklist','--force_high_performance_gpu']});
for(const s of list){const c=SCENES[s];const pg=await b.newPage();
 await pg.setContent('<style>'+css+'</style>');
 await pg.addScriptTag({content:read('engine.js')});await pg.evaluate(async s=>{window.SPRITES={};for(const[k,v]of Object.entries(s)){const i=new Image();i.src='data:image/webp;base64,'+v;await i.decode();SPRITES[k]=i;}},sprites);await pg.addScriptTag({content:read('explorer.js')});await pg.addScriptTag({content:read('overlays.js')});
 await pg.evaluate(async(c,common,frag,s,ss)=>{for(const f of ['800 20px Unbounded','700 20px Unbounded',"500 20px 'JetBrains Mono'","700 20px 'JetBrains Mono'"])if(!(await document.fonts.load(f,'Thiện Hiếu ·')).length)throw Error('font missing: '+f);window.E=new Engine(c.w,c.h,ss,common,frag,c.opt);window.O=Overlays[s];},c,read('common.glsl'),read(`scenes/${s}.glsl`),s,2);
 const shot=async t=>sharp(Buffer.from(await pg.evaluate(t=>E.frame(t,O),t),'base64'));
 if(preview){fs.mkdirSync(pdir,{recursive:true});const ts=process.env.TS?process.env.TS.split(',').map(Number):[.1,.6];const im=await Promise.all(ts.map(async t=>(await shot(t)).png().toBuffer()));
  const cols=c.w<900?2:1,rows=Math.ceil(im.length/cols);await sharp({create:{width:c.w*cols,height:c.h*rows,channels:3,background:'#0d1117'}}).composite(im.map((input,i)=>({input,left:(i%cols)*c.w,top:Math.floor(i/cols)*c.h}))).png().toFile(path.join(pdir,s+'.png'));console.log('preview',s);}
 else{fs.mkdirSync(OUT,{recursive:true});const jobs=[];const t0=Date.now();
  for(let i=0;i<c.n;i++)jobs.push((await shot(i/c.n)).webp({quality:c.q,alphaQuality:80,effort:4,smartSubsample:true}).toBuffer());
  const f=path.join(OUT,s+'.webp');fs.writeFileSync(f,mux(await Promise.all(jobs),c.w,c.h,c.ms));
  await (await shot(c.still??.3)).webp({quality:82,effort:6}).toFile(path.join(OUT,s+'-still.webp'));
  console.log(s,(fs.statSync(f).size/1e6).toFixed(2)+'MB',((Date.now()-t0)/1e3).toFixed(1)+'s');}
 await pg.close();}
await b.close();
