// Words, props and the astronaut over each scene: the words of the profile, in the portfolio's type and colours.
const INK='#f6efe6',SOFT='#c9c0c4',EMBER='#ff8a3d',ICE='#8fdcff',ROSE='#ffb27a',VOID='6,5,11';
const text=(c,s,x,y,size,fill,{al='left',b=400,title=false,sp=0}={})=>{c.font=title?`800 ${size}px Anybody`:`${b} ${size}px BVN`;c.fontStretch=title?'expanded':'normal';c.wordSpacing=title?size*.14+'px':'0px';c.letterSpacing=sp+'px';c.textAlign=al;c.fillStyle=fill;c.fillText(s,x,y);const w=c.measureText(s).width;c.letterSpacing='0px';c.wordSpacing='0px';c.fontStretch='normal';return w;};
const shade=(c,x0,x1,h,a)=>{const g=c.createLinearGradient(x0,0,x1,0);g.addColorStop(0,`rgba(${VOID},${a})`);g.addColorStop(1,`rgba(${VOID},0)`);c.fillStyle=g;c.fillRect(0,0,Math.max(x0,x1),h);};
const plate=(title,sub)=>(c,w,h)=>{const g=c.createLinearGradient(0,h-130,0,h);g.addColorStop(0,`rgba(${VOID},0)`);g.addColorStop(1,`rgba(${VOID},.86)`);c.fillStyle=g;c.fillRect(0,h-130,w,130);text(c,title,28,h-54,31,INK,{title:true});text(c,sub,28,h-24,20,SOFT);};
const project=(title,l1,l2,feats,tags)=>(c,w,h)=>{shade(c,300,820,h,.8);text(c,title,40,78,44,ICE,{title:true});text(c,l1,40,121,24,INK,{b:600});text(c,l2,40,153,20,SOFT);
 let x=40;feats.forEach((f,i)=>{if(i){c.fillStyle='rgba(246,239,230,.25)';c.fillRect(x-17,190,1.5,17);}x+=text(c,f,x,206,19,INK)+34;});
 x=40;tags.forEach(t=>{c.font='600 19px BVN';const tw=c.measureText(t).width+32;c.fillStyle='rgba(6,5,11,.7)';c.strokeStyle='rgba(246,239,230,.28)';c.lineWidth=1.5;c.beginPath();c.roundRect(x,242,tw,42,5);c.fill();c.stroke();text(c,t,x+16,270,19,INK,{b:600});x+=tw+10;});};
window.Overlays={
 blackhole(c,w,h){shade(c,60,640,h,.6);text(c,'Software · Space · Curiosity',62,138,22,SOFT);
  c.font='900 88px Anybody';c.fontStretch='semi-expanded';c.fillStyle=INK;c.textAlign='left';c.fillText('Thiện Hiếu',57,240);c.fontStretch='normal';
  text(c,'Exploring the unknown',62,296,29,EMBER,{title:true});
  text(c,'Curiosity is my gravity.',62,358,24,INK);text(c,'Code is how I explore.',62,392,24,INK);text(c,'@nguyenthienhieu71',62,446,20,SOFT);},
 galaxy:plate('Milky Way','Home. Four arms, one quiet orbit.'),wormhole:plate('Wormhole','A shortcut to another sky'),
 neutron:plate('Neutron star','A city-sized lighthouse'),supernova:plate('Supernova','How a star says goodbye'),
 nebula:plate('Nebula','Where new stars begin'),asteroids:plate('Asteroid belt','Leftovers from building worlds'),
 atlas:project('Cosmos Atlas','Interactive solar system explorer.','Compare planets, discover missions, test yourself.',['Planet explorer','Missions','Quizzes'],['TypeScript','Interactive UI']),
 network:project('RepoGuide','Explore unfamiliar codebases with confidence.','Navigate files, analyze imports, find source-linked context.',['File navigation','Import analysis','Search'],['TypeScript','Developer tooling']),
 forge:project('GameForge','A workspace for indie game developers.','A React and TypeScript workspace for game development.',['Workspace','Game dev','Planning'],['React','TypeScript']),
 horizon(c,w){text(c,'Keep exploring',w/2,80,38,INK,{al:'center',title:true});},
};
// ---- Action scenes. Everything is a pure function of loop phase T, so it replays identically. ----
const TAU=Math.PI*2,fr=x=>x-Math.floor(x),clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),rnd=n=>fr(Math.sin(n*127.1+311.7)*43758.5453);
const glow=(c,x,y,r,col,a=1)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(.35,`rgba(${col},${a*.35})`);g.addColorStop(1,`rgba(${col},0)`);c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.globalCompositeOperation='source-over';};
const burst=(c,x,y,u,n,R,seed)=>{if(u<0||u>1)return;const e=1-Math.pow(1-u,3);glow(c,x,y,R*(.5+e*.7),'255,170,90',(1-u)*.95);glow(c,x,y,R*.5,'255,255,255',Math.pow(1-u,3));
 c.globalCompositeOperation='lighter';c.strokeStyle=`rgba(255,190,130,${(1-u)*.9})`;c.lineWidth=3*(1-u)+.5;c.beginPath();c.arc(x,y,R*e,0,TAU);c.stroke();
 for(let i=0;i<n;i++){const a=rnd(seed+i)*TAU,v=(.35+rnd(seed+i*3.7))*R*1.15,px=x+Math.cos(a)*v*e,py=y+Math.sin(a)*v*e,z=(1-u)*(1.5+3*rnd(seed+i*9.1));c.fillStyle=['#8fdcff','#ffb27a','#fff','#ff8a3d'][i%4];c.globalAlpha=1-u;c.beginPath();c.arc(px,py,z,0,TAU);c.fill();}c.globalAlpha=1;c.globalCompositeOperation='source-over';};
