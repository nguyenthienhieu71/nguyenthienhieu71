// The newer projects, one small scene each. Read together with overlays.js, whose helpers it uses.
const chip=(c,s,x=28,y=28)=>{c.font='600 17px BVN';const tw=c.measureText(s).width+26;c.fillStyle='rgba(6,5,11,.72)';c.strokeStyle='rgba(246,239,230,.3)';c.lineWidth=1.5;c.beginPath();c.roundRect(x,y,tw,36,5);c.fill();c.stroke();text(c,s,x+13,y+24,17,INK,{b:600});};
const card=(title,sub,go)=>(c,w,h)=>{const g=c.createLinearGradient(0,h-150,0,h);g.addColorStop(0,`rgba(${VOID},0)`);g.addColorStop(1,`rgba(${VOID},.92)`);c.fillStyle=g;c.fillRect(0,h-150,w,150);text(c,title,28,h-54,31,ICE,{title:true});text(c,sub,28,h-24,20,INK);chip(c,go);};
const night=(c,w,h,n=170,seed=5,top='#0b0a18')=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,top);g.addColorStop(1,'#06050b');c.fillStyle=g;c.fillRect(0,0,w,h);return T=>{for(let i=0;i<n;i++){const m=Math.pow(rnd(seed+i*2.3),4),k=rnd(seed+i)<.25?.6+.4*Math.sin(TAU*(T*(1+i%3)+rnd(i))):1;c.fillStyle=`rgba(${i%4?'215,228,255':'255,214,180'},${(.25+.75*m)*k})`;c.beginPath();c.arc(rnd(seed+i*7.1)*w,rnd(seed+i*3.7)*h,.6+1.5*m,0,TAU);c.fill();}};};

/* One Swallow: a glass shore by a black hole, and a companion who speaks in colours */
Overlays.swallow=(c,w,h,T)=>{const top=x=>248+10*Math.sin(x*.006+1)+5*Math.sin(x*.017);
 const s=c.createLinearGradient(0,206,0,262);s.addColorStop(0,'rgba(36,22,26,.96)');s.addColorStop(1,'rgba(120,58,34,.96)');c.fillStyle=s;c.fillRect(0,206,w,60);
 for(let i=0;i<46;i++){const y=209+rnd(i)*36,x=884+(rnd(i+9)-.5)*(180+(y-206)*9),l=16+rnd(i+4)*52;c.fillStyle=`rgba(255,190,120,${.12+.3*rnd(i+2)*(.5+.5*Math.sin(TAU*(T*2+rnd(i+6))))})`;c.fillRect(x-l/2,y,l,1.7);}
 const d=c.createLinearGradient(0,236,0,h);d.addColorStop(0,'#b0552b');d.addColorStop(.35,'#6d2c1b');d.addColorStop(1,'#1e0d0e');c.fillStyle=d;c.beginPath();c.moveTo(0,h);for(let x=0;x<=w;x+=12)c.lineTo(x,top(x));c.lineTo(w,h);c.fill();
 for(const[x,z,k]of[[690,64,-.2],[716,40,.15],[1120,84,.18],[1150,52,-.1],[1086,34,.1],[590,38,.1]]){const y=top(x)+6,g=c.createLinearGradient(x-9,0,x+12,0);g.addColorStop(0,'rgba(70,40,52,.95)');g.addColorStop(1,'rgba(255,168,110,.85)');c.fillStyle=g;c.beginPath();c.moveTo(x-9,y);c.lineTo(x+z*k,y-z);c.lineTo(x+11,y);c.fill();}
 shade(c,330,760,h,.86);
 c.fillStyle='rgba(8,3,6,.45)';c.beginPath();c.ellipse(985,304,50,8,.05,0,TAU);c.fill();
 act(c,'wonder',978,214,196,.012*S_(T),{t:T,col:[1,.62,.34],side:[.15,.5,.45],dir:[-.6,-.8],pow:1.1});
 const x=1062+12*S_(T,2),y=218+14*S_(T,3,.2),col=T<.5?'120,255,205':'150,215,255';glow(c,x,y,64,col,.55);glow(c,x,y,20,'235,255,248',1);for(let i=0;i<7;i++){const a=i/7*TAU+.5*S_(T,2),r=20+8*S_(T,3,i/7);c.strokeStyle=`rgba(${col},.65)`;c.lineWidth=2;c.beginPath();c.moveTo(x+5*Math.cos(a),y+5*Math.sin(a));c.quadraticCurveTo(x+r*.7*Math.cos(a+.3),y+r*.7*Math.sin(a+.3),x+r*Math.cos(a),y+r*Math.sin(a));c.stroke();}
 project('One Swallow','A 3D role-playing game about saving Earth.','A black hole is coming. Physics is your only weapon.',['5 chapters','3 worlds','2 endings'],['Play in browser','TypeScript','three.js'])(c,w,h);};

