// Text and characters drawn over each scene. Same words as the original profile.
const MONO="'JetBrains Mono'",DISP='Unbounded';
const accent=(c,x,w)=>{const g=c.createLinearGradient(x,0,x+w,0);g.addColorStop(0,'#80eaff');g.addColorStop(.5,'#bd91ff');g.addColorStop(1,'#ef9ddd');return g;};
const text=(c,s,x,y,font,fill,sp=0,al='left')=>{c.font=font;c.letterSpacing=sp+'px';c.textAlign=al;c.fillStyle=fill;c.fillText(s,x,y);const w=c.measureText(s).width;c.letterSpacing='0px';return w;};
const shade=(c,x0,x1,h,a)=>{const g=c.createLinearGradient(x0,0,x1,0);g.addColorStop(0,`rgba(9,10,32,${a})`);g.addColorStop(1,'rgba(9,10,32,0)');c.fillStyle=g;c.fillRect(0,0,Math.max(x0,x1),h);};
const plate=(title,sub)=>(c,w,h)=>{const g=c.createLinearGradient(0,h-120,0,h);g.addColorStop(0,'rgba(9,10,32,0)');g.addColorStop(1,'rgba(9,10,32,.82)');c.fillStyle=g;c.fillRect(0,h-120,w,120);
 text(c,title,28,h-52,`700 27px ${DISP}`,'#f4ecff');text(c,sub,28,h-24,`500 16.5px ${MONO}`,'#c9c0ea');};
const project=(title,l1,l2,feats,tags)=>(c,w,h)=>{shade(c,300,820,h,.8);
 text(c,title,40,76,`700 40px ${DISP}`,'#f6f0ff');text(c,l1,40,118,`500 21px ${MONO}`,'#e9e2ff');text(c,l2,40,149,`500 17px ${MONO}`,'#b9b3dc');
 let x=40;feats.forEach((f,i)=>{x+=text(c,f,x,204,`700 16px ${MONO}`,['#80eaff','#c9a6ff','#f7a8e0'][i],1)+34;});
 x=40;tags.forEach(t=>{c.font=`500 16px ${MONO}`;const tw=c.measureText(t).width+32;c.fillStyle='rgba(34,35,77,.8)';c.strokeStyle='#6a62a8';c.lineWidth=1.2;c.beginPath();c.roundRect(x,242,tw,40,12);c.fill();c.stroke();text(c,t,x+16,267,`500 16px ${MONO}`,'#ece6ff');x+=tw+12;});};
window.Overlays={
 blackhole(c,w,h,T){shade(c,60,640,h,.62);text(c,'SOFTWARE · SPACE · CURIOSITY',58,150,`500 18px ${MONO}`,'#bcd8ff',4);
  c.shadowColor='rgba(150,100,255,.75)';c.shadowBlur=34;text(c,'Thiện Hiếu',52,246,`800 74px ${DISP}`,'#f7f1ff');c.shadowBlur=0;
  text(c,'EXPLORING THE UNKNOWN',58,300,`700 27px ${MONO}`,accent(c,58,380),2);c.fillStyle=accent(c,58,380);c.fillRect(58,328,380,2);
  text(c,'Curiosity is my gravity.',58,372,`500 20px ${MONO}`,'#e7e0fb');text(c,'Code is how I explore.',58,403,`500 20px ${MONO}`,'#e7e0fb');text(c,'@nguyenthienhieu71',58,456,`500 16px ${MONO}`,'#a9a4d6');},
 galaxy:plate('Milky Way','Home. Four arms, one quiet orbit.'),
 neutron:plate('Neutron star','A city-sized lighthouse'),
 supernova:plate('Supernova','How a star says goodbye'),
 nebula:plate('Nebula','Where new stars begin'),
 asteroids:plate('Asteroid belt','Leftovers from building worlds'),
 atlas:project('Cosmos Atlas','Interactive solar system explorer.','Compare planets, discover missions, test yourself.',['PLANET EXPLORER','MISSIONS','QUIZZES'],['TypeScript','Interactive UI']),
 network:project('RepoGuide','Explore unfamiliar codebases with confidence.','Navigate files, analyze imports, find source-linked context.',['FILE NAVIGATION','IMPORT ANALYSIS','SEARCH'],['TypeScript','Developer tooling']),
 forge:project('GameForge','A workspace for indie game developers.','A React and TypeScript workspace for game development.',['WORKSPACE','GAME DEV','PLANNING'],['React','TypeScript']),
 horizon(c,w,h){text(c,'KEEP EXPLORING',w/2+4,78,`700 24px ${DISP}`,'#f4ecff',8,'center');},
};
// ---- Action scenes. Everything is a pure function of loop phase T, so it replays identically. ----
const TAU=Math.PI*2,fr=x=>x-Math.floor(x),clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),rnd=n=>fr(Math.sin(n*127.1+311.7)*43758.5453);
const glow=(c,x,y,r,col,a=1)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(.35,`rgba(${col},${a*.35})`);g.addColorStop(1,`rgba(${col},0)`);c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.globalCompositeOperation='source-over';};
const meteor=(c,T,t0,dur,x0,y0,dx,dy)=>{const u=fr(T-t0)/dur;if(u>1)return;const x=x0+dx*u,y=y0+dy*u,a=Math.sin(Math.PI*u),k=.32;const g=c.createLinearGradient(x,y,x-dx*k,y-dy*k);g.addColorStop(0,`rgba(255,255,255,${a})`);g.addColorStop(.25,`rgba(150,220,255,${a*.7})`);g.addColorStop(1,'rgba(200,120,255,0)');
 c.strokeStyle=g;c.lineCap='round';c.lineWidth=2.6;c.beginPath();c.moveTo(x,y);c.lineTo(x-dx*k,y-dy*k);c.stroke();glow(c,x,y,16,'190,230,255',a);};
