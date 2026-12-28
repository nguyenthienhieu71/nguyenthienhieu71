// Downloads the two OFL fonts once and inlines them, so renders never fall back silently.
import fs from 'fs';
const URL_='https://fonts.googleapis.com/css2?family=Unbounded:wght@700;800&family=JetBrains+Mono:wght@500;700&display=block';
export async function fontCss(cache){if(fs.existsSync(cache))return fs.readFileSync(cache,'utf8');
 const get=async(u,o)=>{const r=await fetch(u,o);if(!r.ok)throw Error(`${r.status} ${u}`);return r;};
 let css=await(await get(URL_,{headers:{'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/140.0 Safari/537.36'}})).text();
 for(const u of new Set(css.match(/https:[^)]+/g)))css=css.replaceAll(u,'data:font/woff2;base64,'+Buffer.from(await(await get(u)).arrayBuffer()).toString('base64'));
 fs.writeFileSync(cache,css);return css;}