const rocket=(c,x,y,s)=>{c.save();c.translate(x,y);c.scale(s,s);let g=c.createLinearGradient(-13,0,13,0);g.addColorStop(0,'#fffaf2');g.addColorStop(.45,'#d9cfc6');g.addColorStop(1,'#6b5d5c');
 c.fillStyle='#ff8a3d';for(const k of[-1,1]){c.beginPath();c.moveTo(k*10,-30);c.lineTo(k*25,-4);c.lineTo(k*24,6);c.lineTo(k*10,-6);c.fill();}
 c.fillStyle='#2a2024';c.beginPath();c.moveTo(-8,-6);c.lineTo(8,-6);c.lineTo(10,2);c.lineTo(-10,2);c.fill();
 c.fillStyle=g;c.beginPath();c.moveTo(-12,-6);c.lineTo(-13,-62);c.quadraticCurveTo(-11,-94,0,-108);c.quadraticCurveTo(11,-94,13,-62);c.lineTo(12,-6);c.fill();
 c.save();c.clip();c.fillStyle='#ff8a3d';c.fillRect(-14,-110,28,26);c.fillStyle='#ffb27a';c.fillRect(-14,-36,28,5);c.fillStyle='rgba(20,10,14,.32)';c.fillRect(5,-110,10,110);c.restore();
 c.fillStyle='#14101c';c.strokeStyle='#f6efe6';c.lineWidth=2.5;c.beginPath();c.arc(0,-64,6.5,0,TAU);c.fill();c.stroke();c.fillStyle='#8fdcff';c.beginPath();c.arc(-2,-66,2.2,0,TAU);c.fill();c.restore();};