const jet=(c,x,y,T,dir)=>{for(let i=0;i<14;i++){const u=fr(T*6+i/14),s=(rnd(i)-.5)*.7;const d=8+u*52;glow(c,x+Math.cos(dir+s)*d,y+Math.sin(dir+s)*d,3+u*9,u<.4?'150,235,255':'190,130,255',(1-u)*.7);}};
const burst=(c,x,y,u,n,R,seed)=>{if(u<0||u>1)return;const e=1-Math.pow(1-u,3);glow(c,x,y,R*(.5+e*.7),'255,190,235',(1-u)*.95);glow(c,x,y,R*.5,'255,255,255',Math.pow(1-u,3));
 c.globalCompositeOperation='lighter';c.strokeStyle=`rgba(140,235,255,${(1-u)*.9})`;c.lineWidth=3*(1-u)+.5;c.beginPath();c.arc(x,y,R*e,0,TAU);c.stroke();
 for(let i=0;i<n;i++){const a=rnd(seed+i)*TAU,v=(.35+rnd(seed+i*3.7))*R*1.15,px=x+Math.cos(a)*v*e,py=y+Math.sin(a)*v*e,z=(1-u)*(1.5+3*rnd(seed+i*9.1));c.fillStyle=['#8fefff','#ffb3e6','#fff','#c9a0ff'][i%4];c.globalAlpha=1-u;c.beginPath();c.arc(px,py,z,0,TAU);c.fill();}c.globalAlpha=1;c.globalCompositeOperation='source-over';};
const rocket=(c,x,y,s)=>{c.save();c.translate(x,y);c.scale(s,s);let g=c.createLinearGradient(-13,0,13,0);g.addColorStop(0,'#fdf8ff');g.addColorStop(.45,'#c9cdf0');g.addColorStop(1,'#5a5ca6');
 c.fillStyle='#8a5be0';for(const k of[-1,1]){c.beginPath();c.moveTo(k*10,-30);c.lineTo(k*25,-4);c.lineTo(k*24,6);c.lineTo(k*10,-6);c.fill();}
 c.fillStyle='#3a3570';c.beginPath();c.moveTo(-8,-6);c.lineTo(8,-6);c.lineTo(10,2);c.lineTo(-10,2);c.fill();
 c.fillStyle=g;c.beginPath();c.moveTo(-12,-6);c.lineTo(-13,-62);c.quadraticCurveTo(-11,-94,0,-108);c.quadraticCurveTo(11,-94,13,-62);c.lineTo(12,-6);c.fill();
 c.save();c.clip();c.fillStyle='#ee8fd6';c.fillRect(-14,-110,28,26);c.fillStyle='#80eaff';c.fillRect(-14,-36,28,5);c.fillStyle='rgba(20,15,60,.35)';c.fillRect(5,-110,10,110);c.restore();
 c.fillStyle='#231f55';c.strokeStyle='#e8dcff';c.lineWidth=2.5;c.beginPath();c.arc(0,-64,6.5,0,TAU);c.fill();c.stroke();c.fillStyle='#8fefff';c.beginPath();c.arc(-2,-66,2.2,0,TAU);c.fill();c.restore();};
