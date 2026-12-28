// Schwarzschild black hole: photon paths are integrated, so the lensed disk and photon ring are real optics.
vec4 disk(vec3 p,vec3 rd){float r=length(p.xz);if(r<2.5||r>11.5)return vec4(0);
 float a=atan(p.z,p.x),lr=log(r),d=0.,W=0.;
 for(int i=0;i<2;i++){float ph=fract(uT+float(i)*.5),w=1.-abs(2.*ph-1.);float an=a+(ph-.5)*13./pow(r,1.5)*2.2+lr*1.5;
  vec3 q=vec3(cos(an)*1.9,sin(an)*1.9,lr*13.+float(i)*20.);float n=fbm(q,5);float s=noise(vec3(cos(an)*1.1,sin(an)*1.1,lr*46.+float(i)*9.));
  d+=w*pow(smoothstep(.2,.78,n),1.6)*(.45+.95*s);W+=w*w;}
 d/=sqrt(W);
 float edge=smoothstep(2.5,3.1,r)*smoothstep(11.5,6.,r);
 vec3 vel=normalize(vec3(-p.z,0,p.x));float beta=.58/sqrt(r*.42);float dop=1./(1.+beta*dot(vel,rd));dop=dop*dop*dop;
 float heat=pow(2.9/r,2.1);
 vec3 c=mix(PINK*1.1,VIOLET*1.5,smoothstep(3.,8.5,r));
 c=mix(c,vec3(1.,.72,.62)*1.5,smoothstep(.35,.95,heat));
 c=mix(c,vec3(.5,.85,1.35),smoothstep(1.1,2.2,dop)*.85);
 return vec4(c*d*edge*(heat*2.5+.3)*dop,clamp(d*edge*1.5,0.,.9));}
void main(){vec2 p=uv();p-=vec2(.42,.02);p=rot(.23)*p;
 vec3 ro=vec3(0,2.05,-19.);vec3 f=normalize(-ro),rt=normalize(cross(vec3(0,1,0),f)),u=cross(f,rt);vec3 rd=normalize(p.x*rt+p.y*u+1.35*f);
 vec3 x=ro,v=rd;vec3 h=cross(x,v);float h2=dot(h,h);vec3 col=vec3(0);float T=1.;float minr=99.;bool cap=false;
 x+=v*6.;
 for(int i=0;i<420;i++){float r2=dot(x,x),r=sqrt(r2);minr=min(minr,r);if(r<1.01){cap=true;break;}if(r>24.&&dot(x,v)>0.)break;
  float dt=clamp(.07*(r-.75),.012,.55);vec3 a0=-1.5*h2*x/(r2*r2*r);
  vec3 vh=v+a0*dt*.5;vec3 nx=x+vh*dt;float r2b=dot(nx,nx);v=vh-.75*h2*nx/(r2b*r2b*sqrt(r2b))*dt;
  if(x.y*nx.y<0.){vec3 hit=mix(x,nx,x.y/(x.y-nx.y));vec4 d=disk(hit,normalize(v));col+=T*d.rgb;T*=1.-d.a;}
  float rr=length(nx.xz);float th=exp(-abs(nx.y)*5.)*smoothstep(2.4,3.6,rr)*smoothstep(10.,4.,rr);col+=T*th*dt*mix(PINK,VIOLET,smoothstep(3.,7.,rr))*.05;
  x=nx;if(T<.01)break;}
 if(!cap)col+=T*sky(normalize(v))*1.25;
 col+=T*vec3(.75,.7,1.)*.5*exp(-pow((minr-1.5)*9.,2.))*(cap?0.:1.);
 outColor=vec4(col,1);}
