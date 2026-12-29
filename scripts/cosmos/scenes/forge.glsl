// GameForge: a voxel world being forged out of light. The world turns once per loop.
const float R=15.;
int mat(ivec3 c){vec3 q=vec3(c)+.5;float r=length(q);if(r>R+5.)return 0;vec3 n=q/r;float h=fbm(n*2.1+vec3(11.,3.,5.),4);float H=R-3.+max(floor((h-.46)*26.),0.);if(r>H+.5){return 0;}
 if(h<.465)return 1;if(H>R+.8)return 4;return H>R-1.5?3:2;}
void main(){vec2 p=uv()-vec2(.74,0.);vec3 ro=vec3(0,17.,-54.);vec3 f=normalize(-ro),rt=normalize(cross(vec3(0,1,0),f)),u=cross(f,rt);vec3 rd=normalize(p.x*rt+p.y*u+1.42*f);
 vec3 col=sky(rd);float d0=length(ro-rd*dot(ro,rd));float gl=max(d0-R+1.,0.);col+=mix(VIOLET,CYAN,.35)*.35*exp(-gl*.3);
 // orbit ring made of cubes
 vec3 wro=ro,wrd=rd;float a=TAU*uT;ro.xz=rot(a)*ro.xz;rd.xz=rot(a)*rd.xz;vec3 L=normalize(vec3(-.6,.65,-.55));L.xz=rot(a)*L.xz;
 float b=dot(ro,rd),D=b*b-dot(ro,ro)+400.;float best=1e9;if(D>0.){float t=-b-sqrt(D);vec3 s=ro+rd*t;ivec3 c=ivec3(floor(s));vec3 iv=1./abs(rd);ivec3 st=ivec3(sign(rd));vec3 sd=(sign(rd)*(vec3(c)-s)+sign(rd)*.5+.5)*iv;vec3 m=vec3(0);int k=0;
  for(int i=0;i<110;i++){k=mat(c);if(k>0)break;m=step(sd.xyz,sd.yzx)*step(sd.xyz,sd.zxy);sd+=m*iv;c+=ivec3(m)*st;}
  if(k>0){vec3 n=-m*sign(rd);float tt=t+dot(m,sd-iv);best=tt;vec3 h=ro+rd*tt;float df=max(dot(n,L),0.);
   if(df>0.){vec3 s2=h+n*.01;ivec3 c2=ivec3(floor(s2));vec3 iv2=1./abs(L);vec3 sL=sign(L);vec3 e=(sL*(vec3(c2)-s2)+sL*.5+.5)*iv2;for(int i=0;i<14;i++){vec3 m2=step(e.xyz,e.yzx)*step(e.xyz,e.zxy);e+=m2*iv2;c2+=ivec3(m2*sL);if(mat(c2)>0){df*=.12;break;}}}
   vec3 fr=fract(h);vec3 ed=min(fr,1.-fr)+abs(n);float bev=smoothstep(.0,.09,min(ed.x,min(ed.y,ed.z)));float v=h33(vec3(c)).x;
   vec3 A=k==1?vec3(.05,.24,.62):k==2?vec3(.42,.07,.05):k==3?vec3(1.,.34,.08):vec3(1.,.80,.52);A*=.75+.5*v;float ao=clamp(length(vec3(c))/(R+1.),.5,1.);
   col=A*(df*1.25+.13*ao)*(.62+.38*bev);if(k==1)col+=CYAN*.07*(.5+.5*sin(TAU*uT*2.+v*TAU));if(k==4)col+=PINK*.3*step(.8,v)*2.;}}
 for(int i=0;i<44;i++){vec3 h=h33(vec3(float(i),6.,2.)),g=h33(vec3(float(i),9.,4.));float an=-TAU*uT+float(i)/44.*TAU+h.x*.1;float rr=24.+h.y*4.;vec3 c=vec3(cos(an)*rr,(h.z-.5)*2.+cos(an)*4.5,sin(an)*rr);float sz=.28+.55*g.x;
  vec3 o=wro-c;vec3 iv=1./wrd,nn=iv*o,k=abs(iv)*sz,t1=-nn-k,t2=-nn+k;float tN=max(max(t1.x,t1.y),t1.z),tF=min(min(t2.x,t2.y),t2.z);if(tN<tF&&tN>0.&&tN<best){best=tN;vec3 n=-sign(wrd)*step(t1.yzx,t1.xyz)*step(t1.zxy,t1.xyz);vec3 cc=mix(CYAN,PINK,g.y);col=cc*(.55+1.6*max(dot(n,normalize(vec3(-.6,.65,-.55))),0.))*(g.z>.6?1.9:.8);}}
 outColor=vec4(col,1);}