const rocketY=t=>t<.3?0:t<.7?7.5*(t-.3)**2:t<.76?1.2:1.2*(1-Math.min((t-.76)/.19,1))**2;
Overlays.launch=(c,w,h,T)=>{const G=h*.826,px=w/2+.087*h,ht=rocketY(T)*h,shake=T>.28&&T<.42?1:0;
 // tower
 c.strokeStyle='#5d5796';c.lineWidth=2.5;c.beginPath();for(const x of[px+34,px+52]){c.moveTo(x,G);c.lineTo(x,G-116);}for(let i=0;i<8;i++){c.moveTo(px+34,G-i*14.5);c.lineTo(px+52,G-(i+1)*14.5);}c.stroke();
 const arm=clamp((T-.2)/.07)-clamp((T-.96)/.035);c.lineWidth=4;c.strokeStyle='#8f86cc';c.beginPath();c.moveTo(px+34,G-84);c.lineTo(px+13+21*arm,G-84-9*arm);c.stroke();
 glow(c,px+43,G-120,14,'255,90,150',.35+.65*Math.max(0,Math.sin(TAU*T*8)));
 c.fillStyle='#4b4580';c.fillRect(px-34,G-1,92,7);
 if(ht<h*1.15)rocket(c,px+shake*1.4*Math.sin(T*900),G-2-ht,1);
 // dish tracks the rocket
 const dx=w*.83,dy=G-60,a=Math.atan2(-(ht+50),px-dx);c.strokeStyle='#aebcf0';c.lineWidth=4;c.beginPath();c.moveTo(dx-20,G+8);c.lineTo(dx,dy);c.lineTo(dx+20,G+8);c.stroke();
 c.save();c.translate(dx,dy);c.rotate(a);const g=c.createLinearGradient(0,-34,0,34);g.addColorStop(0,'#e9e4ff');g.addColorStop(1,'#7468c4');c.fillStyle=g;c.beginPath();c.moveTo(16,-36);c.quadraticCurveTo(-24,0,16,36);c.quadraticCurveTo(4,0,16,-36);c.fill();c.lineWidth=2.5;c.strokeStyle='#d9ceff';c.beginPath();c.moveTo(-3,0);c.lineTo(27,0);c.stroke();c.fillStyle='#8fefff';c.beginPath();c.arc(28,0,4,0,TAU);c.fill();
 for(let i=0;i<3;i++){const u=fr(T*7+i/3);c.strokeStyle=`rgba(128,234,255,${(1-u)*.75})`;c.lineWidth=2;c.beginPath();c.arc(28,0,10+u*52,-.45,.45);c.stroke();}c.restore();
 // astronaut hops with excitement at lift-off and touchdown
 const hop=(T>.32&&T<.68)?Math.abs(Math.sin((T-.32)/.36*Math.PI*5))*20:T>.94?Math.abs(Math.sin((T-.94)/.06*Math.PI))*16:0;
 const joy=hop>2;explorer(c,joy?'tumble':'wave',w*.29,(joy?G-82:G+6)-hop*1.4,168,joy?.07*Math.sin(TAU*T*9):0,{...(joy?{bend:[.3*Math.sin(TAU*T*12),-.3*Math.sin(TAU*T*12),.15,-.15]}:{anchor:[212,775],bend:[.3*Math.sin(TAU*T*7)]}),rim:'215,170,255',from:[.7,-.7],dim:.72});
 // mission clock
 const st=T<.1?'T-3':T<.2?'T-2':T<.3?'T-1':T<.7?'LIFT-OFF':T<.95?'BOOSTER RETURN':'TOUCHDOWN',cnt=T<.3;
 text(c,'MISSION CONTROL',w-40,54,`700 15px ${MONO}`,'#bcd8ff',3,'right');text(c,st,w-40,92,`700 28px ${DISP}`,cnt?'#f7f1ff':T<.7?'#ffb0e6':'#8fefff',0,'right');
 const bw=230;c.fillStyle='rgba(120,110,190,.4)';c.fillRect(w-40-bw,108,bw,4);c.fillStyle=accent(c,w-40-bw,bw);c.fillRect(w-40-bw,108,bw*T,4);
 meteor(c,T,.05,.07,250,40,260,110);meteor(c,T,.8,.06,880,30,-240,120);};
