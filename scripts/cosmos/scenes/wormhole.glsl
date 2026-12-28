// Ellis wormhole: rays with l<0 at the end came out in the other universe.
vec3 other(vec3 d){d.xz=rot(1.3)*d.xz;float a=ridge(d*1.1+fbm(d*1.6,4)*1.3+vec3(8.),6),b=fbm(d*2.6+3.,6);
 vec3 c=vec3(.01,.03,.08)+CYAN*.8*pow(smoothstep(.35,.85,a),2.4)+vec3(.1,.95,.8)*.35*smoothstep(.5,.8,b)+VIOLET*.5*smoothstep(.45,.8,fbm(d*3.+40.,5));
 vec3 s=normalize(vec3(.35,.12,1.));float m=max(dot(d,s),0.);c+=vec3(1.,.85,.75)*(pow(m,900.)*30.+pow(m,40.)*.9);return c+stars(d.yzx)*2.2;}
void main(){vec2 p=uv();float sw=TAU*uT;vec2 off=vec2(.0,.015);p-=off;
 float yaw=.34*sin(sw),pit=.13*cos(sw)+.1;float L=6.2;float b=1.1;
 vec3 P=vec3(sin(yaw)*cos(pit),sin(pit),-cos(yaw)*cos(pit));vec3 f=-P,rt=normalize(cross(vec3(0,1,0),f)),u=cross(f,rt);vec3 rd=normalize(p.x*rt+p.y*u+1.42*f);
 vec3 e1=P;float cr=dot(rd,e1);vec3 e2=rd-cr*e1;float st=length(e2);e2/=max(st,1e-5);
 float l=L,ph=0.,vl=cr,r=sqrt(l*l+b*b),h=r*st;float minl=99.;
 for(int i=0;i<340;i++){float r2=l*l+b*b;float dt=.035+.05*abs(l)*.6;float al=h*h*l/(r2*r2);float vm=vl+al*dt*.5;l+=vm*dt;float rb=l*l+b*b;vl=vm+h*h*l/(rb*rb)*dt*.5;ph+=h/(.5*(r2+rb))*dt;minl=min(minl,abs(l));if(abs(l)>16.)break;}
 float rr=sqrt(l*l+b*b);float cs=vl*sign(l),sn=h/rr;vec3 er=cos(ph)*e1+sin(ph)*e2,et=-sin(ph)*e1+cos(ph)*e2;vec3 d=normalize(er*vl*(l>0.?1.:-1.)+et*sn);
 vec3 col=l>0.?sky(d)*1.35:other(d);
 float rim=exp(-minl*minl*26.);float ang=atan(p.y,p.x);
 float q=length(p);float fl=0.;for(int i=0;i<2;i++){float t=fract(uT+float(i)*.5),w=1.-abs(2.*t-1.);float a2=ang+q*5.-t*1.4;fl+=w*ridge(vec3(cos(a2)*2.,sin(a2)*2.,q*7.-t*1.2+float(i)*30.),5);}
 float R=.268;float x=q-R;float halo=exp(-max(x,0.)*15.)*smoothstep(-.012,.006,x);
 vec3 gc=mix(CYAN,PINK,smoothstep(-.25,.25,p.x*.8+p.y*.5));gc=mix(gc,VIOLET*1.5,.35);
 col+=gc*halo*pow(fl,2.4)*2.6+mix(gc,vec3(1),.35)*exp(-x*x*9000.)*.9+gc*rim*.12;
 outColor=vec4(col,1);}
