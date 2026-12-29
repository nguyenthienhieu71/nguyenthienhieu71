// Countdown, lift-off, and the booster coming home. Rocket height matches rocketY() in overlays.js.
float ry(float t){if(t<.3)return 0.;if(t<.7)return 7.5*(t-.3)*(t-.3);if(t<.76)return 1.2;float u=min((t-.76)/.19,1.);return 1.2*(1.-u)*(1.-u);}
float burn(float t){return smoothstep(.27,.31,t)*(1.-smoothstep(.68,.72,t))+.8*smoothstep(.76,.79,t)*(1.-smoothstep(.945,.96,t));}
void main(){vec2 p=uv();const float G=-.326;vec2 pad=vec2(.087,G);float h=ry(uT),f=burn(uT)*(.9+.1*sin(TAU*uT*37.));vec2 rk=pad+vec2(0,h+.02);
 vec3 col=sky(normalize(vec3(p.x,p.y+.2,1.5)))*1.15;col+=mix(VIOLET*.3,PINK*.3,smoothstep(.35,-.3,p.y))*exp(-(p.y-G)*3.6);
 vec2 pc=vec2(-.72,.16);float pr=.2;vec2 q=p-pc;float d=length(q);
 if(d<pr){vec3 n=vec3(q/pr,sqrt(1.-d*d/pr/pr));vec3 g=n;g.xy=rot(.4)*g.xy;float b=fbm(vec3(g.y*7.+fbm(g*2.5,4)*1.6,4.,1.),5);float l=max(dot(n,normalize(vec3(.6,.5,.45))),0.);col=mix(vec3(.30,.05,.04),vec3(1.,.48,.18),smoothstep(.3,.7,b))*l*.9+CYAN*pow(1.-n.z,3.)*l;}
 else col+=mix(CYAN,VIOLET,.5)*exp(-(d-pr)*22.)*.22;
 float glow=f*.0045/(dot(p-rk,p-rk)+.006);col+=vec3(1.,.6,.55)*glow*.5;
 for(int i=0;i<4;i++){float fi=float(i);float y=G+.16-.05*fi+(.17-.035*fi)*(fbm(vec3(p.x*(2.2+fi*.8)+fi*9.,fi,1.),6)-.42)*1.6;if(p.y<y){float e=y-p.y;vec3 m=mix(vec3(.10,.028,.035),vec3(.008,.006,.012),fi/3.);col=m*(.7+.7*fbm(vec3(p*24.,fi),4))+mix(VIOLET,PINK,.4)*.11*exp(-e*34.)*(1.-fi*.2)+vec3(1.,.5,.42)*f*.05*exp(-abs(p.x-rk.x)*2.2)*exp(-e*7.)/(1.+h*5.);}}
 if(p.y<G+.004*noise(vec3(p.x*40.,1.,1.))){float e=G-p.y;col=vec3(.03,.016,.022)*(.6+.8*fbm(vec3(p.x*9./(.25+e),1./(.06+e),3.),5))+vec3(1.,.55,.45)*f*.35*exp(-pow((p.x-rk.x)*(2.6+h),2.))/(1.+h*9.)+VIOLET*.03*exp(-e*30.);}
 // exhaust column and pad smoke
 float s1=smoothstep(.27,.38,uT)*(1.-smoothstep(.5,.75,uT)),s2=.55*smoothstep(.87,.94,uT)*(1.-smoothstep(.94,.995,uT));float sm=max(s1,s2);
 if(sm>0.){vec2 r=p-pad;float age=uT<.8?uT-.27:uT-.87;float w=.1+1.5*age;vec3 np=vec3(abs(r.x)*4.5-age*9.,r.y*6.-age*2.,uT*5.);float n=fbm(np+fbm(np*1.4,4)*1.2,6);
  float puff=exp(-pow(r.x/(w+.12),2.))*exp(-max(r.y,0.)/(.05+.16*age+.05*exp(-r.x*r.x*30.)))*smoothstep(-.09,-.02,r.y);
  float cw=.018+.05*max(age,0.);float colm=s1*exp(-pow((r.x+.03*(n-.5))/cw,2.))*smoothstep(h+.02,h-.05,r.y)*step(0.,r.y)*.75;
  float a=clamp((max(puff*1.5*sm,colm)+(n-.5)*.9*min(1.,sm*2.)*smoothstep(.02,.3,max(puff,colm)))*1.35,0.,.96)*smoothstep(0.,.2,max(puff*sm*1.5,colm));
  float lit=f*.05/(dot(p-rk,p-rk)+.03);vec3 c=mix(vec3(.10,.07,.08),vec3(.60,.46,.40),smoothstep(.3,.75,n))*.8+vec3(1.,.5,.4)*lit*(.3+n)*.7;col=mix(col,c,a);}
 vec2 e=p-rk;e.y+=.012;float L=.15*f;float fl=smoothstep(.0125*(1.-clamp(-e.y/L,0.,1.))+.001,0.,abs(e.x))*step(e.y,0.)*step(-L,e.y)*step(.05,f)*step(G-.01,p.y);
 col+=fl*mix(vec3(1.,.95,1.),mix(CYAN,PINK,.6)*1.5,clamp(-e.y/L,0.,1.))*7.;outColor=vec4(col,1);}
