// Backdrop for the arcade run: parallax star streaks scroll whole tiles per loop.
void main(){vec2 p=uv();vec3 col=haze(normalize(vec3(p,1.3)))*1.4;
 for(int k=0;k<4;k++){float fk=float(k);float N=7.+3.*fk;vec2 g=vec2(p.x*(2.2+fk*.9)+uT*N*(k==3?3.:1.),p.y*(9.+fk*5.));vec2 c=floor(g);c.x=mod(c.x+200.*N,N);vec3 h=h33(vec3(c,fk));if(h.x>.42)continue;vec2 e=fract(g)-.5-(h.yz-.5)*.6;e*=vec2(k==3?1.6:6.,k==3?9.:4.);col+=mix(CYAN,vec3(1.,.85,.7),h.y)*exp(-dot(e,e)*(k==3?26.:34.))*(.25+h.z)*(k==3?.55:1.);}
 vec2 q=p-vec2(1.15,-.62);float d=length(q),R=.62;if(d<R){vec3 n=vec3(q/R,sqrt(1.-d*d/R/R));float l=max(dot(n,normalize(vec3(-.6,.7,.3))),0.);float b=fbm(vec3(n.y*6.+fbm(n*3.,4),2.,2.),5);col=mix(vec3(.30,.05,.04),vec3(1.,.42,.14),smoothstep(.3,.7,b))*l*.5+CYAN*pow(1.-n.z,3.)*l*.8;}else col+=mix(CYAN,VIOLET,.5)*exp(-(d-R)*16.)*.2;
 outColor=vec4(col,1);}