const shipY=(t,h)=>h*(.52+.2*Math.sin(TAU*t)+.12*Math.sin(TAU*3*t+1));
const rockShape=(c,x,y,r,a,seed)=>{c.save();c.translate(x,y);c.rotate(a);c.beginPath();for(let i=0;i<13;i++){const b=i/13*TAU,q=r*(.78+.34*rnd(seed+i*1.7));c.lineTo(Math.cos(b)*q,Math.sin(b)*q);}c.closePath();c.rotate(-a);const g=c.createRadialGradient(-r*.45,-r*.5,r*.1,0,0,r*1.25);g.addColorStop(0,'#d9cdf2');g.addColorStop(.45,'#80729f');g.addColorStop(1,'#241b42');c.fillStyle=g;c.fill();c.strokeStyle='rgba(239,157,221,.5)';c.lineWidth=1.3;c.stroke();c.rotate(a);
 for(let i=0;i<4;i++){const b=rnd(seed+i*5)*TAU,d=r*.5*rnd(seed+i*7+1);c.fillStyle='rgba(28,18,58,.5)';c.beginPath();c.arc(Math.cos(b)*d,Math.sin(b)*d,r*(.1+.12*rnd(seed+i)),0,TAU);c.fill();}c.restore();};
const ship=(c,x,y,tilt,T)=>{c.save();c.translate(x,y);c.rotate(tilt);const L=48+14*Math.sin(TAU*T*40);let g=c.createLinearGradient(-40,0,-40-L,0);g.addColorStop(0,'#fff');g.addColorStop(.3,'#80eaff');g.addColorStop(1,'rgba(170,90,255,0)');c.fillStyle=g;c.beginPath();c.moveTo(-38,-9);c.quadraticCurveTo(-50-L*.4,-7,-42-L,0);c.quadraticCurveTo(-50-L*.4,7,-38,9);c.fill();glow(c,-46,0,40,'120,200,255',.7);
 c.fillStyle='#7d55d6';c.beginPath();c.moveTo(4,-10);c.lineTo(-34,-40);c.lineTo(-46,-38);c.lineTo(-30,-8);c.fill();c.fillStyle='#5b3bb0';c.beginPath();c.moveTo(4,10);c.lineTo(-34,40);c.lineTo(-46,38);c.lineTo(-30,8);c.fill();
 g=c.createLinearGradient(0,-16,0,16);g.addColorStop(0,'#fff');g.addColorStop(.5,'#c5cbf2');g.addColorStop(1,'#5d5fae');c.fillStyle=g;c.beginPath();c.moveTo(58,0);c.quadraticCurveTo(20,-19,-36,-13);c.lineTo(-40,0);c.lineTo(-36,13);c.quadraticCurveTo(20,19,58,0);c.fill();c.fillStyle='#ef9ddd';c.beginPath();c.moveTo(58,0);c.quadraticCurveTo(44,-8,34,-10.5);c.lineTo(34,10.5);c.quadraticCurveTo(44,8,58,0);c.fill();
 g=c.createLinearGradient(0,-14,0,2);g.addColorStop(0,'#c8f7ff');g.addColorStop(1,'#3a4fae');c.fillStyle=g;c.beginPath();c.ellipse(6,-9,20,12,.08,0,TAU);c.fill();c.save();c.beginPath();c.ellipse(6,-9,19,11.5,.08,0,TAU);c.rect(-20,-50,60,40);c.clip();explorer(c,'reach',7,-8,108,.05,{anchor:[322,87],rim:'150,230,255'});c.globalAlpha=1;c.restore();c.fillStyle='rgba(200,247,255,.22)';c.beginPath();c.ellipse(6,-9,20,12,.08,0,TAU);c.fill();c.restore();};
