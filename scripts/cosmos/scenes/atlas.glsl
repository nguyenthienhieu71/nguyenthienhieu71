// Cosmos Atlas: a little solar system on real 3D orbits (whole revolutions per loop).
vec3 S=vec3(0);
void main(){vec2 p=uv()-vec2(.72,0.);vec3 ro=vec3(0,3.1,-8.6);vec3 f=normalize(-ro),rt=normalize(cross(vec3(0,1,0),f)),u=cross(f,rt);p=rot(.12)*p;vec3 rd=normalize(p.x*rt+p.y*u+1.55*f);
 vec3 col=sky(rd);float best=1e9;vec3 q=ro+rd*(-ro.y/rd.y);float rr=length(q.xz),an=atan(q.z,q.x);vec3 orb=vec3(0);
 vec3 hitc=vec3(0);bool hit=false;
 for(int i=0;i<5;i++){float fi=float(i);float R=1.05+fi*.62+.05*fi*fi;float turns=i<1?3.:i<3?2.:1.;float a=-TAU*uT*turns+fi*2.35;
  float w=.0035*length(q-ro);float ln=smoothstep(w,0.,abs(rr-R));float tail=pow(fract((an-a)/TAU),1.);orb+=ln*mix(CYAN,PINK,fi/4.)*(.12+1.1*pow(1.-tail,5.));
  vec3 c=vec3(cos(a)*R,0,sin(a)*R);float r=i==0?.1:i==1?.16:i==2?.19:i==3?.34:.25;vec3 o=ro-c;float b=dot(o,rd),D=b*b-dot(o,o)+r*r;float t=-b-sqrt(max(D,0.));
  if(i==3){vec3 N=normalize(vec3(.35,1.,-.3));float tr=dot(c-ro,N)/dot(rd,N);float r3=length(ro+rd*tr-c)/r;if(r3>1.35&&r3<2.2&&tr<best&&(D<0.||tr<t)){hit=true;best=tr;hitc=mix(VIOLET,PINK,.35)*(.06+.55*pow(noise(vec3(r3*17.)),1.5))+.03;}}
  if(D>0.&&t<best){best=t;hit=true;vec3 n=(ro+rd*t-c)/r;vec3 l=normalize(-c);float df=max(dot(n,l),0.);vec3 g=n;g.xz=rot(TAU*uT*2.)*g.xz;float k=fbm(i>2?vec3(g.y*6.+fbm(g*2.,3)*1.5,1.,1.):g*3.+fi*9.,5);
   vec3 A=i==0?vec3(.6,.45,.42):i==1?vec3(1.,.62,.4):i==2?vec3(.1,.5,.95):i==3?vec3(.6,.4,1.):vec3(.2,.75,.9);vec3 B=i==2?vec3(.5,.9,.75):i==3?vec3(1.,.6,.85):A*.35;
   hitc=mix(A,B,smoothstep(.4,.62,k))*(df*1.7+.05)+CYAN*pow(1.-max(dot(n,-rd),0.),3.)*(df+.12)*.9;}}
 float b=dot(ro,rd),D=b*b-dot(ro,ro)+.3;float ts=-b-sqrt(max(D,0.));
 col+=orb*((D>0.&&ts<length(q-ro))?0.:1.);if(hit)col=hitc;
 if(D>0.&&ts<best){vec3 n=(ro+rd*ts)/sqrt(.3);n.xz=rot(-TAU*uT)*n.xz;float g=ridge(n*3.4,5);col=mix(vec3(1.,.38,.3),vec3(1.,.85,.65),g)*(.7+2.2*g*g);}
 else if(!hit||-b<best)col+=vec3(1.,.5,.42)*.05/(max(-D,0.)+.07)*.9;
 outColor=vec4(col,1);}
