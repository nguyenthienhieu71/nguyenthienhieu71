// RepoGuide: a codebase as a constellation; signals travel along the imports.
float seg(vec2 p,vec2 a,vec2 b,out float h){vec2 q=p-a,d=b-a;h=clamp(dot(q,d)/dot(d,d),0.,1.);return length(q-d*h);}
vec3 nodeP(int i){float g=float(i);if(i==0)return vec3(0);if(i<6){float a=g*TAU/5.;return vec3(cos(a),.75*sin(g*2.4),sin(a))*1.15;}float a=g*2.39996;float y=1.-2.*(g-5.5)/15.;return vec3(cos(a)*sqrt(1.-y*y),y*.82,sin(a)*sqrt(1.-y*y))*2.15;}
void main(){vec2 p=uv()-vec2(.74,0.);vec3 col=sky(normalize(vec3(uv(),1.4)))*.9;float s=TAU*uT;vec2 P[21];float Z[21];
 for(int i=0;i<21;i++){vec3 q=nodeP(i);q.xz=rot(s)*q.xz;q.yz=rot(-.32)*q.yz;float z=6.4+q.z;P[i]=q.xy/z*1.32;Z[i]=1.-smoothstep(4.2,8.6,z);}
 for(int i=1;i<21;i++){int j=i<6?0:1+(i*2)%5;for(int k=0;k<2;k++){if(k==1){if(i<6)j=1+i%5;else if(i%3==0)j=6+(i+4)%15;else break;}
  float h;float d=seg(p,P[i],P[j],h);float z=mix(Z[i],Z[j],h);vec3 c=mix(k==0?CYAN:VIOLET,PINK,h*.8);col+=c*(.0000028/(d*d+.0000035))*(.18+z*.95);
  float ph=fract(uT*2.+float(i)*.37);vec2 g=mix(P[j],P[i],ph);float e=dot(p-g,p-g);col+=vec3(.8,.95,1.3)*.00002/(e+.000012)*z*sin(PI*ph);}}
 for(int i=0;i<21;i++){float d=length(p-P[i]);float r=(i==0?.046:i<6?.022:.013)*(.6+.75*Z[i]);vec3 c=i==0?vec3(1.,.62,.3):i<6?mix(CYAN,VIOLET,float(i)/6.)*1.4+.1:mix(PINK,CYAN,h11(float(i)))+.1;
  float inn=smoothstep(r,r*.6,d);col+=c*(inn*(i==0?3.2:2.)+.35*r*r/(d*d+r*r*.4)*(.3+Z[i]))+c*.8*smoothstep(.0018,.0,abs(d-r*1.75))*Z[i];}
 float d=length(p);col+=VIOLET*.045*exp(-d*3.)*3.;outColor=vec4(col,1);}