const rocketY=t=>t<.3?0:t<.7?7.5*(t-.3)**2:t<.76?1.2:1.2*(1-Math.min((t-.76)/.19,1))**2;
Overlays.launch=(c,w,h,T)=>{const G=h*.826,px=w/2+.087*h,ht=rocketY(T)*h,shake=T>.28&&T<.42?1:0;
 // tower
 c.strokeStyle='#5a4640';c.lineWidth=2.5;c.beginPath();for(const x of[px+34,px+52]){c.moveTo(x,G);c.lineTo(x,G-116);}for(let i=0;i<8;i++){c.moveTo(px+34,G-i*14.5);c.lineTo(px+52,G-(i+1)*14.5);}c.stroke();
 const arm=clamp((T-.2)/.07)-clamp((T-.96)/.035);c.lineWidth=4;c.strokeStyle='#a08a7c';c.beginPath();c.moveTo(px+34,G-84);c.lineTo(px+13+21*arm,G-84-9*arm);c.stroke();
 glow(c,px+43,G-120,14,'255,110,50',.35+.65*Math.max(0,Math.sin(TAU*T*8)));
 c.fillStyle='#3a2c2a';c.fillRect(px-34,G-1,92,7);
 if(ht<h*1.15)rocket(c,px+shake*1.4*Math.sin(T*900),G-2-ht,1);
 // dish tracks the rocket
 const dx=w*.83,dy=G-60,a=Math.atan2(-(ht+50),px-dx);c.strokeStyle='#c9c0c4';c.lineWidth=4;c.beginPath();c.moveTo(dx-20,G+8);c.lineTo(dx,dy);c.lineTo(dx+20,G+8);c.stroke();
 c.save();c.translate(dx,dy);c.rotate(a);const g=c.createLinearGradient(0,-34,0,34);g.addColorStop(0,'#f6efe6');g.addColorStop(1,'#7a6a66');c.fillStyle=g;c.beginPath();c.moveTo(16,-36);c.quadraticCurveTo(-24,0,16,36);c.quadraticCurveTo(4,0,16,-36);c.fill();c.lineWidth=2.5;c.strokeStyle='#f6efe6';c.beginPath();c.moveTo(-3,0);c.lineTo(27,0);c.stroke();c.fillStyle='#8fdcff';c.beginPath();c.arc(28,0,4,0,TAU);c.fill();
 for(let i=0;i<3;i++){const u=fr(T*7+i/3);c.strokeStyle=`rgba(143,220,255,${(1-u)*.75})`;c.lineWidth=2;c.beginPath();c.arc(28,0,10+u*52,-.45,.45);c.stroke();}c.restore();
 // the astronaut watches from the edge of the field
 act(c,'wonder',w*.27,G-86,250,.02*Math.sin(TAU*T),{t:T,col:[1,.55,.25],dir:[1,.1],pow:.55+.6*clamp((T-.27)/.05)*clamp((.72-T)/.05)});
 // mission clock
 const st=T<.1?'T-3':T<.2?'T-2':T<.3?'T-1':T<.7?'Lift-off':T<.95?'Booster return':'Touchdown',cnt=T<.3;
 text(c,'Mission control',w-40,52,20,SOFT,{al:'right'});text(c,st,w-40,92,34,cnt?INK:EMBER,{al:'right',title:true});
 const bw=230;c.fillStyle='rgba(246,239,230,.2)';c.fillRect(w-40-bw,108,bw,4);c.fillStyle=EMBER;c.fillRect(w-40-bw,108,bw*T,4);};
const shipY=(t,h)=>h*(.52+.2*Math.sin(TAU*t)+.12*Math.sin(TAU*3*t+1));
const rockShape=(c,x,y,r,a,seed)=>{c.save();c.translate(x,y);c.rotate(a);c.beginPath();for(let i=0;i<13;i++){const b=i/13*TAU,q=r*(.78+.34*rnd(seed+i*1.7));c.lineTo(Math.cos(b)*q,Math.sin(b)*q);}c.closePath();c.rotate(-a);const g=c.createRadialGradient(-r*.45,-r*.5,r*.1,0,0,r*1.25);g.addColorStop(0,'#d8c8b8');g.addColorStop(.45,'#7d6a60');g.addColorStop(1,'#1c1216');c.fillStyle=g;c.fill();c.strokeStyle='rgba(255,178,122,.45)';c.lineWidth=1.3;c.stroke();c.rotate(a);
 for(let i=0;i<4;i++){const b=rnd(seed+i*5)*TAU,d=r*.5*rnd(seed+i*7+1);c.fillStyle='rgba(22,12,12,.5)';c.beginPath();c.arc(Math.cos(b)*d,Math.sin(b)*d,r*(.1+.12*rnd(seed+i)),0,TAU);c.fill();}c.restore();};
