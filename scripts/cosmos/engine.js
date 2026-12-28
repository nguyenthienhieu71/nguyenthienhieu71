// Runs inside Chrome: HDR scene pass -> bloom mip chain -> tone map -> 2D overlay.
window.Engine=class{
 constructor(w,h,ss,common,frag,opt={}){
  this.w=w;this.h=h;this.ss=ss;this.opt=opt;
  const gc=this.gc=document.createElement('canvas');gc.width=w;gc.height=h;
  const gl=this.gl=gc.getContext('webgl2',{preserveDrawingBuffer:true,antialias:false,powerPreference:'high-performance'});
  if(!gl.getExtension('EXT_color_buffer_float'))throw Error('no float buffers');
  const H='#version 300 es\nprecision highp float;uniform sampler2D a,b;uniform vec2 uRes,px;uniform vec4 k;out vec4 o;\n';
  this.scene=this.prog(common+frag);
  this.down=this.prog(H+`void main(){vec2 u=gl_FragCoord.xy/uRes;vec3 c=vec3(0);for(int i=0;i<4;i++)for(int j=0;j<4;j++)c+=min(texture(a,u+(vec2(i,j)-1.5)*px).rgb,vec3(60));o=vec4(c/16.,1);}`);
  this.up=this.prog(H+`void main(){vec2 u=gl_FragCoord.xy/uRes;vec3 c=vec3(0);for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)c+=texture(a,u+vec2(i,j)*px).rgb*float((2-abs(i))*(2-abs(j)))/16.;o=vec4(texture(b,u).rgb+c*k.x,1);}`);
  this.final=this.prog(H+`
   vec3 aces(vec3 x){return clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0.,1.);}
   void main(){vec2 u=gl_FragCoord.xy/uRes;vec3 c=texture(a,u).rgb+texture(b,u).rgb*k.x;
   vec2 q=u-.5;c*=k.y*(1.-k.z*dot(q,q));c=aces(c);float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,1.12);
   c=pow(max(c,0.),vec3(1./2.2));c=c*.975+vec3(.022,.024,.05)*(1.-c);
   uvec2 g=uvec2(gl_FragCoord.xy);uint n=g.x*1973u+g.y*9277u+26699u;n=(n<<13u)^n;n=n*(n*n*15731u+789221u)+1376312589u;
   c+=(float(n&255u)/255.-.5)*1.6/255.;o=vec4(c,1);}`);
  this.src=this.tex(w*ss,h*ss);this.mips=[];let mw=w*ss,mh=h*ss;
  for(let i=0;i<7;i++){mw=Math.max(2,mw>>1);mh=Math.max(2,mh>>1);this.mips.push([this.tex(mw,mh),this.tex(mw,mh)]);}
  this.cv=document.createElement('canvas');this.cv.width=w;this.cv.height=h;this.cx=this.cv.getContext('2d');
 }
 prog(fs){const gl=this.gl,p=gl.createProgram();
  for(const[t,s]of[[gl.VERTEX_SHADER,'#version 300 es\nvoid main(){gl_Position=vec4(vec2(gl_VertexID==1?3:-1,gl_VertexID==2?3:-1),0,1);}'],[gl.FRAGMENT_SHADER,fs]]){
   const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o);}
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error('link '+gl.getProgramInfoLog(p));return p;}
 tex(w,h){const gl=this.gl,t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA16F,w,h);
  for(const[k,v]of[['MIN_FILTER','LINEAR'],['MAG_FILTER','LINEAR'],['WRAP_S','CLAMP_TO_EDGE'],['WRAP_T','CLAMP_TO_EDGE']])gl.texParameteri(gl.TEXTURE_2D,gl['TEXTURE_'+k],gl[v]);
  const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f,w,h};}
 pass(p,dst,a,b,k=[1,0,0,0],T=0){const gl=this.gl,w=dst?dst.w:this.w,h=dst?dst.h:this.h;gl.bindFramebuffer(gl.FRAMEBUFFER,dst?dst.f:null);gl.viewport(0,0,w,h);gl.useProgram(p);
  const u=n=>gl.getUniformLocation(p,n);gl.uniform2f(u('uRes'),w,h);gl.uniform1f(u('uT'),T);gl.uniform4f(u('k'),...k);
  if(a){gl.uniform2f(u('px'),1/a.w,1/a.h);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,a.t);gl.uniform1i(u('a'),0);}
  if(b){gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,b.t);gl.uniform1i(u('b'),1);}
  gl.drawArrays(gl.TRIANGLES,0,3);}
 frame(T,overlay){const m=this.mips,o={bloom:.1,exposure:1,vignette:.9,...this.opt};
  this.pass(this.scene,this.src,null,null,undefined,T);
  m.forEach((x,i)=>this.pass(this.down,x[0],i?m[i-1][0]:this.src));
  let up=m[6][0];for(let i=5;i>=0;i--){this.pass(this.up,m[i][1],up,m[i][0],[.95,0,0,0]);up=m[i][1];}
  this.pass(this.final,null,this.src,up,[o.bloom,o.exposure,o.vignette,0]);
  const c=this.cx,{w,h}=this;c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.clearRect(0,0,w,h);
  c.save();c.beginPath();c.roundRect(1,1,w-2,h-2,o.radius??20);c.clip();c.drawImage(this.gc,0,0);if(overlay)overlay(c,w,h,T);c.restore();
  const g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'#80eaff');g.addColorStop(.52,'#bd91ff');g.addColorStop(1,'#ef9ddd');
  c.strokeStyle=g;c.lineWidth=2;c.beginPath();c.roundRect(1.5,1.5,w-3,h-3,o.radius??20);c.stroke();
  return this.cv.toDataURL('image/png').slice(22);}
};