const HITS=[.07,.15,.22,.31,.38,.46,.53,.62,.69,.94];
Overlays.arcade=(c,w,h,T)=>{const sx=250,sy=shipY(T,h);let score=0;
 // coins sit exactly on the ship's future path
 for(let i=0;i<22;i++){const t=(i+.5)/22,u=T-t;for(const k of[u,u-1]){const x=sx+30-k*1500;if(k<0&&x<w+30){const y=shipY(t,h),sq=Math.abs(Math.cos(TAU*(T*10+i*.1)));glow(c,x,y,20,'128,234,255',.45);c.fillStyle='#d9f8ff';c.beginPath();c.moveTo(x,y-9);c.lineTo(x+2+6*sq,y);c.lineTo(x,y+9);c.lineTo(x-2-6*sq,y);c.fill();}}
  if(u>=0){score+=10;if(u<.03)glow(c,sx+34,sy,46,'160,240,255',1-u/.03);}}
 HITS.forEach((t,i)=>{const X=700+rnd(i+3)*260,fire=t-.028,Y=shipY(fire,h),u=T-t,r=24+rnd(i)*17;
  for(const k of[u,u-1])if(k<0){const x=X-k*1150;if(x<w+60)rockShape(c,x,Y,r,T*TAU*(i%2?3:-2)+i,i*13);}
  if(T>=fire&&T<t){const v=(T-fire)/.028,x=sx+60+(X-r-sx-60)*v;const g=c.createLinearGradient(x-120,0,x,0);g.addColorStop(0,'rgba(239,100,220,0)');g.addColorStop(1,'#fff');c.strokeStyle=g;c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(Math.max(sx+50,x-120),Y);c.lineTo(x,Y);c.stroke();glow(c,x,Y,30,'255,150,235',.9);}
  });
 HITS.forEach((t,i)=>{const X=700+rnd(i+3)*260,Y=shipY(t-.028,h),u=T-t;
  if(u>=0){score+=100;burst(c,X,Y,u/.085,34,72,i*50);const a=1-u/.09;if(a>0)text(c,'+100',X,Y-34-50*(1-a),`700 20px ${MONO}`,`rgba(255,226,248,${a.toFixed(3)})`,0,'center');}});
 // saucer: arrives, fires, loses
 const bt=.86;if(T>.68&&T<bt){const e=clamp((T-.68)/.06),x=w+90-(1-(1-e)**2)*300,y=shipY(bt-.03,h)+Math.sin(TAU*(bt-T)*9)*26*clamp((bt-.03-T)/.03);
  glow(c,x,y+12,85,'190,110,255',.55);c.fillStyle='rgba(160,240,255,.65)';c.beginPath();c.arc(x,y-6,23,Math.PI,0);c.fill();c.fillStyle='#8ff0b8';c.beginPath();c.ellipse(x,y-12,8,10,0,0,TAU);c.fill();c.fillStyle='#17103c';for(const k of[-3,3]){c.beginPath();c.ellipse(x+k,y-14,2,3.4,0,0,TAU);c.fill();}
  const g=c.createLinearGradient(0,y-12,0,y+18);g.addColorStop(0,'#f1e6ff');g.addColorStop(1,'#6b48c0');c.fillStyle=g;c.beginPath();c.ellipse(x,y+2,58,14,0,0,TAU);c.fill();for(let i=-2;i<3;i++){c.fillStyle=(i+Math.floor(T*96)&1)?'#ff9fe0':'#8fefff';c.beginPath();c.arc(x+i*20,y+4,3.4,0,TAU);c.fill();}
  for(const t of[.75,.785]){const v=(T-t)/.075;if(v>0&&v<1){const bx=x-60-v*1100,by=y+(t>.76?-1:1)*v*150;glow(c,bx,by,24,'120,255,180',1);c.fillStyle='#eafff2';c.beginPath();c.arc(bx,by,5,0,TAU);c.fill();}}
  if(T>bt-.03){const v=(T-bt+.03)/.03,lx=sx+60+(x-sx-100)*v;c.strokeStyle='#ffd9f5';c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(Math.max(sx+50,lx-220),y);c.lineTo(lx,y);c.stroke();glow(c,lx,y,44,'255,140,230',1);}}
 if(T>=bt){const y=shipY(bt-.03,h);score+=500;burst(c,w-210,y,(T-bt)/.12,80,150,900);const a=1-(T-bt)/.12;if(a>0)text(c,'+500',w-210,y+110-24*(1-a),`700 30px ${MONO}`,`rgba(255,226,248,${a.toFixed(3)})`,0,'center');}
 const firing=[...HITS.map(t=>t-.028),bt-.03].some(t=>T>=t&&T<t+.01);ship(c,sx,sy,(shipY(T+.004,h)-sy)*.035,T);if(firing)glow(c,sx+62,sy,40,'255,190,240',1);
 text(c,'STAR RUN',34,48,`700 22px ${DISP}`,'#f4ecff');text(c,'SCORE '+String(score).padStart(5,'0'),w-34,47,`700 20px ${MONO}`,'#8fefff',1,'right');for(let i=0;i<3;i++)text(c,'♥',w/2-26+i*26,47,'20px Arial','#ff9fdc',0,'center');};
const hero=Overlays.blackhole;Overlays.blackhole=(c,w,h,T)=>{meteor(c,T,.1,.1,330,30,300,120);meteor(c,T,.55,.08,120,500,260,-70);meteor(c,T,.8,.09,1180,430,-280,90);hero(c,w,h,T);};
const gal=Overlays.galaxy;Overlays.galaxy=(c,w,h,T)=>{meteor(c,T,.2,.08,760,30,330,120);meteor(c,T,.65,.08,420,60,-300,110);gal(c,w,h,T);};
// ---- The explorer (Gemini sprites, animated in explorer.js), acting in every scene ----
const S_=(T,k=1,p=0)=>Math.sin(TAU*(T*k+p)),ease=u=>{u=clamp(u);return u*u*(3-2*u);};
const over=(name,fn)=>{const base=Overlays[name];Overlays[name]=(c,w,h,T)=>{base&&base(c,w,h,T);fn(c,w,h,T);};};
const drift=(T,arm=.12)=>[arm*S_(T,2),.11*S_(T,1,.1)];
over('blackhole',(c,w,h,T)=>{const x=606+10*S_(T,1,.25),y=432+11*S_(T);c.strokeStyle='rgba(214,204,255,.75)';c.lineWidth=2.6;c.beginPath();c.moveTo(440,h);c.bezierCurveTo(480,500+16*S_(T,1,.3),510,425+20*S_(T,1,.6),x-22,y-4);c.stroke();
 jet(c,x-44,y-2,T,2.4);explorer(c,'reach',x,y,214,.2+.09*S_(T),{bend:drift(T),rim:'215,185,255',from:[.6,-.8]});});
