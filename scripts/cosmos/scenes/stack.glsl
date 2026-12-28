// Quiet nebula behind the orbiting tech stack.
void main(){vec2 p=uv();vec3 d=normalize(vec3(p,1.3));vec3 c=sky(d)*1.1;float r=length(p*vec2(.55,1.4));c+=VIOLET*.16*exp(-r*r*6.)*(.5+fbm(vec3(p*3.,2.),5));outColor=vec4(c,1);}
