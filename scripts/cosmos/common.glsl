#version 300 es
precision highp float;
precision highp int;
uniform vec2 uRes;
uniform float uT;      // loop phase, 0..1. Every scene must satisfy f(0) == f(1).
out vec4 outColor;
#define TAU 6.28318530718
#define PI 3.14159265359
// Theme colours (linear light), taken from the profile's cyan > violet > pink gradient.
const vec3 CYAN=vec3(.16,.72,1.), VIOLET=vec3(.44,.22,1.), PINK=vec3(.95,.24,.62), INDIGO=vec3(.055,.045,.2), AMBER=vec3(1.,.55,.25);
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
uvec3 pcg(uvec3 v){v=v*1664525u+1013904223u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;v^=v>>16u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;return v;}
vec3 h33(vec3 p){return vec3(pcg(uvec3(ivec3(floor(p))+ivec3(32768))))/4294967295.;}
float h11(float n){return h33(vec3(n,17.,43.)).x;}
float noise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(mix(h33(i).x,h33(i+vec3(1,0,0)).x,f.x),mix(h33(i+vec3(0,1,0)).x,h33(i+vec3(1,1,0)).x,f.x),f.y),
  mix(mix(h33(i+vec3(0,0,1)).x,h33(i+vec3(1,0,1)).x,f.x),mix(h33(i+vec3(0,1,1)).x,h33(i+vec3(1,1,1)).x,f.x),f.y),f.z);}
const mat3 M3=mat3(0.,.8,.6,-.8,.36,-.48,-.6,-.48,.64);
float fbm(vec3 p,int n){float a=.5,s=0.;for(int i=0;i<n;i++){s+=a*noise(p);p=M3*p*2.03+3.1;a*=.5;}return s;}
float ridge(vec3 p,int n){float a=.5,s=0.;for(int i=0;i<n;i++){float v=1.-abs(2.*noise(p)-1.);s+=a*v*v;p=M3*p*2.03+3.1;a*=.5;}return s;}
vec3 starLayer(vec3 d,float sc,float dens,float sharp){vec3 c=floor(d*sc);vec3 h=h33(c);if(h.x>dens)return vec3(0);
 vec3 h2=h33(c+91.);vec3 s=normalize(c+.5+(h2-.5)*.5);vec3 q=(d-s)*sc;float r2=dot(q,q);
 float mag=pow(h.y,5.)*5.+.12;float tw=h.z>.72?.6+.4*sin(TAU*(uT*(1.+floor(h2.x*3.))+h2.y)):1.;
 return mix(vec3(.6,.82,1.),vec3(1.,.78,.95),h2.z)*mag*tw*exp(-r2*sharp);}
vec3 stars(vec3 d){return starLayer(d,34.,.17,520.)*2.+starLayer(d.zxy,72.,.24,200.)*.6;}
// Soft theme-coloured background haze
vec3 haze(vec3 d){float a=fbm(d*2.2+4.,5),b=fbm(d*3.1+17.,5);
 return INDIGO*.07+VIOLET*.085*pow(smoothstep(.38,.8,a),1.5)+PINK*.045*pow(smoothstep(.45,.85,b),1.6)+CYAN*.03*smoothstep(.5,.85,fbm(d*2.7+31.,4));}
vec3 sky(vec3 d){return haze(d)+stars(d);}
vec2 uv(){return (gl_FragCoord.xy-.5*uRes)/uRes.y;}
float dither(){return h33(vec3(gl_FragCoord.xy,7.)).x;}