/* Event Horizon: skim the hole, gather the lights, mind the rocks */
Overlays.skim=(c,w,h,T)=>{const X=390,Y=t=>h*.44+50*Math.sin(TAU*t)+22*Math.sin(TAU*2*t+1),y=Y(T),vis=x=>clamp((x-215)/90);
 for(let i=0;i<14;i++){const t=(i+.5)/14;for(const u of[T-t,T-t-1,T-t+1]){const x=X+40-u*1500;if(x<X+36||x>w+30)continue;const q=Y(t),col=i%3?'143,220,255':'255,200,110';glow(c,x,q,24,col,.6);c.fillStyle=i%3?'#d8f3ff':'#ffe2b4';c.beginPath();c.moveTo(x,q-11);c.lineTo(x+7,q);c.lineTo(x,q+11);c.lineTo(x-7,q);c.fill();}const u=fr(T-t);if(u<.04){const a=1-u/.04;glow(c,X+40,y,50,'190,230,255',a);text(c,'+36',X+34,y-44-24*(1-a),20,`rgba(143,220,255,${a.toFixed(2)})`,{b:600,al:'center'});}}
 for(let i=0;i<5;i++){const u=fr(T+rnd(i+2)),x=w+70-u*620,up=i%2,q=up?h*.10+rnd(i)*26:h*.76+rnd(i)*22;c.globalAlpha=vis(x);rockShape(c,x,q,15+15*rnd(i+5),TAU*T*(up?1:-1)+i,i*17);c.globalAlpha=1;}
 c.save();c.translate(X,y);c.scale(1.12,1.12);ship(c,0,0,(Y(T+.01)-y)*.045,T);c.restore();
 card('Event Horizon','Fly close to a black hole. Get home in time.','Play in browser')(c,w,h);};

