// Animates the Gemini-made explorer sprites: each limb bends around a joint in a warp shader, then gets scene-coloured rim light.
// Joints are in sprite pixels: p pivot, d limb direction, w half width, l blend length. tip = point reported back (hand / hammer).
window.POSES={
 reach:{c:[270,330],tip:[600,183],t:0,j:[{p:[376,231],d:[.98,-.18],w:95,l:120},{p:[225,470],d:[-.32,.95],w:330,l:230}]},
 fly:{c:[430,250],tip:[765,165],t:0,j:[{p:[594,205],d:[.97,-.22],w:80,l:100},{p:[330,370],d:[-.93,.36],w:220,l:210}]},
 tumble:{c:[330,340],tip:[640,150],t:1,j:[{p:[185,185],d:[-.5,-.86],w:135,l:90},{p:[498,224],d:[.86,-.5],w:135,l:90},{p:[215,480],d:[-.75,.66],w:190,l:130},{p:[430,510],d:[.6,.8],w:190,l:130}]},
 wave:{c:[212,340],tip:[46,40],t:0,j:[{p:[50,150],d:[0,-1],w:98,l:50,g:60}]},
 lotus:{c:[338,370],tip:[600,460],t:1,j:[{p:[150,340],d:[-.75,.66],w:75,l:90},{p:[528,340],d:[.75,.66],w:75,l:90}]},
 seated:{c:[430,330],tip:[60,440],t:0,j:[{p:[190,440],d:[-1,.1],w:120,l:110}]},
 hammer:{c:[370,330],tip:[60,318],t:0,j:[{p:[300,385],d:[-.96,-.27],w:225,l:170}]}};
