import{OVER_LEVEL as C}from"../js/look.mjs";import{clamp as g,smooth as U,seg as V}from"../parts/kit.mjs";import{picture as ae,build as K,under as re}from"./e-h-reading.mjs";const ee=Math.PI/180,w=24*ee,E=-20*ee,z=[Math.cos(E),Math.sin(E)*Math.sin(w)],Y=[-Math.sin(E),Math.cos(E)*Math.sin(w)],ne=.785,ie=.08,se=.17,fe=.8,G=.45,X=4.05,le=1.3,Z=G+X+le,$=.2,q=90,W=22,j=(o,_)=>o<=0?0:1-(1+o*_)*Math.exp(-o*_);export function plateOf(o){let _=[o,1];for(let s=1;s*s<=o;s++)o%s===0&&Math.abs(Math.log(o/s/s/1.5))<Math.abs(Math.log(_[0]/_[1]/1.5))&&(_=[o/s,s]);return _}export function seats(o,_,s){const f=new Uint32Array(_*s),m=new Float32Array(_*s),x=new Uint32Array(s);for(let R=0;R<_;R++){for(let p=0;p<s;p++)x[p]=p;const v=R*s;x.sort((p,e)=>o[v+p]-o[v+e]||p-e);for(let p=0;p<s;p++){const e=o[v+x[p]];f[v+p]=v+x[p],e>C&&(m[v+p]=(e-C)/(255-C))}}return{who:f,much:m}}export function place(o,_,s){const{W:f,H:m,free:x,cards:R,phone:v,foot:p,base:e}=o,[a,r]=plateOf(s),c=Math.min(ie*a,ne*a/Math.max(1,_-1)),t=(b,F,B)=>[b*z[0]+F*Y[0],b*z[1]+F*Y[1]-B],l=-a/2,u=a/2+fe*a,h=t(l,-r/2,0)[0],y=t(u,r/2,0)[0],n=t(u,-r/2,c*(_-1))[1],i=t(l,r/2,0)[1],d=v?14:38,M=e-p-(v?0:8),P=v?6:W+2,L=v?14:W,T=(b,F)=>{const B=F-b*h;if(B+b*y>f-L)return null;let I=M-b*i;if(R){const te=Math.max((R.x-W-B)/b,t(l,r/2,0)[0]),oe=(te-t(l,r/2,0)[0])/z[0];I=Math.min(I,R.y-W-b*(i+oe*z[1]))}const S=P-b*n;return I>=S?[B,(I+S)/2]:null},Q=b=>{let F=.01,B=200;for(let I=0;I<40;I++){const S=(F+B)/2;T(S,b)?F=S:B=S}return F};let k=x.x+d,A=Q(k);for(let b=0;b<6;b++)k=x.x+Math.max(d,(x.w-A*(y-h))/2),A=Q(k);const[D,O]=T(A,k)||[k-A*h,m/2],H=t(l,r/2,0),N=t(a/2,r/2,0);return{A:a,B:r,L:_,N:s,gap:c,u:A,ox:D,oy:O,edge:re([D+A*H[0],O+A*H[1]],[D+A*N[0],O+A*N[1]],D+A*(H[0]+N[0])/2,o),box:[D+A*h,O+A*n,D+A*y,O+A*i]}}const J=`#version 300 es
precision highp float; precision highp int;
uniform vec4 u_at;                      // the middle of the lowest plate, in pixels of the canvas · a seat in pixels · how deep the room is
uniform vec2 u_view; uniform ivec4 u_shape;      // u_shape: neurons on a plate, seats along it, seats across it, how many plates
uniform vec4 u_plate[${q}];          // how far it stands out and how high it lies, in seats · how far the new text has come up · how brightly it fires
uniform float u_turned[${q}];        // how far its neurons that differ have taken the one colour
vec4 lay(vec2 s, float up, float nearer) {
  vec2 px = u_at.xy + u_at.z * (s.x * vec2(${z.map(o=>o.toFixed(5))}) + s.y * vec2(${Y.map(o=>o.toFixed(5))}) - vec2(0.0, up));
  float far = s.x * ${(-Math.sin(E)*Math.cos(w)).toFixed(5)} - s.y * ${(Math.cos(E)*Math.cos(w)).toFixed(5)} - up * ${Math.tan(w).toFixed(5)};
  return vec4(px.x / u_view.x * 2.0 - 1.0, 1.0 - px.y / u_view.y * 2.0, (far - nearer) / u_at.w, 1.0);
}
vec2 size() { return vec2(u_shape.yz); }`,ue=J+`
layout(location=0) in float a_much;     // how much the neuron differs, 0 when it agrees
layout(location=1) in vec2 a_fire;      // how strongly it fired on the text before, and fires on the one now read
uniform vec3 u_blue; out vec3 v_col; out vec2 v_half; out float v_size, v_full;
// Does one of the next plates above hide this light? The look that ends in it goes through that plate a little nearer to the eye, the
// more so the higher the plate lies. Most lights are hidden, and need not be drawn at all.
bool hidden(int l, vec2 s, float up) {
  for (int m = l + 1; m < u_shape.w && m < l + 5; m++) {
    vec4 q = u_plate[m]; vec2 through = s + vec2(${(Math.sin(E)/Math.sin(w)).toFixed(5)}, ${(Math.cos(E)/Math.sin(w)).toFixed(5)}) * (q.y - up) - vec2(q.x, 0.0);
    if (abs(through.x) < size().x * 0.5 - 0.6 && abs(through.y) < size().y * 0.5 - 0.6) return true;
  }
  return false;
}
void main() {
  int l = gl_VertexID / u_shape.x, k = gl_VertexID % u_shape.x; vec4 p = u_plate[l];
  vec2 s = vec2(float(k / u_shape.z), float(k % u_shape.z)) + 0.5 - size() * 0.5;
  s.x += p.x; if (hidden(l, s, p.y)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 1.0; return; }
  gl_Position = lay(s, p.y, 0.6);
  float fire = mix(a_fire.x, a_fire.y, p.z), blue = a_much > 0.0 ? u_turned[l] : 0.0;
  float r = u_at.z * mix(0.43 * (0.42 + 0.58 * pow(fire, 0.78)) * (1.0 + 0.12 * p.w), 0.41 * (0.70 + 0.30 * sqrt(a_much)) * (0.80 + 0.26 * pow(fire, 0.7)), blue);
  float white = (0.36 + 0.64 * pow(fire, 1.1)) * mix(0.68, 1.0, p.w), deep = min(1.0, 0.86 + 0.24 * pow(fire, 0.7));
  v_col = mix(vec3(white), u_blue * deep, blue);
  vec2 h = vec2(r, r * ${Math.sin(w).toFixed(5)}); v_half = sqrt(h * h + 0.18); v_full = h.x * h.y / (v_half.x * v_half.y);          // a small disc lying on the plate is seen as an oval
  v_size = 2.0 * v_half.x + 2.0; gl_PointSize = v_size;
}`,ce=`#version 300 es
precision highp float;
in vec3 v_col; in vec2 v_half; in float v_size, v_full; out vec4 o;
void main() {
  vec2 d = (gl_PointCoord - 0.5) * v_size, e = d / v_half; float q = max(length(e), 1e-4), cover = clamp((1.0 - q) * q / max(length(e / v_half), 1e-5) + 0.5, 0.0, 1.0) * v_full;
  if (cover <= 0.004) discard;
  o = vec4(v_col * cover, 1.0);
}`,he=J+`
layout(location=0) in vec2 a_corner;
void main() { vec4 p = u_plate[u_shape.w - 1 - gl_InstanceID]; vec2 s = (vec2(a_corner.x, a_corner.y * 0.5 + 0.5) - 0.5) * size(); gl_Position = lay(vec2(s.x + p.x, s.y), p.y, 0.0); }`,_e=`#version 300 es
precision mediump float; out vec4 o; void main() { o = vec4(0.0, 0.0, 0.0, 1.0); }`,pe=J+`
layout(location=0) in vec2 a_corner; layout(location=2) in vec4 a_line; layout(location=3) in vec3 a_of;      // a_line: its two ends in seats · a_of: which plate, frame (1) or plate (0), how light
uniform float u_wide; out float v_off, v_tone;
void main() {
  vec4 p = u_plate[int(a_of.x + 0.5)]; bool frame = a_of.y > 0.5; float out_ = frame ? 0.0 : p.x, near = frame ? -0.05 : 0.7;
  vec4 a = lay(vec2(a_line.x + out_, a_line.y), p.y, near), b = lay(vec2(a_line.z + out_, a_line.w), p.y, near), c = mix(a, b, a_corner.x);
  vec2 dir = normalize((b.xy - a.xy) * u_view); v_off = a_corner.y * (u_wide * 0.5 + 1.0);
  c.xy += vec2(-dir.y, dir.x) * v_off / u_view * 2.0; gl_Position = c;
  v_tone = a_of.z * (frame ? 1.0 : mix(0.60, 1.0, p.w));
}`,ve=`#version 300 es
precision highp float; uniform float u_wide; in float v_off, v_tone; out vec4 o;
void main() { o = vec4(vec3(v_tone * clamp(u_wide * 0.5 + 0.5 - abs(v_off), 0.0, 1.0)), 1.0); }`;function de(){let o=null,_=null,s=[null,null],f=0,m=0;const x=new Float32Array(4*q),R=new Float32Array(q),v=e=>G+X*e/f;function p(e,{A:a,gap:r}){const c=e.t,t=c>=Z,l=v(f-1),u=t?0:U(V(c,0,G))*(1-U(V(c,l+.35,l+1.1))),h=se*a*u,y=r-(f>1?h/(f-1):0);for(let n=0;n<f;n++){const i=c-v(n),d=s[e.from]?s[e.from][n]/m:0,M=s[e.to]?s[e.to][n]/m:0,P=t?0:1-j(i+.06,9),L=t?1:j(i-$,8),T=t?1:U(V(i,-.18,.04));x[4*n]=a*(d*P+M*L),x[4*n+1]=y*n+h*(1-j(i,14)),x[4*n+2]=T,x[4*n+3]=t?0:T*(1-U(V(i,.12,.55))),R[n]=t?M>0?1:0:Math.max(d>0?1-U(V(i,-.16,.06)):0,M>0?U(V(i,$-.02,$+.24)):0)}}return{pass:Z,place:(e,a)=>place(e,Math.min(q,a.L),a.N),seats:(e,a)=>seats(e?e.stays:new Uint8Array(a.L*a.N),a.L,a.N),start(e,a){o={dots:K(e,ue,ce),plate:K(e,he,_e),edge:K(e,pe,ve),lights:e.createVertexArray(),shapes:e.createVertexArray(),much:e.createBuffer(),lines:e.createBuffer(),count:0},e.bindVertexArray(o.lights),e.bindBuffer(e.ARRAY_BUFFER,o.much),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,1,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,a),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.UNSIGNED_BYTE,!0,0,0),e.bindVertexArray(o.shapes),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,-1,0,1,1,-1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindBuffer(e.ARRAY_BUFFER,o.lines);for(const[r,c,t]of[[2,4,0],[3,3,16]])e.enableVertexAttribArray(r),e.vertexAttribPointer(r,c,e.FLOAT,!1,28,t),e.vertexAttribDivisor(r,1)},take(e,a,r,c){if(_=a.much,{L:f,N:m}=c,s=r.map(h=>{if(!h)return null;const y=new Int32Array(f);for(let n=0;n<f;n++)for(let i=0;i<m;i++)h.stays[n*m+i]>C&&y[n]++;return y}),!e)return;e.bindBuffer(e.ARRAY_BUFFER,o.much),e.bufferData(e.ARRAY_BUFFER,_,e.STATIC_DRAW);const t=c.A/2,l=c.B/2,u=[];for(let h=0;h<f;h++)for(const[y,n,i,d,M]of[[-t,l,t,l,1],[-t,-l,-t,l,.8],[t,-l,t,l,.45],[-t,-l,t,-l,.45]])u.push(y,n,i,d,h,1,.36),u.push(y,n,i,d,h,0,M);e.bindBuffer(e.ARRAY_BUFFER,o.lines),e.bufferData(e.ARRAY_BUFFER,new Float32Array(u),e.STATIC_DRAW),o.count=u.length/7},draw(e,a,r,c){p(a,r);const t=r.dpr,l=({u,p:h})=>(e.useProgram(h),e.uniform4f(u.u_at,(r.ox-r.x0)*t,(r.oy-r.y0)*t,r.u*t,2.2*r.A),e.uniform2f(u.u_view,r.w,r.h),e.uniform4i(u.u_shape,m,r.A,r.B,f),e.uniform4fv(u.u_plate,x.subarray(0,4*f)),u.u_turned&&e.uniform1fv(u.u_turned,R.subarray(0,f)),u);e.bindVertexArray(o.shapes),l(o.plate),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,f),e.depthMask(!1),e.uniform1f(l(o.edge).u_wide,Math.max(1,t)),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,o.count),e.bindVertexArray(o.lights),e.uniform3fv(l(o.dots).u_blue,c),e.drawArrays(e.POINTS,0,f*m)},still(e,a,r){const{A:c,B:t,gap:l,u,dpr:h}=a,y=(n,i,d)=>[(a.ox-a.x0+u*(n*z[0]+i*Y[0]))*h,(a.oy-a.y0+u*(n*z[1]+i*Y[1]-l*d))*h];e.fillStyle="#000",e.fillRect(0,0,a.w,a.h),e.lineWidth=Math.max(1,h);for(let n=0;n<f;n++){e.beginPath();for(const[i,d]of[[-c/2,-t/2],[c/2,-t/2],[c/2,t/2],[-c/2,t/2]])e.lineTo(...y(i,d,n));e.closePath(),e.fillStyle="#000",e.fill(),e.strokeStyle="#7a7a7a",e.stroke();for(let i=0;i<m;i++){const d=r[2*(n*m+i)+1]/255,M=Math.round(255*(.36+.64*Math.pow(d,1.1))*.68),P=.43*(.42+.58*Math.pow(d,.78))*u*h,[L,T]=y(Math.floor(i/t)+.5-c/2,i%t+.5-t/2,n);e.fillStyle="rgb("+M+","+M+","+M+")",e.beginPath(),e.ellipse(L,T,P,P*Math.sin(w),0,0,2*Math.PI),e.fill()}}},said(e,a){const r=s[a]||s[0],c=e.t>=Z?f:g(Math.floor((e.t-G-$)/X*f)+1,0,f),t=e.t>=v(f-1)+$+.2;let l=0;for(let u=0;u<c;u++)l+=r[u];return{over:t,differ:l,doing:"Comparing layer "+g(c,1,f)+" of "+f}}}}export const mount=(o,_={})=>ae(o,_,de);