/* Borrowed Pull: the throw is really flown, by the same inverse square law as the preview */
const PULL={g:[[330,196,9.2e5,46]],from:[92,250],to:[560,96]};
PULL.fly=(a,v)=>{let[x,y]=PULL.from,p=v*Math.cos(a),q=v*Math.sin(a),best=1e9,P=[[x,y]];for(let i=0;i<900;i++){let ax=0,ay=0;for(const[X,Y,M,R]of PULL.g){const dx=X-x,dy=Y-y,r=Math.hypot(dx,dy);if(r<R+10)return{best:1e9,P};ax+=M*dx/r**3;ay+=M*dy/r**3;}p+=ax*.005;q+=ay*.005;x+=p*.005;y+=q*.005;if(i%3==0)P.push([x,y]);const d=Math.hypot(PULL.to[0]-x,PULL.to[1]-y);if(d<best)best=d;if(d<9)break;if(x<-60||x>720||y<-60||y>420)break;}return{best,P};};
Overlays.pull=(c,w,h,T)=>{if(!PULL.P){let b={best:1e9};for(const v of[125,140,155,170,185])for(let a=-.3;a<1.35;a+=.004){const r=PULL.fly(a,v),bend=r.P.some(p=>p[1]>250);if(r.best<9&&bend&&(!b.P||r.P.length>b.P.length))b={...r,a};}if(!b.P)throw Error('no throw reaches him');PULL.P=b.P;PULL.a=b.a;}
 const P=PULL.P,[mx,my,,R]=PULL.g[0],[hx,hy]=PULL.to;night(c,w,h,90,3)(T);
 const bend=(x,y)=>{const dx=mx-x,dy=my-y,r=Math.hypot(dx,dy)+1,k=Math.min(.8,1500/(r*r)+9/r);return[x+dx*k*.55,y+dy*k*.55];};c.strokeStyle='rgba(255,138,61,.2)';c.lineWidth=1;
 for(let x=-8;x<=w+30;x+=36){c.beginPath();for(let y=-10;y<=h+10;y+=8)c.lineTo(...bend(x,y));c.stroke();}for(let y=-8;y<=h+30;y+=36){c.beginPath();for(let x=-10;x<=w+10;x+=8)c.lineTo(...bend(x,y));c.stroke();}
 glow(c,mx,my,130,'255,150,80',.4);let g=c.createRadialGradient(mx-18,my-20,4,mx,my,R*1.1);g.addColorStop(0,'#c9a184');g.addColorStop(.6,'#7b5646');g.addColorStop(1,'#2c1a1c');c.fillStyle=g;c.beginPath();c.arc(mx,my,R,0,TAU);c.fill();c.fillStyle='rgba(40,22,24,.45)';for(const[x,y,r]of[[-14,-12,9],[14,8,12],[-8,20,6],[20,-18,5],[-28,6,5]]){c.beginPath();c.arc(mx+x,my+y,r,0,TAU);c.fill();}
 const f=clamp((T-.18)/.56),n=f*(P.length-1),i=Math.min(P.length-2,Math.floor(n)),m=n-i,x=P[i][0]+(P[i+1][0]-P[i][0])*m,y=P[i][1]+(P[i+1][1]-P[i][1])*m,aim=ease(T/.12),gone=1-ease((T-.88)/.1),got=clamp((T-.74)/.05);
 if(T<.9){c.fillStyle=`rgba(246,239,230,${.55*(T<.18?1:gone)})`;for(let k=0;k<P.length*(T<.18?aim:1)*.55;k+=5){if(k<n)continue;c.beginPath();c.arc(P[k][0],P[k][1],1.7,0,TAU);c.fill();}}
 if(T<.18){const l=34*aim;c.strokeStyle=EMBER;c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(...PULL.from);c.lineTo(PULL.from[0]-l*Math.cos(PULL.a),PULL.from[1]-l*Math.sin(PULL.a));c.stroke();}
 c.lineCap='round';for(let k=Math.max(1,i-60);k<=i;k++){c.strokeStyle=`rgba(143,220,255,${.85*gone*(1-(i-k)/60)})`;c.lineWidth=3.2;c.beginPath();c.moveTo(...P[k-1]);c.lineTo(...P[k]);c.stroke();}
 // the one adrift, waiting
 for(const r of[50,58]){c.strokeStyle=`rgba(${got>0?'255,190,120':'169,196,255'},${r==50?.5:.25})`;c.lineWidth=1.5;c.beginPath();c.arc(hx,hy,r+5*S_(T,2)*(1-got),0,TAU);c.stroke();}
 if(T>.74)burst(c,hx,hy,(T-.74)/.2,26,80,40);act(c,'fall',hx,hy+4*S_(T,2),112,.5*S_(T)+(got?.0:0),{t:T,col:[1,.62,.34],side:[.3,.4,.8],dir:[-1,.6],pow:1});
 if(T<.76||T>.97){const a=T<.18||T>.97?PULL.a:Math.atan2(P[i+1][1]-P[i][1],P[i+1][0]-P[i][0]),q=T>.97?PULL.from:[x,y];c.globalAlpha=T>.97?(T-.97)/.03:1;glow(c,q[0],q[1],24,'255,170,90',.7);c.save();c.translate(...q);c.rotate(a+Math.PI/2);c.translate(0,20);rocket(c,0,0,.4);c.restore();c.globalAlpha=1;}
 card('Borrowed Pull','Throw a ship on gravity you have borrowed.','Play in browser')(c,w,h);};

/* Near Light: every star is moved, coloured and dimmed by the real formulas */
const STARS=Array.from({length:5200},(_,i)=>{const z=2*rnd(i*1.31+.2)-1,b=rnd(i*2.17+4)*.999+rnd(i*.77)*.001,band=i%3==0;let v=[Math.sqrt(1-z*z)*Math.cos(TAU*b),Math.sqrt(1-z*z)*Math.sin(TAU*b),z];if(band){const q=TAU*b,k=(rnd(i*5.3)-.5)*.35;v=[.42*Math.cos(q)+k*.9,Math.sin(q)*.75-k*.4,.9*Math.cos(q)];const l=Math.hypot(...v);v=v.map(e=>e/l);}return{v,m:Math.pow(rnd(i*3.3+1),band?9:6)};});
Overlays.nearlight=(c,w,h,T)=>{const e=.5-.5*Math.cos(TAU*T),B=.36+.6*Math.pow(e,.8),G=1/Math.sqrt(1-B*B),cx=w*.52,cy=h*.42,F=h*.62;c.fillStyle='#06050b';c.fillRect(0,0,w,h);
 glow(c,cx,cy,250,'70,120,255',.12+.3*e);c.globalCompositeOperation='lighter';
 for(const{v,m}of STARS){const k=(v[2]+B)/(1+B*v[2]);if(k<.12)continue;const s=Math.sqrt(1-k*k)/Math.max(1e-6,Math.hypot(v[0],v[1])),x=cx+F*v[0]*s/k,y=cy+F*v[1]*s/k;if(x<-9||x>w+9||y<-9||y>h+9)continue;
  const D=1/(G*(1-B*k)),t=clamp((D-.55)/2.2),L=Math.min(1,(.16+m)*Math.pow(D,1.25)*.62);if(L<.03)continue;const col=t<.3?[255,120+300*t,70+430*t]:[255-150*(t-.3),215-20*t,215+40*t];c.fillStyle=`rgba(${col.map(q=>q|0).join()},${L.toFixed(2)})`;const r=.7+1.5*m*Math.sqrt(D);c.beginPath();c.arc(x,y,r,0,TAU);c.fill();if(m>.55&&L>.4)glow(c,x,y,r*6,col.map(q=>q|0).join(),.3);c.globalCompositeOperation='lighter';}
 c.globalCompositeOperation='source-over';act(c,'dive',w*.61+3*S_(T,3),h*.47+4*S_(T,2),176,.05*S_(T),{t:T,col:[.4+.1*e,.7,1.1+.2*e],side:[.7,.2,.12],dir:[-.6,-.8],pow:.6+.7*e});
 card('Near Light','Fly past real stars at close to light speed.','Open in browser')(c,w,h);text(c,(B*100).toFixed(1)+'%',w-28,54,32,ICE,{al:'right',title:true});text(c,'the speed of light',w-28,80,17,SOFT,{al:'right'});};

