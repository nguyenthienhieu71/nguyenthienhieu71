// Endless rooms of glowing shelves. Planes repeat every unit, and the camera falls one unit per loop.
float ln(float x,float w,float px){return smoothstep(w+px,w-px*.5,abs(x));}
vec3 shelf(vec2 q,float px,float seed){ // q.x along the shelf, q.y up
 vec2 c=fract(q);float rows=5.,row=floor(c.y*rows),y=fract(c.y*rows);float n=22.;float k=floor(c.x*n);vec3 h=h33(vec3(k,row,seed));float x=fract(c.x*n);
 float top=.5+.38*h.x;float aa=px*n;float body=smoothstep(.04,.04+aa,x)*smoothstep(.96,.96-aa,x)*step(.1,y)*smoothstep(top,top-px*rows,y)*step(.12,h.z);
 vec3 bc=mix(mix(VIOLET*.8,PINK*.8,h.y),AMBER*.9,step(.72,h.x));vec3 col=bc*body*(.1+.55*h.y*h.y);
 col+=bc*3.*body*step(.86,h.z)*(.6+.4*sin(TAU*(uT*2.+h.x)));
 float r=min(y,1.-y)/rows;col+=mix(AMBER,PINK,.4)*1.1*ln(r,.004,px);vec2 e=min(c,1.-c);return col+vec3(1.,.66,.36)*2.6*(ln(e.x,.009,px)+ln(e.y,.009,px));}
vec3 threads(vec2 q,float px,vec3 c){vec2 e=.5-abs(fract(q)-.5);vec2 g=.5-abs(fract(q*6.)-.5);float pu=.4+1.6*pow(.5+.5*cos(TAU*(q.x+q.y-uT*2.)),10.);return c*(2.4*(ln(e.x,.008,px)+ln(e.y,.008,px))+.22*pu*(ln(g.x/6.,.0016,px)+ln(g.y/6.,.0016,px)));}
void main(){vec2 p=uv();float a=TAU*uT;vec3 rd=normalize(vec3(p,.82));rd.xy=rot(.2+.07*sin(a))*rd.xy;rd.xz=rot(.42+.05*cos(a))*rd.xz;rd.yz=rot(.16)*rd.yz;vec3 ro=vec3(.5+.05*sin(a),.52,uT);vec3 col=vec3(0);
 for(int ax=0;ax<3;ax++){float o=ro[ax],d=rd[ax],s=d>0.?1.:-1.;if(abs(d)<1e-3)continue;float first=d>0.?floor(o)+1.:ceil(o)-1.;
  for(int k=0;k<9;k++){float t=(first+s*float(k)-o)/d;if(t>11.)break;vec3 q=ro+rd*t;float px=.0011*t/max(abs(d),.12);float fog=exp(-t*.5)*(1.-smoothstep(7.,11.,t))*smoothstep(.0,.25,abs(d));
   if(k==0||k==1||k==3)col+=fog*(ax==0?shelf(q.zy,px,1.):ax==1?threads(q.xz,px,VIOLET*1.4):threads(q.xy,px,CYAN));else col+=fog*threads(ax==0?q.zy:ax==1?q.xz:q.xy,px,ax==0?PINK:ax==1?VIOLET*1.4:CYAN);}}
 col+=INDIGO*.14;outColor=vec4(col*.62,1);}