(()=>{let gl,cv,pr;const tex={};
const init=()=>{cv=document.createElement('canvas');gl=cv.getContext('webgl2',{preserveDrawingBuffer:true,premultipliedAlpha:true});pr=gl.createProgram();
 const F=`#version 300 es
precision highp float;uniform sampler2D s;uniform vec2 S,O;uniform float K,H,A[4];uniform vec4 P[4],Q[4];uniform vec3 rim,tint;uniform vec2 L;out vec4 o;
vec4 tx(vec2 p){vec2 u=p/S;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return vec4(0);return texture(s,u);}
vec2 warp(vec2 p){for(int i=0;i<4;i++){if(Q[i].x==0.)continue;vec2 v=p-P[i].xy;for(int k=0;k<4;k++){float a=dot(v,P[i].zw),b=abs(dot(v,vec2(-P[i].w,P[i].z)));float w=smoothstep(0.,Q[i].y,a)*smoothstep(Q[i].x,Q[i].x*.72,b)*A[i];float c=cos(w),n=sin(w);vec2 r=p-P[i].xy;v=vec2(c*r.x+n*r.y,-n*r.x+c*r.y);}p=P[i].xy+v;}return p;}
void main(){vec2 p=vec2(gl_FragCoord.x,H-gl_FragCoord.y)/K-O;vec4 c;
 if(Q[0].z>0.){ // limb on its own layer: rotate only the forearm, keep the body still
  vec2 d=P[0].zw,n=vec2(-d.y,d.x),v0=p-P[0].xy,v=v0;for(int k=0;k<5;k++){float w=smoothstep(0.,Q[0].y,dot(v,d))*A[0],C=cos(w),N=sin(w);v=vec2(C*v0.x+N*v0.y,-N*v0.x+C*v0.y);}
  vec4 body=dot(v0,d)>0.&&abs(dot(v0,n))<Q[0].z?vec4(0):tx(p),arm=dot(v,d)>0.&&abs(dot(v,n))<Q[0].z?tx(P[0].xy+v):vec4(0);c=arm+body*(1.-arm.a);if(arm.a>.5)p=P[0].xy+v;
 }else{p=warp(p);c=tx(p);}if(c.a<.07)c=vec4(0);
 float e=0.,f=0.;for(int i=1;i<5;i++){e+=1.-tx(p+L*float(i)*5.).a;f+=1.-tx(p-L*float(i)*7.).a;}
 vec3 g=pow(c.rgb/max(c.a,.001),vec3(2.2))*tint;g*=1.-.1*f;g+=rim*pow(e*.25,1.4)*(.35+g*1.4);g=pow(g,vec3(1./2.2));o=vec4(min(g,1.)*c.a,c.a);}`;
 for(const[t,q]of[[gl.VERTEX_SHADER,'#version 300 es\nvoid main(){gl_Position=vec4(vec2(gl_VertexID==1?3:-1,gl_VertexID==2?3:-1),0,1);}'],[gl.FRAGMENT_SHADER,F]]){const o=gl.createShader(t);gl.shaderSource(o,q);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(pr,o);}gl.linkProgram(pr);gl.useProgram(pr);};
const load=n=>{const i=window.SPRITES[n],t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,i);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);for(const w of['S','T'])gl.texParameteri(gl.TEXTURE_2D,gl['TEXTURE_WRAP_'+w],gl.CLAMP_TO_EDGE);return tex[n]={t,w:i.naturalWidth,h:i.naturalHeight};};
// size is the height a standing figure would have. bend: radians per joint (positive = clockwise on screen before flipping).
window.explorer=(c,name,x,y,size,rot=0,{flip=false,rim='190,150,255',bend=[],alpha=1,anchor,dim=.8,from=[-.6,-.8]}={})=>{if(!gl)init();const T=tex[name]||load(name),z=POSES[name],k=size/790,pad=170,W=T.w+2*pad,HH=T.h+2*pad,ss=Math.min(1,k*2),n=[Math.ceil(W*ss),Math.ceil(HH*ss)];const m=flip?-1:1,a=anchor||z.c;
 if(cv.width!==n[0]||cv.height!==n[1]){cv.width=n[0];cv.height=n[1];}gl.viewport(0,0,...n);gl.bindTexture(gl.TEXTURE_2D,T.t);const u=q=>gl.getUniformLocation(pr,q),J=[0,1,2,3].map(i=>z.j[i]);
 gl.uniform2f(u('S'),T.w,T.h);gl.uniform2f(u('O'),pad,pad);gl.uniform1f(u('K'),ss);gl.uniform1f(u('H'),n[1]);gl.uniform1fv(u('A'),J.map((_,i)=>bend[i]||0));gl.uniform4fv(u('P'),J.flatMap(j=>j?[...j.p,...j.d]:[0,0,0,0]));gl.uniform4fv(u('Q'),J.flatMap(j=>j?[j.w,j.l,j.g||0,0]:[0,0,0,0]));
 const cr=Math.cos(rot),sr=Math.sin(rot),lx=from[0]*cr+from[1]*sr,ly=-from[0]*sr+from[1]*cr;gl.uniform2f(u('L'),lx*m,ly);gl.uniform3f(u('rim'),...rim.split(',').map(v=>Math.pow(v/255,2.2)*1.7));gl.uniform3f(u('tint'),dim*.93,dim*.9,dim*1.06);gl.drawArrays(gl.TRIANGLES,0,3);
 c.save();c.globalAlpha=alpha;c.translate(x,y);c.rotate(rot);c.scale(m*k,k);c.imageSmoothingQuality='high';c.drawImage(cv,-a[0]-pad,-a[1]-pad,W,HH);c.restore();
 const j=J[z.t],b=bend[z.t]||0,v=[z.tip[0]-j.p[0],z.tip[1]-j.p[1]],q=[(j.p[0]+v[0]*Math.cos(b)-v[1]*Math.sin(b)-a[0])*k*m,(j.p[1]+v[0]*Math.sin(b)+v[1]*Math.cos(b)-a[1])*k];return[x+q[0]*cr-q[1]*sr,y+q[0]*sr+q[1]*cr];};
})();