/* Colliding Galaxies: a small Toomre simulation. It runs forward, then back, as the project can */
const GX={N:44000,S:72};
GX.make=()=>{const{N,S}=GX,m=[1,.62],eps=.12,dt=.02,sub=6,C=[[-1.2,-.5,0,.34,-.10,.03],[1.94,.81,.2,-.55,.16,-.05]],n0=N*.62|0,P=new Float32Array(N*6),tilt=[[.55,.25],[-.9,.7]];
 const F=(x,y,z,X,Y,Z,M)=>{const a=X-x,b=Y-y,d=Z-z,r=a*a+b*b+d*d+eps,k=M/(r*Math.sqrt(r));return[a*k,b*k,d*k];};
 for(let i=0;i<N;i++){const g=i<n0?0:1,r=.015+(g?.8:1.15)*Math.pow(rnd(i*1.7+.3),.8),a=TAU*rnd(i*2.9+1.1),v=Math.sqrt(m[g]*r*r/Math.pow(r*r+eps,1.5)),[t,u]=tilt[g],z=(rnd(i*4.1)-.5)*.05,R=(x,y,z)=>{const y1=y*Math.cos(t)-z*Math.sin(t),z1=y*Math.sin(t)+z*Math.cos(t);return[x*Math.cos(u)+z1*Math.sin(u),y1,-x*Math.sin(u)+z1*Math.cos(u)];};P.set([...R(r*Math.cos(a),r*Math.sin(a),z).map((q,k)=>q+C[g][k]),...R(-v*Math.sin(a),v*Math.cos(a),0).map((q,k)=>q+C[g][k+3])],i*6);}
 GX.snap=[];const c=C.map(q=>[...q]);for(let s=0;s<S;s++){const o=new Float32Array(N*2);for(let i=0;i<N;i++){o[i*2]=P[i*6];o[i*2+1]=P[i*6+1]*.86+P[i*6+2]*.5;}GX.snap.push(o);
  for(let q=0;q<sub;q++){const f=F(...c[0].slice(0,3),...c[1].slice(0,3),1);for(let k=0;k<3;k++){c[0][k+3]+=f[k]*m[1]*dt;c[1][k+3]-=f[k]*m[0]*dt;}const near=Math.exp(-((c[0][0]-c[1][0])**2+(c[0][1]-c[1][1])**2+(c[0][2]-c[1][2])**2));for(let k=3;k<6;k++){const e=(c[1][k]-c[0][k])*near*.45*dt;c[0][k]+=e*m[1]/1.62;c[1][k]-=e*m[0]/1.62;}for(const b of c)for(let k=0;k<3;k++)b[k]+=b[k+3]*dt;
   const[a,b]=c;for(let i=0;i<N*6;i+=6){const x=P[i],y=P[i+1],z=P[i+2];let ax=a[0]-x,ay=a[1]-y,az=a[2]-z,r=ax*ax+ay*ay+az*az+eps,k=m[0]/(r*Math.sqrt(r)),X=ax*k,Y=ay*k,Z=az*k;ax=b[0]-x;ay=b[1]-y;az=b[2]-z;r=ax*ax+ay*ay+az*az+eps;k=m[1]/(r*Math.sqrt(r));X+=ax*k;Y+=ay*k;Z+=az*k;P[i+3]+=X*dt;P[i+4]+=Y*dt;P[i+5]+=Z*dt;P[i]+=P[i+3]*dt;P[i+1]+=P[i+4]*dt;P[i+2]+=P[i+5]*dt;}}}
 GX.n0=n0;};
