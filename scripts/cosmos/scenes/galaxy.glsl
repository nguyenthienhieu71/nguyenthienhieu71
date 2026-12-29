// Four-armed spiral. The density field is 4-fold symmetric, so a quarter turn loops perfectly.
float arms(vec3 p,out float dust,out float hii){float r=length(p.xz)+1e-3,a=atan(p.z,p.x)-uT*TAU*.25;float lr=log(r);float ps=4.*(a+2.7*lr);
 vec3 q=vec3(cos(ps),sin(ps),0.);float w=fbm(vec3(q.xy*1.1,lr*5.),4)-.5;float n=fbm(vec3(q.xy*2.6,lr*13.)+vec3(0,p.y*3.,0),5);
 float s=.5+.5*cos(ps+w*3.4);float arm=pow(s,2.6);float s2=.5+.5*cos(ps*1.-1.15+w*4.2);dust=pow(s2,2.5)*smoothstep(.34,.56,n)*smoothstep(.35,.9,r);
 hii=pow(s,5.)*smoothstep(.6,.74,fbm(vec3(q.xy*4.,lr*17.+9.),3));
 return (arm*(.08+4.2*pow(n,2.4))+.07)*exp(-r*.72)*smoothstep(4.6,3.,r);}
void main(){vec2 p=uv();p-=vec2(.0,.0);p=rot(-.2)*p;vec3 ro=vec3(0,3.1,-7.);vec3 f=normalize(-ro),rt=normalize(cross(vec3(0,1,0),f)),u=cross(f,rt);vec3 rd=normalize(p.x*rt+p.y*u+1.42*f);
 vec3 col=vec3(0);float T=1.;const float H=.42;float t0=(ro.y-H)/-rd.y,t1=(ro.y+H)/-rd.y;
 if(t1>0.&&t0<30.){float dt=(t1-t0)/44.;float t=t0+dt*.5;for(int i=0;i<44;i++,t+=dt){vec3 q=ro+rd*t;float r=length(q.xz);if(r>5.)continue;
  float bulge=exp(-dot(q*vec3(1,1.5,1),q*vec3(1,1.5,1))*5.5);float hh=.055+.05*exp(-r*2.);float z=exp(-q.y*q.y/(2.*hh*hh));if(z<.004&&bulge<.004)continue;
  float du,hi;float d=arms(q,du,hi)*z;du*=exp(-q.y*q.y/.0022)*smoothstep(4.4,2.,r);
  vec3 c=mix(vec3(1.,.72,.62),mix(VIOLET*1.5+.08,CYAN*1.05,smoothstep(1.,3.,r)),smoothstep(.15,1.1,r));
  col+=T*dt*(c*d*6.5+PINK*hi*z*exp(-r*.5)*9.+vec3(1.,.66,.5)*bulge*4.6);
  T*=exp(-dt*(du*42.+d*1.5));}
  // resolved stars inside the disk plane
  vec3 q=ro+rd*(-ro.y/rd.y);float r=length(q.xz);float du,hi;float d=arms(q,du,hi);float a=-uT*TAU*.25;q.xz=rot(-a)*q.xz;
  vec2 fold=q.xz;if(fold.x*fold.y<0.)fold=vec2(-fold.y,fold.x);if(fold.x<0.)fold=-fold;
  for(int k=0;k<2;k++){vec2 g=fold*(k==0?26.:52.);vec3 h=h33(vec3(floor(g),float(k)));vec2 e=fract(g)-.5-(h.xy-.5)*.7;col+=T*step(.45,h.z)*pow(h.x,3.)*exp(-dot(e,e)*55.)*mix(vec3(.7,.85,1.3),vec3(1.2,.8,1.1),h.y)*d*11.;}
 }
 col+=T*(stars(rd)+haze(rd)*.7);outColor=vec4(col,1);}