over('galaxy',(c,w,h,T)=>{const x=w-150,y=h-112;const g=c.createLinearGradient(0,y+20,0,h);g.addColorStop(0,'#43367a');g.addColorStop(1,'#0c0a22');c.fillStyle=g;const top=()=>{c.moveTo(w-320,h+10);[[w-296,y+88],[w-262,y+70],[w-240,y+52],[w-190,y+45],[w-120,y+47],[w-70,y+42],[w-38,y+58],[w+10,y+64]].forEach(p=>c.lineTo(...p));};c.beginPath();top();c.lineTo(w+10,h+10);c.fill();
 c.save();c.beginPath();top();c.lineTo(w+10,h+10);c.clip();for(let i=0;i<46;i++){const a=w-310+rnd(i)*330,b=y+46+rnd(i+70)*90,r=5+rnd(i+30)*20;c.fillStyle=i%2?'rgba(12,8,36,.3)':'rgba(150,130,220,.13)';c.beginPath();c.ellipse(a,b,r,r*.42,-.1,0,TAU);c.fill();}c.restore();c.strokeStyle='rgba(150,225,255,.6)';c.lineWidth=2;c.beginPath();top();c.stroke();
 explorer(c,'seated',x,y+4,172,.015*S_(T,2),{bend:[.13*S_(T,3)],rim:'140,225,255',from:[-.85,-.5]});});
Overlays.wormhole=(c,w,h,T)=>{const cx=w/2,cy=h/2-6,k=n=>[.25*S_(T,4,n),.25*S_(T,4,n+.5),.2*S_(T,3,n),.2*S_(T,3,n+.4)],o={rim:'140,235,255',from:[-.8,-.5],bend:k(0)};let u;
 if(T<.62){u=T/.62;const e=u*u*u,a=.55+e*7,R=(238-20*u)*(1-e);explorer(c,'tumble',cx+Math.cos(a)*R,cy+Math.sin(a)*R*.62,152*(1-e*.97),.1+e*8,o);}
 const f=1-Math.abs(T-.63)/.05;if(f>0)glow(c,cx,cy,150*f+20,'215,245,255',f*.9);
 if(T>=.68){u=ease((T-.68)/.32);const x1=cx+Math.cos(.55)*238,y1=cy+Math.sin(.55)*238*.62;explorer(c,'tumble',w+130+(x1-w-130)*u,h*.3+(y1-h*.3)*u,152,.1-(1-u)*1.5,o);}
 plate('Wormhole','A shortcut to another sky')(c,w,h);};
over('neutron',(c,w,h,T)=>{const fl=Math.pow(Math.max(0,Math.cos(TAU*T-2.2)),6),x=w-112+4*S_(T),y=h-128+6*S_(T,1,.25);glow(c,x-14,y-30,130,'150,235,255',.12+.5*fl);explorer(c,'reach',x,y,172,.06*S_(T),{flip:true,bend:drift(T,.16),rim:'150,235,255',dim:.72+.5*fl,from:[-.85,-.5]});});
over('supernova',(c,w,h,T)=>{const X=w-128,Y=h-130,o={rim:'255,190,225',from:[-.85,-.5]};const sh=T>.1&&T<.2?1.6*Math.sin(T*1500):0,back=ease((T-.88)/.1);
 if(T<.2||back>0)explorer(c,'reach',X+sh,Y,166,0,{...o,flip:true,bend:drift(T),dim:.7,alpha:T<.2?1:back});
 if(T>=.2&&back<1){const b=(T-.2)/.8,k=Math.sin(Math.PI*Math.pow(b,.55));explorer(c,'tumble',X+44*k,Y+16*k,166,TAU*(1-Math.pow(1-b,2.4)),{...o,bend:[.3*S_(T,5),.3*S_(T,5,.5),.25*S_(T,4),.25*S_(T,4,.5)],dim:.75+.8*Math.exp(-b*9),alpha:1-back});}});