Overlays.collide=(c,w,h,T)=>{if(!GX.snap)GX.make();const s=(.5-.5*Math.cos(TAU*T))*(GX.S-1.001),i=s|0,f=s-i,A=GX.snap[i],B=GX.snap[i+1],W=w,H=h,buf=GX.buf||=new Float32Array(W*H*3);buf.fill(0);const K=92,cx=w*.45,cy=h*.41;
 for(let j=0;j<GX.N;j++){const x=cx+K*(A[j*2]*(1-f)+B[j*2]*f),y=cy+K*(A[j*2+1]*(1-f)+B[j*2+1]*f),X=x|0,Y=y|0;if(x<0||y<0||X>=W-1||Y>=H-1)continue;const g=j<GX.n0,p=j%23==0,r0=rnd(j*1.7+.3),q=p?[1.9,.55,1.15]:g?[.55+.6*(1-r0),.62+.3*(1-r0),1.05]:[1.1,.72,.46+.3*r0],fx=x-X,fy=y-Y;for(const[a,b,k]of[[0,0,(1-fx)*(1-fy)],[1,0,fx*(1-fy)],[0,1,(1-fx)*fy],[1,1,fx*fy]]){const o=((Y+b)*W+X+a)*3;buf[o]+=q[0]*k;buf[o+1]+=q[1]*k;buf[o+2]+=q[2]*k;}}
 const G=GX.cv||=Object.assign(document.createElement('canvas'),{width:W,height:H}).getContext('2d'),im=G.createImageData(W,H);for(let j=0,o=0;j<W*H;j++,o+=3){for(let k=0;k<3;k++)im.data[j*4+k]=255*(1-Math.exp(-buf[o+k]*.42));im.data[j*4+3]=255;}G.putImageData(im,0,0);
 night(c,w,h,80,8)(T);c.globalCompositeOperation='lighter';c.drawImage(G.canvas,0,0);c.filter='blur(7px)';c.globalAlpha=.75;c.drawImage(G.canvas,0,0);c.filter='none';c.globalAlpha=1;c.globalCompositeOperation='source-over';
 act(c,'wonder',w-82,h-112+5*S_(T),150,.05*S_(T,1,.2),{t:T,col:[.75,.7,1],side:[.5,.3,.2],dir:[-1,-.7],pow:1});card('Colliding Galaxies','Crash two galaxies, then run time backwards.','Open in browser')(c,w,h);};

/* Tonight: the winter sky at its real coordinates (hours, degrees, size) */
const SKY={Betelgeuse:[5.919,7.41,3],Bellatrix:[5.418,6.35,2],Mintaka:[5.533,-.3,1.9],Alnilam:[5.604,-1.2,2.1],Alnitak:[5.679,-1.94,2],Saiph:[5.796,-9.67,1.9],Rigel:[5.242,-8.2,3.1],Sirius:[6.752,-16.72,4],Mirzam:[6.378,-17.96,2],Wezen:[7.14,-26.39,2],Adhara:[6.977,-28.97,2.2],Aludra:[7.402,-29.3,1.6],Aldebaran:[4.599,16.51,2.8],Elnath:[5.438,28.6,2.1],Tianguan:[5.627,21.14,1.5],Ain:[4.477,19.18,1.4],Gamma:[4.33,15.63,1.4],Lambda:[4.011,12.49,1.4]};
const FIG=[['Orion','Betelgeuse Bellatrix Mintaka Rigel Saiph Alnitak Betelgeuse|Mintaka Alnilam Alnitak'],['Canis Major','Mirzam Sirius Wezen Adhara|Wezen Aludra'],['Taurus','Lambda Gamma Aldebaran Tianguan|Gamma Ain Elnath']];
Overlays.tonight=(c,w,h,T)=>{const at=n=>{const[a,d]=SKY[n];return[w*.40-(a-5.65)*15*5.6,h*.36-(d-1)*4.7];};night(c,w,h,230,21,'#0a1230')(T);const m=c.createLinearGradient(w*.05,h,w*.55,0);m.addColorStop(0,'rgba(120,140,230,0)');m.addColorStop(.5,'rgba(130,150,235,.13)');m.addColorStop(1,'rgba(120,140,230,0)');c.fillStyle=m;c.fillRect(0,0,w,h);
 const u=T*3,k=Math.floor(u)%3,on=ease(fr(u)/.18)*(1-ease((fr(u)-.86)/.14));let mid=[0,0];
 FIG.forEach(([name,L],i)=>{const a=i==k?on:0;c.lineWidth=1.6+a*.6;for(const l of L.split('|')){c.strokeStyle=`rgba(${a?'255,190,125':'169,196,255'},${.26+.6*a})`;c.beginPath();l.split(' ').forEach(n=>c.lineTo(...at(n)));c.stroke();}});
 for(const n in SKY){const[x,y]=at(n),s=SKY[n][2],col=/Betel|Aldeb/.test(n)?'255,190,130':'205,225,255';glow(c,x,y,s*5.5,col,.6);c.fillStyle='#fff';c.beginPath();c.arc(x,y,s*.75,0,TAU);c.fill();}
 const main=['Betelgeuse','Sirius','Aldebaran'][k],[x,y]=at(main);c.strokeStyle=`rgba(255,138,61,${on})`;c.lineWidth=2.2;c.beginPath();c.arc(x,y,13+10*(1-on),0,TAU);c.stroke();text(c,FIG[k][0],x+(k==1?22:20),y+(k==1?6:-14),19,`rgba(255,200,145,${on.toFixed(2)})`,{b:600});
 c.fillStyle='#070610';c.beginPath();c.moveTo(0,h);for(let q=0;q<=w;q+=8)c.lineTo(q,h-62-34*Math.pow(q/w,2)-7*Math.sin(q*.013)-3*Math.sin(q*.041));c.lineTo(w,h);c.fill();
 const lift=[.12,.0,.30],a=lift[(k+2)%3]+(lift[k]-lift[(k+2)%3])*ease(fr(u)/.2);explorer(c,'reach',w-92,h-154+3*S_(T,2),168,.10,{flip:true,bend:[-a-.22,.05*S_(T,2)],rim:'150,185,255',from:[-.7,-.7]});
 card('Tonight','What to see in the sky, when, and where to look.','Open in browser')(c,w,h);};

