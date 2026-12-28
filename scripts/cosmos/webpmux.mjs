// Joins independently encoded WebP stills into one looping animation.
// libwebp's own animation encoder skips "similar enough" blocks, which leaves ghost trails on slow gradients.
const u24=n=>Buffer.from([n&255,n>>8&255,n>>16&255]);
const chunk=(id,d)=>{const h=Buffer.alloc(8);h.write(id,'latin1');h.writeUInt32LE(d.length,4);return Buffer.concat(d.length&1?[h,d,Buffer.alloc(1)]:[h,d]);};
const image=f=>{const o=[];for(let p=12;p<f.length;){const id=f.toString('latin1',p,p+4),n=f.readUInt32LE(p+4);if(['ALPH','VP8 ','VP8L'].includes(id))o.push(chunk(id,f.subarray(p+8,p+8+n)));p+=8+n+(n&1);}return Buffer.concat(o);};
export function mux(frames,w,h,ms){const size=Buffer.concat([u24(w-1),u24(h-1)]);
 const body=Buffer.concat([Buffer.from('WEBP'),chunk('VP8X',Buffer.concat([Buffer.from([0x12,0,0,0]),size])),chunk('ANIM',Buffer.alloc(6)),
  ...frames.map(f=>chunk('ANMF',Buffer.concat([Buffer.alloc(6),size,u24(ms),Buffer.from([2]),image(f)])))]);
 const r=Buffer.alloc(8);r.write('RIFF');r.writeUInt32LE(body.length,4);return Buffer.concat([r,body]);}
