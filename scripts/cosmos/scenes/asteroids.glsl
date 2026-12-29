// Asteroid belt around a ringed world. Rocks advance K cells per loop with a K-periodic identity.
const vec3 SUN=normalize(vec3(-.62,.42,-.45));
vec3 PC=vec3(3.3,.35,7.2);const float PR=2.15;
float rock(vec3 q,vec3 h,int lod){float R=length(q);if(R>1.7)return R-1.3;q*=vec3(1.+.35*h.x,1.+.5*h.y,1.);vec3 s=h*40.;
 float d=length(q)-.86-.42*(noise(q*1.35+s)-.5)*1.5;d+=.17*(abs(noise(q*2.7+s+9.)-.5)-.2);
 if(lod>0){for(int i=0;i<5;i++){vec3 c=normalize(h33(vec3(float(i),h.x*99.,h.y*77.))-.5);float cr=.2+.26*h33(vec3(float(i),h.z*55.,3.)).x;float e=length(q-c*.9)/cr;d+=cr*.2*(smoothstep(1.,.0,e))-cr*.07*exp(-pow((e-1.05)*6.,2.));}
  d-=.055*(fbm(q*6.+s,lod>1?5:3)-.5);if(lod>1)d-=.02*(noise(q*34.)-.5);}
 return d*.62;}
// lane: x spacing, depth, height, size, speed (cells per loop)
float lanes(vec3 q,int lod,out float id){float D=1e9;id=0.;
 for(int k=0;k<6;k++){float fk=float(k);float z=(k<1?-2.6:k<2?-.9:k<3?1.2:k<4?3.:k<5?5.2:8.);float sp=k<1?4.2:k<2?3.1:k<3?2.4:k<4?1.9:k<5?1.5:1.25;float K=3.;
  float sx=q.x+.0*fk+uT*sp*(k<3?1.:K)+fk*1.37;float c0=floor(sx/sp);
  for(int j=-1;j<2;j++){float c=c0+float(j);if(abs(sx-(c+.5)*sp)>sp*1.1)continue;vec3 h=h33(vec3(k<3?1.:mod(c,K),fk*7.+3.,5.)),h2=h33(vec3(k<3?2.:mod(c,K),fk*7.+4.,9.));
   float yy=-.42-.17*(z)*.35+(h.y-.5)*(.55+.12*fk)-(k==0?.28:0.);float sz=(k==0?.3:k==1?.36:k==2?.27:.13+.17*h2.x);
   vec3 o=vec3(sx-(c+.5+(h.x-.5)*.5)*sp,q.y-yy,q.z-z-(h.z-.5)*.8)/sz;float L=length(o);if(L>2.2){D=min(D,(L-1.5)*sz);continue;}
   float an=TAU*uT*(h2.y>.5?1.:-1.)+h2.z*6.;vec3 ax=normalize(h2-.45);o=mix(ax*dot(o,ax),o,cos(an))+cross(ax,o)*sin(an);
   float d=rock(o,h,lod)*sz;if(d<D){D=d;id=h2.x+fk;}}}
 return D;}
