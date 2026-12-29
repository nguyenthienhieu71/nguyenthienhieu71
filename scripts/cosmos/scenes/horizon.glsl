// Footer: dawn breaking over a quiet world, with aurora.
void main(){vec2 p=uv();float R=5.2;vec2 c=vec2(0,-R-.2);vec2 q=p-c;float r=length(q),h=r-R;float ph=TAU*uT;float sx=p.x-.0;float day=exp(-sx*sx*1.1);
 vec3 col=sky(normalize(vec3(p.x,p.y+.35,1.5)))*1.1;float a=q.x/R;
 float br=.9+.1*sin(ph);
 if(h>0.){col+=mix(CYAN,VIOLET,smoothstep(0.,.16,h))*exp(-h*17.)*(.15+.75*day)+vec3(1.,.8,.6)*exp(-h*70.)*day*1.2+PINK*exp(-h*7.)*day*.13;
  float au=0.;for(int i=0;i<3;i++){float fi=float(i);float x=a*9.+fi*4.;float y0=.05+.045*fi+.035*sin(x*1.7+ph+fi*2.)+.018*sin(x*4.1-ph*2.);float d=h-y0;au=smoothstep(-.008,.006,d)*exp(-max(d,0.)*13.)*(.35+.65*pow(noise(vec3(x*7.,sin(ph)*.6+fi,cos(ph)*.6)),1.5))*(.35+.65*noise(vec3(x*.8,2.+fi,sin(ph)*.4)));
   col+=au*mix(i==0?vec3(1.,.55,.2):i==1?CYAN:VIOLET*1.3,PINK,smoothstep(0.,.16,d))*.38;}}
 else{float dp=-h;vec2 g=vec2(a*3.4,dp*9.);float n=fbm(vec3(g.x*3.+uT*0.,g.y*(1.+dp),2.),6);col=mix(INDIGO*.22,VIOLET*.2,n)*(.4+day*1.1);col+=mix(CYAN,PINK,.4)*exp(-dp*26.)*(.12+1.3*day)*(.4+n);
  float ct=smoothstep(.62,.8,fbm(vec3(g*2.4,8.),4));vec2 cc=vec2(a*75.,dp*70.);vec3 k=h33(vec3(floor(cc),1.));vec2 e=fract(cc)-.5-(k.xy-.5)*.5;col+=ct*step(.4,k.z)*exp(-dot(e,e)*22.)*mix(AMBER,vec3(1.,.8,.6),k.x)*1.5*smoothstep(.0,.07,dp);}
 float s=length((p-vec2(0,-.196))*vec2(1,1.));col+=vec3(1.,.86,.66)*br*(.0035/(s*s+.0016))+vec3(1.,.8,.6)*br*1.1*exp(-abs(p.y+.196)*95.)*exp(-abs(p.x)*2.1);
 outColor=vec4(col,1);}