const ship=(c,x,y,tilt,T)=>{c.save();c.translate(x,y);c.rotate(tilt);const L=48+14*Math.sin(TAU*T*40);let g=c.createLinearGradient(-40,0,-40-L,0);g.addColorStop(0,'#fff');g.addColorStop(.3,'#ffb27a');g.addColorStop(1,'rgba(255,90,30,0)');c.fillStyle=g;c.beginPath();c.moveTo(-38,-9);c.quadraticCurveTo(-50-L*.4,-7,-42-L,0);c.quadraticCurveTo(-50-L*.4,7,-38,9);c.fill();glow(c,-46,0,40,'255,150,70',.7);
 c.fillStyle='#ff8a3d';c.beginPath();c.moveTo(4,-10);c.lineTo(-34,-40);c.lineTo(-46,-38);c.lineTo(-30,-8);c.fill();c.fillStyle='#b8501c';c.beginPath();c.moveTo(4,10);c.lineTo(-34,40);c.lineTo(-46,38);c.lineTo(-30,8);c.fill();
 g=c.createLinearGradient(0,-16,0,16);g.addColorStop(0,'#fff');g.addColorStop(.5,'#d9cfc6');g.addColorStop(1,'#6b5d5c');c.fillStyle=g;c.beginPath();c.moveTo(58,0);c.quadraticCurveTo(20,-19,-36,-13);c.lineTo(-40,0);c.lineTo(-36,13);c.quadraticCurveTo(20,19,58,0);c.fill();c.fillStyle='#ff8a3d';c.beginPath();c.moveTo(58,0);c.quadraticCurveTo(44,-8,34,-10.5);c.lineTo(34,10.5);c.quadraticCurveTo(44,8,58,0);c.fill();
 g=c.createLinearGradient(0,-14,0,2);g.addColorStop(0,'#d8f3ff');g.addColorStop(1,'#274a66');c.fillStyle=g;c.beginPath();c.ellipse(6,-9,20,12,.08,0,TAU);c.fill();c.save();c.beginPath();c.ellipse(6,-9,19,11.5,.08,0,TAU);c.rect(-20,-50,60,40);c.clip();act(c,'brace',6,-8,112,0,{t:T,anchor:[.67,.25],col:[1,.55,.25],dir:[-1,0]});c.globalAlpha=1;c.restore();c.fillStyle='rgba(200,247,255,.22)';c.beginPath();c.ellipse(6,-9,20,12,.08,0,TAU);c.fill();c.restore();};
const HITS=[.07,.15,.22,.31,.38,.46,.53,.62,.69,.94];
Overlays.arcade=(c,w,h,T)=>{const sx=250,sy=shipY(T,h);let score=0;
 // coins sit exactly on the ship's future path
 for(let i=0;i<22;i++){const t=(i+.5)/22,u=T-t;for(const k of[u,u-1]){const x=sx+30-k*1500;if(k<0&&x<w+30){const y=shipY(t,h),sq=Math.abs(Math.cos(TAU*(T*10+i*.1)));glow(c,x,y,20,'255,178,122',.45);c.fillStyle='#ffe9cf';c.beginPath();c.moveTo(x,y-9);c.lineTo(x+2+6*sq,y);c.lineTo(x,y+9);c.lineTo(x-2-6*sq,y);c.fill();}}
  if(u>=0){score+=10;if(u<.03)glow(c,sx+34,sy,46,'255,210,160',1-u/.03);}}
 HITS.forEach((t,i)=>{const X=700+rnd(i+3)*260,fire=t-.028,Y=shipY(fire,h),u=T-t,r=24+rnd(i)*17;
  for(const k of[u,u-1])if(k<0){const x=X-k*1150;if(x<w+60)rockShape(c,x,Y,r,T*TAU*(i%2?3:-2)+i,i*13);}
  if(T>=fire&&T<t){const v=(T-fire)/.028,x=sx+60+(X-r-sx-60)*v;const g=c.createLinearGradient(x-120,0,x,0);g.addColorStop(0,'rgba(255,138,61,0)');g.addColorStop(1,'#fff');c.strokeStyle=g;c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(Math.max(sx+50,x-120),Y);c.lineTo(x,Y);c.stroke();glow(c,x,Y,30,'255,150,70',.9);}
  });
 HITS.forEach((t,i)=>{const X=700+rnd(i+3)*260,Y=shipY(t-.028,h),u=T-t;
  if(u>=0){score+=100;burst(c,X,Y,u/.085,34,72,i*50);const a=1-u/.09;if(a>0)text(c,'+100',X,Y-34-50*(1-a),23,`rgba(246,239,230,${a.toFixed(3)})`,{al:'center',b:600});}});
 // saucer: arrives, fires, loses
 const bt=.86;if(T>.68&&T<bt){const e=clamp((T-.68)/.06),x=w+90-(1-(1-e)**2)*300,y=shipY(bt-.03,h)+Math.sin(TAU*(bt-T)*9)*26*clamp((bt-.03-T)/.03);
  glow(c,x,y+12,85,'143,190,255',.55);c.fillStyle='rgba(160,240,255,.65)';c.beginPath();c.arc(x,y-6,23,Math.PI,0);c.fill();c.fillStyle='#a9c4ff';c.beginPath();c.ellipse(x,y-12,8,10,0,0,TAU);c.fill();c.fillStyle='#14101c';for(const k of[-3,3]){c.beginPath();c.ellipse(x+k,y-14,2,3.4,0,0,TAU);c.fill();}
  const g=c.createLinearGradient(0,y-12,0,y+18);g.addColorStop(0,'#f6efe6');g.addColorStop(1,'#6a4a44');c.fillStyle=g;c.beginPath();c.ellipse(x,y+2,58,14,0,0,TAU);c.fill();for(let i=-2;i<3;i++){c.fillStyle=(i+Math.floor(T*96)&1)?'#ff8a3d':'#8fdcff';c.beginPath();c.arc(x+i*20,y+4,3.4,0,TAU);c.fill();}
  for(const t of[.75,.785]){const v=(T-t)/.075;if(v>0&&v<1){const bx=x-60-v*1100,by=y+(t>.76?-1:1)*v*150;glow(c,bx,by,24,'143,200,255',1);c.fillStyle='#eaf6ff';c.beginPath();c.arc(bx,by,5,0,TAU);c.fill();}}
  if(T>bt-.03){const v=(T-bt+.03)/.03,lx=sx+60+(x-sx-100)*v;c.strokeStyle='#ffe2b4';c.lineWidth=8;c.lineCap='round';c.beginPath();c.moveTo(Math.max(sx+50,lx-220),y);c.lineTo(lx,y);c.stroke();glow(c,lx,y,44,'255,150,70',1);}}
 if(T>=bt){const y=shipY(bt-.03,h);score+=500;burst(c,w-210,y,(T-bt)/.12,80,150,900);const a=1-(T-bt)/.12;if(a>0)text(c,'+500',w-210,y+110-24*(1-a),36,`rgba(246,239,230,${a.toFixed(3)})`,{al:'center',title:true});}
 const firing=[...HITS.map(t=>t-.028),bt-.03].some(t=>T>=t&&T<t+.01);ship(c,sx,sy,(shipY(T+.004,h)-sy)*.035,T);if(firing)glow(c,sx+62,sy,40,'255,190,120',1);
 text(c,'Star Run',34,50,30,INK,{title:true});text(c,'Score '+String(score).padStart(5,'0'),w-34,48,24,EMBER,{al:'right',b:600});};