/* Music of the Worlds: TRAPPIST-1. The seven years stand almost exactly as 24:15:9:6:4:3:2, so the loop closes on the beat */
const WORLD=[[24,'255,190,90'],[15,'255,214,110'],[9,'140,235,170'],[6,'120,230,220'],[4,'120,200,255'],[3,'130,165,255'],[2,'150,130,255']];
Overlays.music=(c,w,h,T)=>{night(c,w,h,90,31)(T);const cx=w*.42,cy=h*.40,q=.62;glow(c,cx,cy,170,'255,110,50',.35);c.lineCap='round';let last=0;
 WORLD.forEach(([n,col],i)=>{const R=46+i*27,ph=fr(T*n),since=ph/n*L_,amp=(2.2+i*.55)*Math.exp(-since*2.6),nk=5+i;last=i==6?Math.exp(-since*2.6):last;
  c.strokeStyle=`rgba(${col},${.28+.6*Math.min(1,amp/3)})`;c.lineWidth=1.5+.35*amp;c.beginPath();for(let j=0;j<=180;j++){const a=j/180*TAU,r=R+amp*Math.sin(a*nk)*Math.cos(since*34);c.lineTo(cx+r*Math.cos(a),cy+q*r*Math.sin(a));}c.stroke();
  const a=Math.PI/2-TAU*T*n,len=Math.min(1.5,TAU*n/150);for(let j=0;j<16;j++){const b=a+len*j/16;c.strokeStyle=`rgba(${col},${.8*(1-j/16)})`;c.lineWidth=5*(1-j/16)+1;c.beginPath();c.ellipse(cx,cy,R,R*q,0,b,b+len/16+.01);c.stroke();}
  const x=cx+R*Math.cos(a),y=cy+q*R*Math.sin(a);glow(c,x,y,20,col,.7);c.fillStyle=`rgb(${col})`;c.beginPath();c.arc(x,y,4+i*.35,0,TAU);c.fill();if(amp>.6)glow(c,cx,cy+q*R,26,col,Math.min(1,amp/3));});
 c.strokeStyle='rgba(255,178,122,.5)';c.lineWidth=1.4;c.beginPath();c.moveTo(cx,cy+16);c.lineTo(cx,cy+q*220);c.stroke();
 let g=c.createRadialGradient(cx-5,cy-5,2,cx,cy,21);g.addColorStop(0,'#ffe2b4');g.addColorStop(.5,'#ff8a3d');g.addColorStop(1,'#d8431e');c.fillStyle=g;c.beginPath();c.arc(cx,cy,20,0,TAU);c.fill();
 const p=explorer(c,'reach',w-74,h*.47+3*S_(T,2),166,0,{flip:true,bend:[.10*S_(T,2),.1*S_(T)],rim:'255,170,110',from:[-.9,-.3]});for(let i=0;i<3;i++){const u=fr(T*4+i/3);c.strokeStyle=`rgba(150,130,255,${(.75*(1-u)).toFixed(2)})`;c.lineWidth=2;c.beginPath();c.arc(p[0],p[1],5+u*26,0,TAU);c.stroke();}
 card('Music of the Worlds','Hear 350 real planetary systems as music.','Listen in browser')(c,w,h);};

