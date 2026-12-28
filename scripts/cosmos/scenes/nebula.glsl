// Volumetric gas pillars, lit by a young cluster hidden behind them.
vec3 LP=vec3(.5,1.35,.7);
float dens(vec3 q){vec3 w=q+.05*vec3(sin(TAU*uT+q.y*2.),cos(TAU*uT+q.x*2.),0.);
 float big=fbm(vec3(w.x*1.25+4.,w.z*1.25,2.),4)-.45;float n=fbm(w*vec3(2.4,1.7,2.4)+vec3(3.,1.,7.),6)-.47;float r=ridge(w*vec3(3.6,2.2,3.6)+5.,4)-.4;
 float top=-.12+.28*q.z+big*2.5-.22*q.x;return clamp((top-q.y+n*1.5+r*.5)*3.4,0.,1.);}
void main(){vec2 p=uv();float s=TAU*uT;vec3 ro=vec3(.36*sin(s),.05+.07*cos(s),-4.2);vec3 f=normalize(vec3(0,.02,0)-ro),rt=normalize(cross(vec3(0,1,0),f)),u=cross(f,rt);vec3 rd=normalize(p.x*rt+p.y*u+1.5*f);
 vec3 col=vec3(0);float T=1.;float t=2.5+dither()*.045;
 for(int i=0;i<84;i++){vec3 q=ro+rd*t;float d=dens(q);if(d>.01){vec3 L=LP-q;float ld=length(L);L/=ld;float sh=0.;for(int k=1;k<5;k++)sh+=dens(q+L*.11*float(k));
   float lit=exp(-sh*1.25);vec3 amb=mix(VIOLET*.05,PINK*.035,smoothstep(-.9,.6,q.y));vec3 c=amb+lit*mix(vec3(1.,.62,.6),PINK*1.1,smoothstep(.7,1.9,ld))*1.15/(.45+ld*ld*.7);
   c+=CYAN*.28*pow(max(1.-d,0.),2.)*lit;float al=1.-exp(-d*.36);col+=T*al*c;T*=1.-al;}
  t+=.042;if(T<.01)break;}
 vec3 d=rd;float g=fbm(d*3.+vec3(2.,5.,1.),6),g2=ridge(d*2.6+vec3(9.),6);
 vec3 bg=INDIGO*.25+VIOLET*.22*pow(smoothstep(.3,.8,g),1.4)+CYAN*.22*pow(smoothstep(.3,.85,g2),2.)*smoothstep(-.25,.35,rd.y+.1)+PINK*.14*pow(smoothstep(.4,.8,fbm(d*4.+20.,5)),1.5);
 vec3 lp=LP-ro;vec2 ls=vec2(dot(lp,rt),dot(lp,u))/dot(lp,f)*1.5;
 bg+=mix(CYAN,vec3(1,.8,.95),.5)*.004/(dot(p-ls,p-ls)+.035);
 for(int i=0;i<7;i++){vec3 h=h33(vec3(float(i),3.,9.));vec2 e=p-ls-(h.xy-.5)*vec2(.3,.22);float q2=dot(e,e);bg+=vec3(.85,.92,1.25)*(.00009*(1.+3.*h.z))/(q2+.00003)+vec3(.6,.8,1.2)*.5*h.z*(exp(-abs(e.x)*260.-abs(e.y)*22.)+exp(-abs(e.y)*260.-abs(e.x)*22.));}
 col+=T*(bg+stars(rd)*1.5);outColor=vec4(col,1);}