float sph(vec3 ro,vec3 rd,vec3 c,float r){vec3 o=ro-c;float b=dot(o,rd),D=b*b-dot(o,o)+r*r;return D<0.?-1.:-b-sqrt(D);}
void main(){vec2 p=uv();vec3 ro=vec3(0,.55,-6.2);vec3 rd=normalize(vec3(p.x,p.y-.1,1.45));vec3 col=vec3(0);float T=1.;
 float t=2.,id;bool hit=false;for(int i=0;i<150;i++){float d=lanes(ro+rd*t,t<6.?1:0,id);if(d<.0009*t){hit=true;break;}t+=d;if(t>17.)break;}
 float tp=sph(ro,rd,PC,PR);
 if(hit&&(tp<0.||t<tp)){vec3 q=ro+rd*t;float x;vec2 e=vec2(.0011*t*.8,0);int l=2;vec3 n=normalize(vec3(lanes(q+e.xyy,l,x)-lanes(q-e.xyy,l,x),lanes(q+e.yxy,l,x)-lanes(q-e.yxy,l,x),lanes(q+e.yyx,l,x)-lanes(q-e.yyx,l,x)));
  float df=max(dot(n,SUN),0.);float s=1.,tt=.03;if(df>0.)for(int i=0;i<18;i++){float d=lanes(q+n*.004+SUN*tt,0,x);s=min(s,9.*d/tt);tt+=clamp(d,.015,.2);if(s<.01||tt>1.6)break;}s=clamp(s,0.,1.);
  vec3 al=mix(vec3(.20,.17,.17),vec3(.34,.24,.19),fract(id*7.3));vec3 rim=PINK*pow(1.-max(dot(n,-rd),0.),3.)*.55*max(dot(n,normalize(vec3(.8,.1,.5))),0.)*2.;
  col=al*(df*s*vec3(1.3,1.05,.85)*2.1+VIOLET*.09*(.6+.4*n.y)+CYAN*.09*max(-n.x,0.))+rim;col=mix(col,INDIGO*.5+VIOLET*.09,smoothstep(7.,17.,t)*.75);T=0.;}
 if(T>0.){vec3 N=normalize(vec3(.28,1.,-.32));float tr=dot(PC-ro,N)/dot(rd,N);vec3 rq=ro+rd*tr-PC;float rr=length(rq)/PR;float ra=0.;vec3 rc=vec3(0);
  if(tr>0.&&rr>1.28&&rr<2.35){float bn=.35+.65*fbm(vec3(rr*17.,1.,1.),4)+.35*(noise(vec3(rr*90.,2.,2.))-.5);ra=smoothstep(1.28,1.36,rr)*smoothstep(2.35,2.2,rr)*(1.-.85*smoothstep(.022,.0,abs(rr-1.86)))*clamp(bn*1.25-.15,0.,1.);
   rc=mix(CYAN*.8+.12,PINK*.9+.16,smoothstep(1.3,2.3,rr));rc=mix(rc,vec3(.95,.72,.5),.4)*.62;if(sph(ro+rd*tr,SUN,PC,PR)>0.)rc*=.05;}
  bool front=tr<tp||tp<0.;if(ra>0.&&front){col+=T*rc*ra;T*=1.-ra*.85;}
  if(tp>0.){vec3 q=ro+rd*tp,n=(q-PC)/PR;float la=dot(n,N);vec3 g=n;float a=atan(dot(n,normalize(cross(N,vec3(0,0,1)))),dot(n,cross(N,normalize(cross(N,vec3(0,0,1))))));
   float sw=fbm(vec3(cos(a)*1.4,sin(a)*1.4,la*7.),5);float bd=fbm(vec3(la*9.+sw*1.8,3.,sw),5);vec3 c=mix(vec3(.34,.07,.05),vec3(1.,.50,.20),smoothstep(.3,.7,bd));c=mix(c,vec3(1.,.82,.56),smoothstep(.56,.78,fbm(vec3(la*13.+sw*2.6,9.,1.),4))*.65);
   float df=max(dot(n,SUN),0.);float ts=dot(PC-q,N)/dot(SUN,N);if(ts>0.){float r2=length(q+SUN*ts-PC)/PR;df*=1.-.6*smoothstep(1.28,1.36,r2)*smoothstep(2.35,2.2,r2);}
   float fr=1.-max(dot(n,-rd),0.);col+=T*(c*df*1.0+c*VIOLET*.03+mix(CYAN,VIOLET,.35)*pow(fr,3.)*(df*1.7+.08));T=0.;}
  if(ra>0.&&!front&&tp<0.){col+=T*rc*ra;T*=1.-ra*.85;}
  vec3 o=PC-ro;float cl=length(o-rd*dot(o,rd))/PR;if(tp<0.)col+=T*mix(CYAN,VIOLET,.5)*exp(-(cl-1.)*13.)*.34*smoothstep(-.7,.7,dot(normalize(rd*dot(o,rd)-o),SUN));}
 // drifting dust in the belt plane
 float du=exp(-pow((p.y+.13)*5.5,2.));col+=T*du*(VIOLET*.11+PINK*.05)*fbm(vec3(p*5.,1.),4);
 vec3 sd=normalize(vec3(rd.xy,rd.z));col+=T*sky(sd)*1.1;outColor=vec4(col,1);}