over('nebula',(c,w,h,T)=>{const x=w-190+12*S_(T),y=h*.5+11*S_(T,2,.1);jet(c,x-30,y-4,T,1.9);const p=explorer(c,'reach',x,y,176,.04*S_(T,1,.25)-.05,{bend:drift(T,.2),rim:'255,195,235',from:[-.1,-1]});
 for(let i=0;i<9;i++){const u=fr(T*2+i/9),a=i*2.4+u*3,R=(1-u)*85;glow(c,p[0]+8+Math.cos(a)*R,p[1]-8+Math.sin(a)*R*.7,9,'200,240,255',Math.sin(Math.PI*u));}glow(c,p[0]+8,p[1]-8,24+5*S_(T,4),'255,225,250',.9);});
over('asteroids',(c,w,h,T)=>{const x=390+36*S_(T),y=136+38*S_(T,2,.12);jet(c,x-46,y-14,T,Math.PI-.35);jet(c,x-36,y+2,T+.05,Math.PI-.35);explorer(c,'fly',x,y,196,.13+.17*Math.cos(TAU*(T*2+.12)),{bend:[.14*S_(T,2),.13*S_(T,4)],rim:'165,225,255',from:[-.6,-.8]});});
over('atlas',(c,w,h,T)=>explorer(c,'reach',1100,172+6*S_(T),212,.03*S_(T),{flip:true,bend:drift(T,.14),rim:'255,190,170',from:[-.95,-.2]}));
over('network',(c,w,h,T)=>{const p=explorer(c,'reach',1100,172+7*S_(T),212,-.04+.04*S_(T,1,.3),{flip:true,bend:drift(T,.18),rim:'150,225,255',from:[-.95,-.2]});for(let i=0;i<3;i++){const u=fr(T*3+i/3);c.strokeStyle=`rgba(128,234,255,${((1-u)*.8).toFixed(3)})`;c.lineWidth=2;c.beginPath();c.arc(p[0]-4,p[1],6+u*32,0,TAU);c.stroke();}glow(c,p[0]-4,p[1],20,'160,235,255',.8);});
over('forge',(c,w,h,T)=>{const u=fr(T*6),up=u<.62?ease(u/.62):1-Math.pow((u-.62)/.38,2),p=explorer(c,'hammer',1108,150,226,.05*up,{bend:[-.32+.85*up],rim:'170,215,255',from:[-.9,-.4]});const X=962,Y=186,v=fr(T*6+.02);
 if(v<.5){const q=v/.5;glow(c,X,Y,72*(1-q)+8,'255,205,240',1-q);for(let i=0;i<20;i++){const b=rnd(i+3)*TAU,d=q*(30+60*rnd(i+8));glow(c,X+Math.cos(b)*d,Y+Math.sin(b)*d*.8+q*q*30,6,i%2?'255,200,140':'150,235,255',1-q);}}});
Overlays.tesseract=(c,w,h,T)=>{shade(c,120,680,h,.8);const x=w*.67+12*S_(T),y=h*.5+10*S_(T,2);glow(c,x,y,250,'190,130,255',.35);const p=explorer(c,'reach',x,y,318,.08*S_(T)+.06,{bend:drift(T),rim:'255,205,170',from:[.8,-.6]});
 for(let i=0;i<4;i++){const u=fr(T*4+i/4);c.strokeStyle=`rgba(255,215,190,${((1-u)*.8).toFixed(3)})`;c.lineWidth=2.4*(1-u)+.4;c.beginPath();c.ellipse(p[0]+8,p[1],8+u*70,14+u*110,.3,0,TAU);c.stroke();}glow(c,p[0]+8,p[1],44,'255,225,200',.8);
 text(c,'The tesseract',44,h-92,`700 36px ${DISP}`,'#f7f0ff');text(c,'Every line of code is a message',44,h-56,`500 19px ${MONO}`,'#ddd4f5');text(c,'to someone further down the timeline.',44,h-30,`500 19px ${MONO}`,'#ddd4f5');};
over('horizon',(c,w,h,T)=>{const x=262,X=(x-w/2)/h,y=h/2+h*(.2+5.2-Math.sqrt(5.2*5.2-X*X));c.strokeStyle='#d9d2ff';c.lineWidth=2.4;c.beginPath();c.moveTo(188,y+5);c.lineTo(188,y-92);c.stroke();c.fillStyle=accent(c,130,58);c.beginPath();c.moveTo(188,y-92);for(let i=0;i<=8;i++)c.lineTo(188-i*6.6,y-92+3*Math.sin(i*.8-TAU*T*4)*i/8);for(let i=8;i>=0;i--)c.lineTo(188-i*6.6,y-58+3*Math.sin(i*.8-TAU*T*4)*i/8);c.fill();
 explorer(c,'wave',x,y+2,134,-.05,{anchor:[212,775],flip:true,bend:[.05+.3*S_(T,6)],rim:'190,240,255',from:[.9,-.3],dim:.7});});
