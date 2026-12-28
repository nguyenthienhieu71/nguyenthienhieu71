// Pulsar: tilted dipole field, sweeping beams and a Crab-style equatorial wind.
void main(){vec2 p=uv();p=rot(-.28)*p;vec3 ro=vec3(0,1.15,-7.4);vec3 f=normalize(-ro),rt=normalize(cross(vec3(0,1,0),f)),u=cross(f,rt);vec3 rd=normalize(p.x*rt+p.y*u+1.42*f);
 float a=TAU*uT;vec3 m=normalize(vec3(sin(.62)*cos(a),cos(.62),sin(.62)*sin(a)));vec3 m1=normalize(cross(m,vec3(cos(a+1.57),0.,sin(a+1.57)))),m2=cross(m,m1);
 const float R=.42;float b=dot(ro,rd),c=dot(ro,ro)-R*R,D=b*b-c;float tH=D>0.?-b-sqrt(D):1e9;vec3 col=vec3(0);
 float t=3.6+dither()*.05;for(int i=0;i<230;i++){if(t>min(tH,12.))break;vec3 q=ro+rd*t;float r=length(q);float dt=clamp(.03*r,.014,.07);vec3 n=q/r;float cm=dot(n,m),s2=max(1.-cm*cm,1e-4);
  // beams
  float ax=abs(dot(q,m)),w=.035+.075*ax;float d2=max(r*r-ax*ax,0.);float n1=noise(vec3(ax*3.2-uT*12.*0.,cm>0.?1.:5.,1.));float beam=exp(-d2/(w*w))*smoothstep(.3,.6,ax)*exp(-ax*.42);
  float pulse=.65+.5*pow(.5+.5*cos(ax*5.-TAU*4.*uT),3.);col+=dt*beam*pulse*mix(vec3(.75,.92,1.3),mix(CYAN,VIOLET,smoothstep(1.,4.,ax)),smoothstep(.3,1.6,ax))*5.2;
  // field lines: L-shells x azimuth
  float L=r/s2;float az=atan(dot(q,m2),dot(q,m1));float g=az*12./TAU;float ga=abs(fract(g)-.5);float dl=(.5-ga)*TAU/12.*r*sqrt(s2);
  float sh=0.;for(int k=0;k<3;k++){float L0=1.1+float(k)*.85;float e=(L-L0)*s2/sqrt(1.+3.*cm*cm)*1.;sh+=exp(-(e*e+dl*dl)*1900.*(1.-.22*float(k)))*(1.-.2*float(k));sh+=.012*exp(-e*e*300.);}
  float run=.55+.6*pow(.5+.5*cos(acos(clamp(cm,-1.,1.))*4.-TAU*2.*uT+floor(g)*2.1),4.);col+=dt*sh*run*mix(VIOLET*1.6,PINK,smoothstep(.8,3.,r))*7.5;
  // wind torus
  float rr=length(q.xz);float wv=.5+.5*cos(rr*6.-TAU*2.*uT);float an=atan(q.z,q.x);float tor=exp(-q.y*q.y*70./(1.+rr*.4))*smoothstep(.8,1.6,rr)*exp(-(rr-1.)*.62);
  if(tor>.004)col+=dt*tor*(.18+.9*wv*wv*wv)*(.35+1.1*noise(vec3(cos(an)*3.,sin(an)*3.,rr*3.)))*mix(CYAN,VIOLET*1.3,smoothstep(1.,4.,rr))*.2;
  t+=dt;}
 if(tH<1e8){vec3 q=ro+rd*tH,n=q/R;float fr=1.-max(dot(n,-rd),0.);float cm=abs(dot(n,m));vec3 l=vec3(dot(n,m1),dot(n,m2),dot(n,m));float g=ridge(l*4.5,5);
  col+=mix(vec3(.25,.55,1.2),vec3(.8,.95,1.25),g)*(.7+1.9*g*g)+vec3(1.3,1.3,1.5)*4.*smoothstep(.86,.97,cm)+CYAN*pow(fr,2.5)*3.;}
 else col+=sky(rd)*1.1+vec3(.4,.65,1.2)*.03/(max(-D,0.)*.6+.04)*.35;
 outColor=vec4(col,1);}