const S_=(T,k=1,p=0)=>Math.sin(TAU*(T*k+p));
const over=(name,fn)=>{const base=Overlays[name];Overlays[name]=(c,w,h,T)=>{base&&base(c,w,h,T);fn(c,w,h,T);};};
const HOT=[1,.5,.2],COLD=[.45,.75,1.05];
// what he is looking at, small and curved in the glass; draw() works in a circle of radius 1
const mirror=draw=>(c,x,y,rx,ry)=>{c.save();c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.clip();c.translate(x,y);c.scale(rx,ry);c.globalCompositeOperation='lighter';draw(c);c.restore();};
const spot=(c,x,y,r,col,a=1)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(.3,`rgba(${col},${a*.75})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);};
over('blackhole',(c,w,h,T)=>act(c,'fall',668+8*S_(T,1,.2),h*.70+10*S_(T),300,.1*S_(T,1,.1),{t:T,col:HOT,dir:[1,-.7],pow:.95}));
over('galaxy',(c,w,h,T)=>act(c,'wonder',w-160,h*.60+8*S_(T),230,.05*S_(T,1,.2),{t:T,col:[1,.72,.5],side:[.2,.35,.8],dir:[-1,-.3]}));
Overlays.wormhole=(f=>(c,w,h,T)=>{act(c,'dive',w*.70+6*S_(T,1,.3),h*.45+9*S_(T),220,.07*S_(T,1,.1),{t:T,col:COLD,side:[.5,.25,.8],dir:[-1,0]});f(c,w,h);})(Overlays.wormhole);
over('neutron',(c,w,h,T)=>act(c,'brace',w-112,h-128+7*S_(T),180,.06*S_(T,1,.2),{t:T,col:[.45,.68,1.1],side:[.2,.25,.6],dir:[-1,-.6],pow:1.1,see:mirror(c=>{spot(c,-.2,-.1,.75,'120,190,255',.9);spot(c,-.2,-.1,.3,'255,255,255');})}));
over('supernova',(c,w,h,T)=>act(c,'brace',w-112,h-128+5*S_(T,2),180,.05*S_(T,1,.2),{t:T,col:HOT,dir:[-1,-.4],pow:1.1,see:mirror(c=>{const k=clamp((T-.12)/.06)*(1-clamp((T-.9)/.1)),big=clamp((T-.15)/.2);spot(c,-.2,-.1,.4+.8*big,'255,150,80',.9*k);spot(c,-.2,-.1,.25+.15*big,'255,240,215',k);})}));
over('nebula',(c,w,h,T)=>act(c,'wonder',w*.70,h*.45+9*S_(T),210,.05*S_(T,1,.2),{t:T,col:[1,.62,.36],side:[.5,.25,.5],dir:[-.6,-1]}));
over('asteroids',(c,w,h,T)=>act(c,'dive',372+16*S_(T),150+12*S_(T,1,.3),240,.35+.06*S_(T,1,.1),{t:T,col:HOT,side:[.35,.3,.4],dir:[-.7,-.7]}));
// in the projects he has work to do: point the way, touch a node, forge a world
const ease=u=>{u=clamp(u);return u*u*(3-2*u);},drift=(T,arm)=>[arm*S_(T,2),.11*S_(T,1,.1)];
over('atlas',(c,w,h,T)=>explorer(c,'reach',1100,172+6*S_(T),212,.03*S_(T),{flip:true,bend:drift(T,.14),rim:'255,170,95',from:[-.95,-.2],see:mirror(c=>{c.strokeStyle='rgba(255,178,122,.55)';c.lineWidth=.035;for(const r of[.42,.7]){c.beginPath();c.ellipse(.1,.05,r,r*.38,.15,0,TAU);c.stroke();}spot(c,.1,.05,.42,'255,190,130');for(const[r,k,p,col]of[[.42,2,.2,'143,220,255'],[.7,1,.6,'200,160,255']]){const a=-TAU*(T*k+p);spot(c,.1+r*Math.cos(a),.05+r*.38*Math.sin(a),.16,col);}})}));
over('network',(c,w,h,T)=>{const p=explorer(c,'reach',1100,172+7*S_(T),212,-.04+.04*S_(T,1,.3),{flip:true,bend:drift(T,.18),rim:'143,220,255',from:[-.95,-.2],see:mirror(c=>{const P=[0,1,2,3,4].map(i=>{const a=TAU*(T+i/5);return[.1+.6*Math.cos(a),.02+.42*Math.sin(i*2.4)];});c.strokeStyle='rgba(143,200,255,.6)';c.lineWidth=.035;c.beginPath();P.forEach(p=>{c.moveTo(.1,.02);c.lineTo(...p);});c.stroke();P.forEach(p=>spot(c,...p,.15,'143,220,255'));spot(c,.1,.02,.32,'255,225,190');})});
 for(let i=0;i<3;i++){const u=fr(T*3+i/3);c.strokeStyle=`rgba(143,220,255,${((1-u)*.8).toFixed(3)})`;c.lineWidth=2;c.beginPath();c.arc(p[0]-4,p[1],6+u*32,0,TAU);c.stroke();}glow(c,p[0]-4,p[1],20,'160,225,255',.8);});
over('forge',(c,w,h,T)=>{const u=fr(T*6),up=u<.62?ease(u/.62):1-Math.pow((u-.62)/.38,2);explorer(c,'hammer',1070,150,226,.05*up,{bend:[-.32+.85*up],rim:'255,165,90',from:[-.9,-.4],see:mirror(c=>{const n=9,z=.115;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const x=(i-4)*z,y=(j-4)*z;if(x*x+y*y>.23)continue;const q=rnd(((i+Math.floor(T*n))%n)*3.1+j*7.7);c.fillStyle=q<.5?'rgba(60,140,230,.75)':q<.8?'rgba(255,150,50,.8)':'rgba(255,230,190,.8)';c.fillRect(x-.1-z*.42,y-z*.42,z*.84,z*.84);}const v=fr(T*6+.02);if(v<.3)spot(c,-.62,.1,.5,'255,210,140',1-v/.3);})});const X=962,Y=186,v=fr(T*6+.02);
 if(v<.5){const q=v/.5;glow(c,X,Y,72*(1-q)+8,'255,190,110',1-q);for(let i=0;i<20;i++){const b=rnd(i+3)*TAU,d=q*(30+60*rnd(i+8));glow(c,X+Math.cos(b)*d,Y+Math.sin(b)*d*.8+q*q*30,6,i%2?'255,150,60':'255,220,160',1-q);}}});
Overlays.tesseract=(c,w,h,T)=>{shade(c,120,720,h,.85);act(c,'dive',w*.70+8*S_(T,1,.2),h*.47+9*S_(T),350,.07*S_(T),{t:T,col:[1,.6,.28],side:[.4,.2,.25],dir:[.8,-.6]});
 text(c,'The tesseract',44,h-98,44,INK,{title:true});text(c,'Every line of code is a message',44,h-59,23,INK);text(c,'to someone further down the timeline.',44,h-29,23,INK);};
over('horizon',(c,w,h,T)=>act(c,'wonder',250,h*.60+4*S_(T),190,.04*S_(T,1,.2),{t:T,col:[1,.62,.36],dir:[1,.1]}));
const badge=(c,k)=>{const F=(s,z,col)=>{c.font=`bold ${z}px Arial`;c.textAlign='center';c.fillStyle=col;c.fillText(s,0,z*.36);};
 if(k=='TypeScript')F('TS',26,'#fff');if(k=='JavaScript')F('JS',26,'#191823');if(k=='CSS')F('CSS',19,'#fff');if(k=='GitHub')F('GH',24,'#fff');
 if(k=='React'){c.strokeStyle='#70dbf5';c.lineWidth=2.4;for(let i=0;i<3;i++){c.beginPath();c.ellipse(0,0,22,8.5,i*Math.PI/3,0,TAU);c.stroke();}c.fillStyle='#70dbf5';c.beginPath();c.arc(0,0,4,0,TAU);c.fill();}
 if(k=='Git'){c.save();c.rotate(Math.PI/4);c.fillStyle='#fff';c.beginPath();c.roundRect(-15,-15,30,30,4);c.fill();c.restore();c.strokeStyle=c.fillStyle='#ef634b';c.lineWidth=2.6;c.beginPath();c.moveTo(-5,-10);c.lineTo(7,2);c.moveTo(-5,-10);c.lineTo(-5,10);c.stroke();for(const[a,b]of[[-5,-10],[-5,10],[7,2]]){c.beginPath();c.arc(a,b,3.7,0,TAU);c.fill();}}};
const STACK=[['TypeScript','#3178c6',0,.08],['React','#1d2c3c',0,.58],['JavaScript','#f4db51',1,.4],['CSS','#8a4fd0',1,.9],['Git','#ef634b',2,.17],['GitHub','#2c2a36',2,.67]],RING=[[225,66],[385,98],[520,124]];
Overlays.stack=(c,w,h,T)=>{const cx=w/2,cy=h/2-14;RING.forEach(([a,b])=>{c.strokeStyle='rgba(169,196,255,.38)';c.lineWidth=1.6;c.beginPath();c.ellipse(cx,cy,a,b,0,0,TAU);c.stroke();});
 STACK.map(([n,col,k,f])=>{const a=TAU*(f+T);return{n,col,k,a,z:Math.sin(a),x:cx+RING[k][0]*Math.cos(a),y:cy+RING[k][1]*Math.sin(a),s:.88+.17*(1+Math.sin(a))};}).sort((a,b)=>a.z-b.z).forEach(o=>{const[a,b]=RING[o.k];c.lineCap='round';
  for(let i=0;i<26;i++){const q=o.a-i*.028;c.strokeStyle=`rgba(169,196,255,${.5*(1-i/26)})`;c.lineWidth=5*(1-i/26);c.beginPath();c.ellipse(cx,cy,a,b,0,q-.03,q);c.stroke();}
  c.save();c.translate(o.x,o.y);c.scale(o.s,o.s);c.fillStyle='#04040d';c.beginPath();c.arc(0,0,37,0,TAU);c.fill();c.fillStyle=o.col;c.beginPath();c.arc(0,0,34,0,TAU);c.fill();badge(c,o.n);
  c.font='600 21px BVN';c.textAlign='center';c.lineJoin='round';c.strokeStyle=`rgba(${VOID},.9)`;c.lineWidth=6;c.strokeText(o.n,0,60);c.fillStyle=INK;c.fillText(o.n,0,60);c.restore();});};
