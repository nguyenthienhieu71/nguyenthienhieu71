// Turns green-screen renders into trimmed transparent sprites: node cutout.mjs <name>=<file.png> ...
import sharp from 'sharp';import fs from 'fs';import path from 'path';
const D=new URL('./sprites/',import.meta.url).pathname.replace(/^\/(\w:)/,'$1');fs.mkdirSync(D,{recursive:true});
await Promise.all(process.argv.slice(2).map(async a=>{const[n,...r]=a.split('=');const{data:d,info:{width:w,height:h}}=await sharp(r.join('=')).removeAlpha().raw().toBuffer({resolveWithObject:true});
 const o=Buffer.alloc(w*h*4),A=new Float32Array(w*h);
 for(let i=0;i<w*h;i++){let R=d[i*3],G=d[i*3+1],B=d[i*3+2];const ex=G-Math.max(R,B);A[i]=Math.min(1,Math.max(0,1-(ex-18)/150));}
 // keep only the largest connected figure (drops anything left on the backdrop)
 const L=new Int32Array(w*h),st=new Int32Array(w*h);let id=0,best=0,bn=0;for(let s=0;s<w*h;s++){if(L[s]||A[s]<.5)continue;id++;let n=0,t=0;st[t++]=s;L[s]=id;while(t){const p=st[--t];n++;const x=p%w;for(const q of[x?p-1:-1,x<w-1?p+1:-1,p-w,p+w])if(q>=0&&q<w*h&&!L[q]&&A[q]>=.5){L[q]=id;st[t++]=q;}}if(n>bn){bn=n;best=id;}}
 const near=(i)=>{const x=i%w,y=(i/w)|0;for(let v=-3;v<4;v++)for(let u=-3;u<4;u++){const X=x+u,Y=y+v;if(X>=0&&Y>=0&&X<w&&Y<h&&L[Y*w+X]===best)return true;}return false;};
 for(let i=0;i<w*h;i++){let al=A[i];if(al>0&&L[i]!==best&&!near(i))al=0;let R=d[i*3],G=d[i*3+1],B=d[i*3+2];if(al>0&&al<1){R=Math.min(255,R/al);B=Math.min(255,B/al);G=Math.max(0,(G-255*(1-al))/al);}G=Math.min(G,Math.max(R,B)*1.0);o[i*4]=R;o[i*4+1]=G;o[i*4+2]=B;o[i*4+3]=al*255;}
 const t=await sharp(o,{raw:{width:w,height:h,channels:4}}).trim({background:{r:0,g:0,b:0,alpha:0},threshold:8}).png().toBuffer();
 const i=await sharp(t).resize({width:Math.round((await sharp(t).metadata()).width*.45)}).webp({quality:90,alphaQuality:95}).toFile(path.join(D,n+'.webp'));console.log(n,i.width,i.height,i.size);}));