const badge=(c,k)=>{const F=(s,z,col)=>{c.font=`bold ${z}px Arial`;c.textAlign='center';c.fillStyle=col;c.fillText(s,0,z*.36);};
 if(k=='TypeScript')F('TS',26,'#fff');if(k=='JavaScript')F('JS',26,'#191823');if(k=='CSS')F('CSS',19,'#fff');if(k=='GitHub')F('GH',24,'#fff');
 if(k=='React'){c.strokeStyle='#70dbf5';c.lineWidth=2.4;for(let i=0;i<3;i++){c.beginPath();c.ellipse(0,0,22,8.5,i*Math.PI/3,0,TAU);c.stroke();}c.fillStyle='#70dbf5';c.beginPath();c.arc(0,0,4,0,TAU);c.fill();}
 if(k=='Git'){c.save();c.rotate(Math.PI/4);c.fillStyle='#fff';c.beginPath();c.roundRect(-15,-15,30,30,4);c.fill();c.restore();c.strokeStyle=c.fillStyle='#ef634b';c.lineWidth=2.6;c.beginPath();c.moveTo(-5,-10);c.lineTo(7,2);c.moveTo(-5,-10);c.lineTo(-5,10);c.stroke();for(const[a,b]of[[-5,-10],[-5,10],[7,2]]){c.beginPath();c.arc(a,b,3.7,0,TAU);c.fill();}}};
const STACK=[['TypeScript','#3178c6',0,.08],['React','#1d3350',0,.58],['JavaScript','#f4db51',1,.4],['CSS','#a259dc',1,.9],['Git','#ef634b',2,.17],['GitHub','#38406a',2,.67]],RING=[[225,62],[385,104],[520,146]];
Overlays.stack=(c,w,h,T)=>{const cx=w/2,cy=h/2-6;RING.forEach(([a,b])=>{c.strokeStyle=accent(c,cx-a,2*a);c.globalAlpha=.55;c.lineWidth=1.6;c.beginPath();c.ellipse(cx,cy,a,b,0,0,TAU);c.stroke();c.globalAlpha=1;});
 const L=STACK.map(([n,col,k,f])=>{const a=TAU*(f+T);const d=(1+Math.sin(a))/2;return{n,col,k,a,z:Math.sin(a),x:cx+RING[k][0]*Math.cos(a),y:cy+RING[k][1]*Math.sin(a),s:.8+.35*d};});
 const ball=o=>{const[a,b]=RING[o.k];c.lineCap='round';for(let i=0;i<26;i++){const q=o.a-i*.028;c.strokeStyle=`rgba(170,235,255,${.5*(1-i/26)})`;c.lineWidth=5*(1-i/26);c.beginPath();c.ellipse(cx,cy,a,b,0,q-.03,q);c.stroke();}
  c.save();c.translate(o.x,o.y);c.scale(o.s,o.s);glow(c,0,0,62,'170,130,255',.45);c.fillStyle=o.col;c.beginPath();c.arc(0,0,34,0,TAU);c.fill();badge(c,o.n);const lx=clamp((cx-o.x)/200,-1,1)*13,ly=clamp((cy-o.y)/120,-1,1)*11-6;let g=c.createRadialGradient(lx,ly,2,-lx*.3,-ly*.3,44);g.addColorStop(0,'rgba(255,255,255,.42)');g.addColorStop(.4,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(4,4,24,.72)');c.fillStyle=g;c.beginPath();c.arc(0,0,34,0,TAU);c.fill();c.strokeStyle='rgba(200,225,255,.55)';c.lineWidth=1.3;c.stroke();
  c.font=`700 18px ${MONO}`;c.textAlign='center';c.lineJoin='round';c.strokeStyle='rgba(10,9,32,.9)';c.lineWidth=5;c.strokeText(o.n,0,57);c.fillStyle='#f4eeff';c.fillText(o.n,0,57);c.restore();};
 L.sort((a,b)=>a.z-b.z);L.filter(o=>o.z<0).forEach(ball);
 glow(c,cx,cy,150,'175,115,255',.55+.08*S_(T,3));explorer(c,'lotus',cx,cy+2+6*S_(T,2),206,.035*S_(T),{bend:[.1*S_(T,2),-.1*S_(T,2)],rim:'185,215,255',from:[0,-1]});
 L.filter(o=>o.z>=0).forEach(ball);};