/* Forty Seconds of Shade: a star fires, a hat gets in the way, and a planet sits in its shadow */
const LAND=[[.10,-.42,.34,.22],[.22,.10,.20,.34],[.48,-.18,.24,.20],[.66,.34,.30,.18],[.84,-.30,.22,.30],[.93,.42,.16,.14]];
const globe=(c,x,y,R,T,sea,land,lit)=>{c.save();c.beginPath();c.arc(x,y,R,0,TAU);c.clip();c.fillStyle=sea;c.fillRect(x-R,y-R,2*R,2*R);c.fillStyle=land;for(const[u,v,a,b]of LAND)for(const k of[-1,0,1]){const q=(fr(u+T)+k)*4-2;if(Math.abs(q)>1.5)continue;c.beginPath();c.ellipse(x+q*R,y+v*R,a*R*Math.sqrt(Math.max(.05,1-q*q*.4)),b*R,.3,0,TAU);c.fill();}
 const g=c.createRadialGradient(x+lit[0]*R,y+lit[1]*R,R*.1,x+lit[0]*R*.4,y+lit[1]*R*.4,R*1.5);g.addColorStop(0,'rgba(255,255,255,.22)');g.addColorStop(.4,'rgba(6,5,11,.05)');g.addColorStop(1,'rgba(6,5,11,.86)');c.fillStyle=g;c.fillRect(x-R,y-R,2*R,2*R);c.restore();};
Overlays.shade=(c,w,h,T)=>{night(c,w,h,190,11)(T);const sx=1262,sy=192,hx=962,R=98,beat=.86+.14*S_(T,3);
 // the light, everywhere but behind the hat
 c.save();c.beginPath();c.rect(0,0,w,h);c.moveTo(hx,sy-R);c.lineTo(0,sy-R*1.12);c.lineTo(0,sy+R*1.12);c.lineTo(hx,sy+R);c.closePath();c.clip('evenodd');
 const g=c.createLinearGradient(w,0,430,0);g.addColorStop(0,`rgba(206,232,255,${.78*beat})`);g.addColorStop(.35,`rgba(112,170,240,${.46*beat})`);g.addColorStop(1,'rgba(60,90,190,0)');c.fillStyle=g;c.fillRect(0,0,w,h);
 c.globalCompositeOperation='lighter';for(let i=0;i<150;i++){const u=fr(rnd(i)+T*(1+i%3)),x=w+140-u*980,a=(i/150-.5)*1.5,y=sy+a*(sx-x+60)*.62,l=60+130*rnd(i+3),k=clamp((x-600)/260);if(y<-20||y>h+20)continue;c.strokeStyle=`rgba(${i%5?'214,236,255':'255,214,170'},${(.10+.38*rnd(i+8))*k})`;c.lineWidth=1+1.8*rnd(i+1);c.beginPath();c.moveTo(x,y);c.lineTo(x-l,y+a*l*.62);c.stroke();}
 c.restore();
 globe(c,690,sy,43,T,'#1f5f9e','#4f9a5c',[.5,-.5]);c.strokeStyle='rgba(143,220,255,.5)';c.lineWidth=2;c.beginPath();c.arc(690,sy,44.5,0,TAU);c.stroke();
 act(c,'wonder',822,sy-4+5*S_(T,1,.2),138,-.10+.03*S_(T),{t:T,col:[.62,.82,1],side:[.35,.4,.7],dir:[.9,-.2],pow:.8});
 // a palm-leaf hat from the side, its point to the star
 c.save();c.translate(hx,sy);c.rotate(.018*S_(T,2));glow(c,58,0,150,'255,226,190',.55*beat);
 const f=c.createLinearGradient(0,-R,0,R);f.addColorStop(0,'#ffe0a4');f.addColorStop(.35,'#d99a4c');f.addColorStop(1,'#6d3c1c');c.fillStyle=f;c.beginPath();c.moveTo(66,0);c.lineTo(0,-R);c.ellipse(0,0,17,R,0,-TAU/4,TAU/4,true);c.closePath();c.fill();
 c.strokeStyle='rgba(74,36,14,.5)';c.lineWidth=1.3;for(let i=1;i<9;i++){const k=i/9;c.beginPath();c.ellipse(66*(1-k),0,17*k,R*k,0,-TAU/4,TAU/4);c.stroke();}
 c.strokeStyle='rgba(74,36,14,.28)';for(let i=-7;i<=7;i++){const a=i/7*TAU/4*.97;c.beginPath();c.moveTo(66,0);c.lineTo(17*Math.cos(a),R*Math.sin(a));c.stroke();}
 c.fillStyle='#24120e';c.beginPath();c.ellipse(0,0,17,R,0,0,TAU);c.fill();c.strokeStyle='#ffb468';c.lineWidth=2.6;c.stroke();
 c.strokeStyle='rgba(235,245,255,.95)';c.lineWidth=2.4;c.beginPath();c.moveTo(2,-R);c.lineTo(67,0);c.lineTo(2,R);c.stroke();c.restore();
 glow(c,sx,sy,300,'205,230,255',.95*beat);
 project('Forty Seconds of Shade','A 3D adventure about bringing the Earth a hat.','A star is about to fire. Nobody can stop light.',['5 chapters','2 endings','Original score'],['Play in browser','Godot','GLSL'])(c,w,h);};

