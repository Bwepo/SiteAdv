import{p as ye,t as Ee,l as ue}from"./Sections-DkKxi0cG.js";import{w as Te}from"./madeira-CK_qrJzL.js";import"./index-CXzshBuc.js";import"./office-C_Mp31c3.js";import"./siteContent-C8-Ir_Ls.js";import"./SceneLink-CnmivAT-.js";import"./deskDocuments-Dh_bt0bv.js";import"./useSwipe-BeS5prD2.js";import"./chevron-left-B8WTR02V.js";import"./chevron-right-BWa8WWjI.js";import"./arrow-up-right-BmOq5XMG.js";import"./plus-0qbc4sB8.js";import"./file-text-D48P8wwm.js";const Re="/assets/sala-fundo-BA8FkFls.webp",Me="/assets/sala-apagada-1jP8ql7m.webp",_e="/assets/sala-planos-B_P6G0sj.webp",Pe="/assets/sala-luz-D3OOoBr7.webp",Le=`#version 300 es
precision highp float;

in vec2 at;
out vec4 color;

uniform sampler2D photo, wall, unlit, planes, glow, wood;
uniform vec4 frame;    // origem e tamanho do enquadramento na foto
uniform vec3 camera;   // deslocamento lateral, vertical e aproximação
uniform vec4 shelves;  // luz de cada nível, de cima para baixo
uniform vec4 surge;    // brilho passageiro de cada nível ao acender
uniform vec3 touch;    // ponto e força da luz que acompanha a mão
uniform vec4 table;    // borda do tampo, inclinação, proporção da tela, presença

const vec2 size = vec2(900., 1176.);
const vec3 streak = vec3(.2704, .192, -.0528);

// Cada plano anda conforme a distância. O da Mariana (0) só acompanha o enquadramento.
vec2 seen(vec2 uv, float near) {
  vec2 center = vec2(.5, .47);
  return center + (uv - center) / (1. + camera.z * near) - camera.xy * near;
}
float segment(vec2 p, vec2 a, vec2 b) {
  vec2 q = p - a, d = b - a;
  return length(q - d * clamp(dot(q, d) / dot(d, d), 0., 1.));
}
// A luz sai da fita e avança pela madeira.
float spread(float level, float distance) {
  return smoothstep(0., 1., level * 2.75 - distance / 135.);
}

vec3 office(vec2 uv) {
  float lit = dot(shelves, vec4(.25));
  vec2 back = uv;
  for (int i = 0; i < 3; i++) back = seen(uv, -texture(planes, back).b);
  vec2 p = back * size;
  float soft = 4. + 86. * smoothstep(785., 860., p.x);
  vec3 line = vec3(197. + p.x * .029, 352. + p.x * .0226, 500. + p.x * .0113);
  vec3 below = smoothstep(line - soft, line + soft, vec3(p.y));
  vec4 bay = vec4(1. - below.x, below.x * (1. - below.y), below.y * (1. - below.z), below.z);
  float post = abs(p.x - 587.) + max(0., p.y - 660.);
  vec4 reach = vec4(
    min(segment(p, vec2(589., 210.), vec2(617., 84.)), segment(p, vec2(617., 84.), vec2(692., 0.))),
    min(post, abs(p.y - line.x - 19.)),
    min(post, abs(p.y - line.y - 13.)),
    min(post, min(p.x + 8., abs(p.y - line.z - 10.)))
  );
  reach.x = min(reach.x, max(0., p.y - 40.) * .8 + max(0., p.x - 540.));
  vec4 on = vec4(
    spread(shelves.x, reach.x), spread(shelves.y, reach.y),
    spread(shelves.z, reach.z), spread(shelves.w, reach.w)
  );
  float strips = texture(glow, back).b;
  vec3 result = mix(texture(unlit, back).rgb, texture(wall, back).rgb, dot(bay, on));
  vec2 hand = (back - touch.xy) * vec2(size.x / size.y, 1.);
  float warmth = dot(bay, surge * exp(-reach / 120.)) * .3 + touch.z * exp(-dot(hand, hand) * 16.) * .17 * lit;
  result += result * vec3(1., .72, .38) * warmth * (1. + strips);

  // Mariana, a cadeira e o computador formam um plano rígido. Só o tampo ganha profundidade.
  float rigid = texture(glow, uv).g;
  float forward = smoothstep(778., 938., uv.y * size.y) * .34 * (1. - rigid);
  vec2 mid = seen(uv, forward);
  vec4 cut = texture(planes, mid);
  vec3 figure = texture(photo, mid).rgb;
  // O reflexo no mármore corre ao contrário, como em um espelho.
  float still = texture(glow, mid).r;
  float moved = texture(glow, mid + vec2(camera.x * 1.7, 0.)).r;
  figure += streak * (moved * smoothstep(.2, 1., shelves.w) - still) * (1. - rigid);
  figure *= mix(.94, 1., lit);
  result = mix(result, figure, cut.r);

  vec2 close = seen(uv, .95);
  result = mix(result, texture(photo, close).rgb * mix(.82, 1., lit), texture(planes, close).g);
  return result;
}

// O tampo da pasta visto por quem levanta os olhos: a borda desce e descobre a sala.
vec3 tabletop(float lit) {
  const float focal = 1.5;
  float down = table.y + atan((at.y - .5) / focal);
  float edge = table.y + atan((table.x - .5) / focal);
  float depth = 1. / tan(edge) - 1. / tan(down);
  float side = (at.x - .5) * table.z / focal / sin(down);
  vec3 grain = texture(wood, vec2(.5 + side * .62, .34 + depth * .744)).rgb;
  vec3 result = grain * mix(vec3(.63, .345, .225), vec3(.53, .275, .175), smoothstep(.6, 1.15, table.y));
  // Verniz: quanto mais rasante o olhar, mais a estante aparece no tampo.
  float graze = pow(1. - sin(down), 2.);
  float mirror = table.x - (at.y - table.x) * .85;
  vec3 reflection = vec3(0.);
  for (int i = 0; i < 4; i++) {
    vec2 uv = frame.xy + vec2(at.x, clamp(mirror - float(i) * .045, .02, .98)) * frame.zw;
    reflection += mix(textureLod(unlit, uv, 5.).rgb, textureLod(wall, uv, 4.5).rgb, lit) * .25;
  }
  result += reflection * grain * (.10 + 1.5 * graze);
  result += vec3(1., .69, .36) * grain * lit * .55 * exp(-depth * 7.);
  // A quina arredondada pega a luz da estante.
  float lip = (at.y - table.x) / max(fwidth(at.y), 1e-5);
  result += vec3(1., .80, .50) * (.16 + .84 * lit) * exp(-lip * lip * .10);
  return result * (1. - .32 * smoothstep(.35, 1.25, at.y - table.x));
}

void main() {
  float cover = table.w * smoothstep(-.5, .5, (at.y - table.x) / fwidth(at.y));
  float lit = dot(shelves, vec4(.25));
  vec3 result = vec3(0.);
  if (cover < 1.) result = office(frame.xy + at * frame.zw);
  if (cover > 0.) result = mix(result, tabletop(lit), cover);
  color = vec4(result, 1.);
}
`,ze=`#version 300 es
out vec2 at;
void main() {
  vec2 corner = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  at = vec2(corner.x, 1. - corner.y);
  gl_Position = vec4(corner * 2. - 1., 0., 1.);
}`,pe=900/1176,Ae=[.18,.31,.43,.58],p=(t,a=0,i=1)=>Math.min(i,Math.max(a,t)),K=t=>{const a=p(t);return a*a*(3-2*a)},l=(t,a,i)=>t+(a-t)*i;async function Ie(t){const a=new Image;return a.src=t,await a.decode(),a}async function Se(t,a){const i=t.createProgram();for(const[h,z]of[[t.VERTEX_SHADER,ze],[t.FRAGMENT_SHADER,Le]]){const e=t.createShader(h);t.shaderSource(e,z),t.compileShader(e),t.attachShader(i,e),t.deleteShader(e)}t.linkProgram(i);const E=t.getExtension("KHR_parallel_shader_compile");for(;E&&!a.aborted&&!t.getProgramParameter(i,E.COMPLETION_STATUS_KHR);)await new Promise(h=>setTimeout(h,16));if(!t.getProgramParameter(i,t.LINK_STATUS))throw new Error(t.getProgramInfoLog(i)??"room");return i}async function Ye(t,a,{table:i=!1,ended:E=()=>{}}={}){const h=["photo","wall","unlit","planes","glow",...i?["wood"]:[]],z=await Promise.all([ye,Re,Me,_e,Pe,...i?[Te]:[]].map(Ie));if(a.aborted)return;const e=t.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"low-power"});if(!e)return;const w=await Se(e,a);if(a.aborted){e.deleteProgram(w);return}e.useProgram(w);const fe=z.map((o,n)=>{const y=e.createTexture();e.activeTexture(e.TEXTURE0+n),e.bindTexture(e.TEXTURE_2D,y),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.NONE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,o),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR);const d=h[n]==="wood"?e.MIRRORED_REPEAT:e.CLAMP_TO_EDGE;return e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,d),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,d),e.uniform1i(e.getUniformLocation(w,h[n]),n),y}),v=o=>e.getUniformLocation(w,o),x={frame:v("frame"),camera:v("camera"),shelves:v("shelves"),surge:v("surge"),touch:v("touch"),table:v("table")},f=t.parentElement,A={},s={x:0,y:0,light:0},r={x:0,y:0,light:0,arrival:0,travel:.5},g={x:.65,y:.3},T=[0,0,0,0];let R=!1,M=!1,_=0,I=0,Y=0,W=0,b=0,S=!0,c=null;function m(){!M&&R&&!document.hidden&&!_&&(_=requestAnimationFrame(he))}function he(o){var se;if(_=0,M||!R||document.hidden)return;if(!Ee(A,o-W<160)){clearTimeout(I),I=window.setTimeout(m,60);return}const n=t.getBoundingClientRect();if(!n.width||!n.height)return;const y=((se=document.querySelector(".ml-header"))==null?void 0:se.offsetHeight)??80,d=S?1:1-Math.exp(-Math.min(o-Y,80)/105);Y=o;const X=Math.min(innerHeight*.94,n.top+scrollY-20),ve=Math.min(y+innerHeight*.15,X-120),$=i?p((X-n.top)/(X-ve)):1,ee=p((innerHeight-n.top)/(innerHeight+n.height));r.arrival=l(r.arrival,$,Math.min(1,d*1.7)),r.travel=l(r.travel,ee,d),r.x=l(r.x,s.x,d),r.y=l(r.y,s.y,d),r.light=l(r.light,s.light,d);const k=n.width/n.height,te=1.045,N=Math.min(1,k/pe)/te,P=Math.min(1,pe/k)/te,q=K((r.travel-.16)/.68),oe=(1-N)/2,H=l(.016,1-P-.02,i?l(.1,.86,q):p(.3+.4*q)),ne=l(-.06,1.12,Math.pow(r.arrival,1.35)),B=i&&r.arrival<.999;S&&!B&&n.top<innerHeight&&n.bottom>0&&(b=o),S=!1;let C=!1;const u=T.map((le,L)=>{if(!le){const ce=!B||ne>(Ae[L]-H)/P+.02,me=L?T[L-1]:1,de=n.top<innerHeight*.88&&n.bottom>y;return ce&&de&&me&&o-me>170&&o-b>330&&(T[L]=o),ce&&de&&(C=!0),[b?l(1,.12,K((o-b)/320)):0,0]}const V=(o-le)/760;return V<1.5&&(C=!0),[l(b?.12:0,1,K(V)),Math.sin(p(V/1.5)*Math.PI)**2]}),xe=Math.sin((r.travel-.5)*Math.PI)*.4,ge=(r.x+xe)*.0115,we=(r.y*.5+(r.travel-.5)*1.5)*.0078,be=l(-.012,.05,q)+Math.abs(r.x)*.006,re=C||c!==null||Math.abs(r.arrival-$)>6e-4||Math.abs(r.travel-ee)>6e-4||Math.hypot(r.x-s.x,r.y-s.y,r.light-s.light)>.003,ae=Math.min(devicePixelRatio||1,2,1800/Math.max(n.width,n.height)),ie=re?Math.min(ae,1.25):ae,G=Math.round(n.width*ie),F=Math.round(n.height*ie);(t.width!==G||t.height!==F)&&(t.width=G,t.height=F),e.viewport(0,0,G,F),e.uniform4f(x.frame,oe,H,N,P),e.uniform3f(x.camera,ge,we,be),e.uniform4f(x.shelves,u[0][0],u[1][0],u[2][0],u[3][0]),e.uniform4f(x.surge,u[0][1],u[1][1],u[2][1],u[3][1]),e.uniform3f(x.touch,oe+g.x*N,H+g.y*P,r.light),e.uniform4f(x.table,ne,l(1.15,.34,r.arrival),k,B?1:0),e.drawArrays(e.TRIANGLES,0,3),t.dataset.ready||(t.dataset.ready="true"),t.dataset.lit=String(T.filter(Boolean).length),re?m():ue(A)}function D(o){if(o.pointerType!=="mouse"&&o.pointerId!==(c==null?void 0:c.id))return;const n=f.getBoundingClientRect();g.x=p((o.clientX-n.left)/n.width),g.y=p((o.clientY-n.top)/n.height),c?s.x=p((o.clientX-c.x)/n.width*3,-1.3,1.3):(s.x=1-g.x*2,s.y=1-g.y*2),s.light=1,m()}function j(o){o.pointerType==="mouse"||!o.isPrimary||(c={id:o.pointerId,x:o.clientX},D(o))}function J(o){c&&o.pointerId!==c.id||(c=null,s.x=s.y=s.light=0,m())}function O(){W=performance.now(),m()}const Q=new ResizeObserver(m),Z=new IntersectionObserver(([o])=>{R=o.isIntersecting,R?window.addEventListener("scroll",O,{passive:!0}):window.removeEventListener("scroll",O),m()});function U(){if(!M){M=!0,cancelAnimationFrame(_),clearTimeout(I),ue(A),Q.disconnect(),Z.disconnect(),window.removeEventListener("scroll",O),f.removeEventListener("pointermove",D),f.removeEventListener("pointerdown",j);for(const o of["pointerup","pointercancel","pointerleave"])f.removeEventListener(o,J);document.removeEventListener("visibilitychange",m),t.removeEventListener("webglcontextlost",U),t.removeAttribute("data-ready"),t.removeAttribute("data-lit"),fe.forEach(o=>e.deleteTexture(o)),e.deleteProgram(w),E()}}f.addEventListener("pointermove",D),f.addEventListener("pointerdown",j);for(const o of["pointerup","pointercancel","pointerleave"])f.addEventListener(o,J);return document.addEventListener("visibilitychange",m),t.addEventListener("webglcontextlost",U),Q.observe(t),Z.observe(t),{dispose:U}}export{Ye as createRoom};
