// One full life cycle per loop: progenitor -> collapse -> flash -> expanding remnant -> fade.
void main(){vec2 p=uv();vec3 ro=vec3(0,0,-6.),rd=normalize(vec3(p,1.35));
 float t=uT;const float t0=.17;float e=max(t-t0,0.)/(1.-t0);float on=step(t0,t);
 float R=.12+2.05*pow(e,.48);float fade=on*(1.-smoothstep(.62,.985,e));vec3 col=vec3(0);float T=1.;
 if(fade>0.){float b=dot(ro,rd),D=b*b-dot(ro,ro)+R*R*2.6;if(D>0.){D=sqrt(D);float dt=2.*D/110.;float s=-b-D+dt*dither();
  for(int i=0;i<110;i++,s+=dt){vec3 q=ro+rd*s;float r=length(q);vec3 n=q/r;float x=r/R;
   float lump=fbm(n*2.3+5.,4)-.45;float xs=x-lump*.95;vec3 nq=n*3.4+vec3(1.3,-.8,1.)*xs*2.6-e*.5;float fil=ridge(nq+fbm(nq*1.5,3)*.9,6);
   float shell=exp(-pow((xs-.88)*5.5,2.)),inner=exp(-pow((xs-.52)*4.,2.));
   float d=shell*pow(smoothstep(.32,.86,fil),2.)*2.6+inner*pow(smoothstep(.4,.9,ridge(nq*1.35+9.,5)),2.)*1.4+.02*smoothstep(1.1,.2,xs);
   vec3 c=mix(vec3(1.,.72,.5)*1.4,PINK*1.35,smoothstep(.2,.65,xs));c=mix(c,VIOLET*1.6,smoothstep(.65,.9,xs));c=mix(c,CYAN*1.5,smoothstep(.88,1.08,xs));
   float hot=1.+4.*exp(-e*9.);col+=T*c*d*dt/R*.42*hot*fade;T*=exp(-d*dt/R*1.7*fade);}}}
 float q=length(p);
 // expanding shock ring
 float rs=.05+1.35*e;float tilt=length(rot(-.35)*p*vec2(1.,3.1)*mat2(1,0,0,1));vec2 pr=rot(-.35)*p;tilt=length(pr*vec2(1.,3.1));
 col+=on*mix(CYAN,vec3(.8,.85,1.2),.3)*exp(-pow((tilt-rs)*(34.-18.*e),2.))*1.5*pow(1.-e,2.2);
 // star before the blast and again as the remnant fades
 float star=t<t0?1.:smoothstep(.8,1.,e);float col0=smoothstep(.02,t0,t)*(1.-on);float pul=1.+.12*sin(TAU*uT*6.)*star;
 float sz=mix(.042,.013,pow(col0,2.))*pul;float br=mix(1.,3.6,pow(col0,3.));
 vec3 sc=mix(vec3(1.,.55,.5),vec3(.7,.85,1.3),col0);col+=star*br*sc*(3.*smoothstep(sz*1.15,sz*.8,q)+.11*sz/(q+.006)*exp(-q*3.));
 float fl=on*exp(-e*17.);col+=fl*vec3(.9,.92,1.25)*(.16/(q*q*3.+.012)*.32+.16);
 float sp=exp(-abs(p.y)*150.)*exp(-abs(p.x)*2.6)+exp(-abs(p.x)*150.)*exp(-abs(p.y)*4.);col+=sp*(fl*7.+star*br*.22)*vec3(.7,.85,1.3);
 // neutron remnant
 col+=on*(1.-star)*smoothstep(.12,.4,e)*vec3(.7,.9,1.4)*.0011/(q*q+.00022);
 col+=T*sky(rd)*1.1;outColor=vec4(col,1);}