/* Light Delay: two people write, the words cross, and both notes come out the same */
Overlays.delay=(c,w,h,T)=>{night(c,w,h,200,29)(T);const E=[742,84],M=[1010,190],on=u=>ease(u/.05),gone=1-ease((T-.93)/.06),near=[on(T-.04),on(T-.10)],far=[on(T-.57),on(T-.61)];
 glow(c,E[0],E[1],104,'90,170,255',.55);globe(c,E[0],E[1],44,T,'#1f5f9e','#4f9a5c',[.6,.5]);
 glow(c,1150,470,420,'255,140,80',.42);globe(c,1150,470,250,0,'#b5622f','#8a4522',[-.5,-.8]);
 act(c,'wonder',1112,166+2*S_(T,2),158,.03*S_(T),{t:T,col:[1,.66,.42],side:[.35,.45,.7],dir:[-.7,-.7]});
 const dx=M[0]-E[0]-120,dy=M[1]-E[1]-22,at=u=>[E[0]+62+dx*u,E[1]+26+dy*u],tilt=Math.atan2(dy,dx);
 for(const[d,col,off]of[[1,'143,220,255',9],[-1,'255,178,122',-9]])for(let i=0;i<9;i++){const u=(T-.08-i*.02)/.38;if(u<0||u>1)continue;const v=d>0?u:1-u,[x,y]=at(v),k=Math.min(1,u*9,(1-u)*9),nx=-Math.sin(tilt)*(off+(rnd(i+3)-.5)*12),ny=Math.cos(tilt)*(off+(rnd(i+3)-.5)*12),L=26*d;c.lineWidth=2.4;const g=c.createLinearGradient(x+nx,y+ny,x+nx-L*Math.cos(tilt),y+ny-L*Math.sin(tilt));g.addColorStop(0,`rgba(${col},${k})`);g.addColorStop(1,`rgba(${col},0)`);c.strokeStyle=g;c.beginPath();c.moveTo(x+nx,y+ny);c.lineTo(x+nx-L*Math.cos(tilt),y+ny-L*Math.sin(tilt));c.stroke();c.fillStyle=`rgba(255,255,255,${k})`;c.beginPath();c.arc(x+nx,y+ny,2.3,0,TAU);c.fill();}
 const note=(x,y,name,paper,dark,a,b)=>{c.fillStyle=paper;c.beginPath();c.roundRect(x,y,190,88,7);c.fill();text(c,name,x+13,y+24,15,dark,{title:true});for(const[i,s,k]of[[0,'Dust storm. Stay in.',a],[1,'Cleaning the panels.',b]]){c.globalAlpha=k*gone;c.fillStyle=i?'rgba(255,150,84,.30)':'rgba(70,160,230,.26)';c.fillRect(x+10,y+34+i*24,170*k,20);text(c,s,x+13,y+49+i*24,15.5,dark,{b:600});c.globalAlpha=1;}};
 note(836,22,'Earth','#e6f1f8','#12283a',near[0],far[1]);note(822,214,'Mars','#fae6d8','#3a1c12',far[0],near[1]);
 project('Light Delay','A shared notebook that still works on Mars.','Up to 22 light-minutes apart. Nobody waits.',['CRDT','Sync protocol','Fuzzer'],['Open in browser','TypeScript','SQLite'])(c,w,h);};
