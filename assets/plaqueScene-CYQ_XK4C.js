import{V as We,s as Ie,C as W,an as ze,ao as J,B as Z,ap as at,aq as _e,ar as it,as as rt,at as st,au as fe,A as lt,av as ct,aw as ft,W as ut,S as ht,a as mt,G as vt,ab as dt,g as te,M as ne,b as qe,ax as oe,ay as pt,az as gt,aA as xt,R as yt,u as wt,i as Oe,aB as je,v as bt,X as qt,e as zt,aC as Mt,aD as At}from"./three.module-5cPLzJwi.js";import{m as Lt}from"./BufferGeometryUtils-MNNoIrOA.js";const ye=Math.PI*2,k=We,{sin:ae,cos:kt,PI:G}=Math;function Bt(e){const l=[],a=(v,w=1)=>{const b=v.index?v.toNonIndexed():v;b!==v&&v.dispose(),b.hasAttribute("uv")||b.setAttribute("uv",new Ie(new Float32Array(b.getAttribute("position").count*2),2)),b.setAttribute("finish",new Ie(new Float32Array(b.getAttribute("position").count).fill(w),1)),l.push(b)},n={ambiental:Tt,empresarial:Nt,tributario:St,previdenciario:Ct}[e];n(a);const r=Lt(l);l.forEach(v=>v.dispose()),r.computeBoundingBox();const o=r.boundingBox,i=o.getCenter(new k),f=o.getSize(new k),c=Math.min(2.62/f.x,2.12/f.y);return r.translate(-i.x,-i.y,-o.min.z),r.scale(c,c,Math.min(c,.46/f.z)),r}function O(e,l,a=24,n=8){return new it(e,a,l,n,!1)}function ie(e,l,a){return new rt(e,{depth:l,bevelEnabled:!0,bevelThickness:a,bevelSize:a,bevelSegments:3,curveSegments:16})}function U(e,l,a,n,r){return new st(n,r,8,64).translate(e,l,a)}function Tt(e){const l=(n,r,o)=>{const i=new J;i.moveTo(n[0][0],n[0][1]);for(const[f,c]of n.slice(1))i.lineTo(f,c);i.closePath(),e(ie(i,.041,.011).translate(0,0,r),o),e(O(new fe(n.slice(0,-2).map(([f,c])=>new k(f,c,r+.066))),.016,48,6),1.13)};e(new W(.23,.23,.05,48).rotateX(Math.PI/2).translate(.52,.74,.066),1.1),e(U(.52,.74,.125,.3,.012),.93),l([[-1.14,.04],[-.78,.37],[-.53,.31],[-.08,.79],[.22,.56],[.51,.24],[.92,.48],[1.27,.23],[1.27,-.14],[-1.14,-.15]],.06,.78),l([[-1.23,.14],[-.55,.06],[-.2,.36],[.13,.16],[.58,.08],[1.04,.21],[1.29,.16],[1.28,-.27],[-1.22,-.27]],.14,.93),l([[-1.31,-.06],[-.91,.009],[-.36,-.11],[.14,-.16],[.77,-.1],[1.27,.08],[1.22,-.31],[-1.3,-.32]],.22,.65);for(let n=0;n<4;n++){const r=-.38-n*.136,o=1.18-.117*n,i=new ze(new k(-o,r+.06,.28),new k(-.25,r+.05,.29),new k(.51,r-.13,.29),new k(o,r+.05,.28));e(O(i,.009,42,6),.78)}const a=new J;a.moveTo(.47,-.18),a.bezierCurveTo(-.84,-.36,1.37,-.53,-.59,-.98),a.lineTo(-.18,-.98),a.bezierCurveTo(1.32,-.48,-.48,-.36,.47,-.18),e(ie(a,.024,.008).translate(0,0,.326),1.23),Ft((n,r)=>e(n.scale(.49,.49,.49).rotateZ(.72).translate(-.97,.04,.365),r))}function Ft(e){const l=new ze(new k(-.97,-1.01,.05),new k(.11,-.64,.08),new k(-.19,.37,.16),new k(.648,.873,.1));e(O(l,.021,38,10));function a(n,r,o,i,f,c,v){const w=l.getPoint(n),b=r-w.x,q=o-w.y,P=Math.hypot(b,q),N=new k(-q/P,b/P,0);function S(h,z){const F=Math.pow(Math.max(0,ae(G*h)),.84)*(.86+.31*h),M=z*i*F,I=85e-5*kt(h*G*22-Math.abs(z)*4),d=w.z+c*ae(G*h)+.05*h+M*(v+.45*(h-.5))+i*F*(.44*Math.abs(z)-.25*z*z)+I*F;return new k(w.x+b*h,w.y+q*h,d).addScaledVector(N,M+f*ae(h*G))}const u=44,m=10;for(const h of[-1,1]){const z=[],F=[];for(let d=0;d<=u;d++)for(let p=0;p<=m;p++){S(d/u,h*p/m).toArray(z,z.length);const y=d*(m+1)+p,T=y+m+1;d<u&&p<m&&F.push(...h>0?[y,T,T+1,y,T+1,y+1]:[y,T+1,T,y,y+1,T+1])}const M=new lt;M.setAttribute("position",new ct(z,3)),M.setIndex(F),M.computeVertexNormals(),e(M);const I=Array.from({length:19},(d,p)=>S(p/18,h));e(O(new fe(I),.0065,28,6),1.18);for(let d=0;d<7;d++){const p=.13+d*.095,y=Array.from({length:6},(T,V)=>S(p+.154*V/5,h*.88*V/5));e(O(new fe(y),.0036,7,4),.72)}}const g=Array.from({length:21},(h,z)=>S(z/20,0));e(O(new fe(g),.012,24,7),1.18)}a(.1,-1.07,.25,.194,-.07,.082,.4),a(.17,.74,-.78,.22,.075,.106,-.25),a(.32,-.69,.73,.199,.053,.132,-.34),a(.39,1.13,-.047,.26,-.07,.138,.25),a(.56,.055,1.02,.18,.009,.104,.35),a(.64,1.18,.64,.176,-.06,.086,-.17),a(.76,.97,1.18,.154,.061,.16,.14)}function Nt(e){function l(a,n,r,o,i,f,c,v){for(const b of[-1,1]){let q=function(u,m,g,h,z,F){const M=(m-u)*P,I=(u+m)/2,d=new Z(M,h,.016),p=d.getAttribute("position");for(let y=0;y<p.count;y++){const T=p.getX(y)+I*P;p.setXYZ(y,a+b*T,n+g+p.getY(y)-T*.32,f+p.getZ(y)+z-.145*T/P)}d.computeVertexNormals(),e(d,F)};const P=b<0?o:i,N=r-n;q(0,1,N/2,N,0,2);const S=b<0?v:Math.max(3,v-1);for(let u=0;u<=c;u++)q(0,1,N*u/c,.012,.017,u===c?1.25:.67);for(let u=0;u<=S;u++){const m=(u===0||u===S?.015:.009)/P;q(u/S-m,u/S+m,N/2,N+.027,.034,b<0?1.15:.92)}q(-.025,1.03,N,.044,.04,1.15),q(0,1,N-.067,.018,.046,.86),q(-.025,1.025,.013,.048,.033,1.12)}}l(-.62,-.84,.57,.34,.31,.155,10,5),l(.62,-.79,.32,.33,.4,.15,8,4),l(.09,-.82,1.08,.44,.35,.305,14,6),l(-.26,-.92,.064,.35,.27,.478,6,4),l(.46,-.92,-.28,.26,.34,.49,4,3);for(const a of[-.105,.085,.26])e(new Z(.021,.149,.023).translate(a,1.112,.304),1.16);e(new Z(.42,.022,.034).translate(.08,1.175,.304),1.14),e(new Z(2.22,.035,.08).translate(0,-1.061,.49),1.15),e(new Z(1.9,.019,.065).translate(0,-1.121,.49),.87)}function St(e){function l(o,i,f){f(new W(o,o,i,76,1,!0),3);for(const c of[-1,1])f(new ft(o,76).rotateX(-c*G/2).translate(0,c*i/2,0),.87),f(U(0,0,0,o-.018,.018).rotateX(G/2).translate(0,c*i/2,0),1.22)}for(let o=0;o<8;o++){const i=-.45+.029*ae(o*2.85),f=-.75+o*.178;l(.652,.143,(c,v)=>e(c.translate(i,f,0).rotateX(.34),v))}const a=(o,i)=>e(o.rotateZ(.11).rotateX(-.084).rotateY(-.17).translate(.417,-.215,.746),i),n=.749;l(n,.126,(o,i)=>a(o.rotateX(G/2),i)),a(U(0,0,.068,n-.082,.013),1.19),a(U(0,0,.066,n-.108,.0045),.52);for(let o=0;o<60;o++){const i=o*ye/60;a(new Z(.014,o%5===0?.04:.023,.018).translate(0,n-.051,.068).rotateZ(i),1.18)}for(let o=0;o<9;o++)a(U(0,0,.064,.55+o*.008,.0026),o%2?.78:1.12);for(const o of[-1,1]){const i=new J;i.absarc(0,0,.142,0,ye,!1);const f=new at;f.absarc(0,0,.07,0,ye,!0),i.holes.push(f),a(ie(i,.062,.012).translate(o*.208,-o*.222,.066),1.24)}const r=new J;r.moveTo(-.288,-.426),r.lineTo(-.205,-.426),r.lineTo(.288,.426),r.lineTo(.205,.426),r.closePath(),a(ie(r,.063,.012).translate(0,0,.065),1.22)}function Ct(e){for(const n of[-1,1]){const r=new W(.71,.71,.075,64);e(r.translate(0,n*1.02,.12),1.15),e(new W(.65,.65,.06,64).translate(0,n*.95,.12),.82),e(U(0,0,0,.68,.02).rotateX(G/2).translate(0,n*.97,.12),1.24);for(const i of[-.58,.58])e(new W(.025,.025,.96,16).translate(i,n*.47,.25)),e(new W(.052,.052,.18,16).translate(i,n*.83,.25),1.16),e(new _e(.052,16,10).translate(i,n*.72,.25),1.25);const o=new ze(new k(.46*n,.92,.2),new k(.52*n,.22,.2),new k(-.52*n,-.22,.2),new k(-.46*n,-.92,.2));e(O(o,.032,48,10),1.2)}for(const n of[-.58,.58])for(let r=0;r<11;r++)e(new W(.044,.044,.017,12).translate(n,(r-5)*.111,.25),1.15);const l=new J;l.moveTo(-.326,.5),l.lineTo(.326,.5),l.quadraticCurveTo(.29,.37,0,.08),l.quadraticCurveTo(-.29,.37,-.326,.5);const a=new J;a.moveTo(-.39,-.86),a.quadraticCurveTo(0,-.45,.39,-.86),a.closePath();for(const n of[l,a])e(ie(n,.06,.012).translate(0,0,.16),.94);for(let n=0;n<10;n++)e(new _e(.014,8,6).translate(ae(n)*.009,.04-n*.068,.2),1.22)}const we=`// The light of the actual room, shared by the stone, the relief and the molten
// brass: a tall window on the left, warm LED lines under the shelves on the
// right, an ivory ceiling and walnut below. Values are linear until film().
uniform vec2 light;
uniform float exposure;
uniform float front;
uniform float band;
uniform sampler2D grain;

float rand(vec2 uv){return texture2D(grain,uv/256.).r;}
float noise(vec2 uv){
  vec2 t=floor(uv), f=fract(uv);
  f=f*f*(3.-2.*f);
  return rand(t+.5+f);
}
float strip(float value,float c,float width){
  float f=(value-c)/width;
  return exp(-f*f);
}
float band2(float t,float start,float end,float blur){
  return smoothstep(start-blur,start+blur,t)*(1.-smoothstep(end-blur,end+blur,t));
}
// The light crosses the panel on a diagonal. Behind it everything belongs to
// the new area; ahead of it, to the previous one.
float across(vec2 q){return q.x-.44*q.y;}
float swept(vec2 q){return clamp((front-across(q))/band+.5,0.,1.);}
float crest(vec2 q){return strip(across(q),front,band*.34);}

vec3 room(vec3 d,float rough){
  float soft=.045+rough*.62;
  vec3 c=mix(vec3(.062,.032,.017),vec3(.4,.325,.235),smoothstep(-.6-soft,1.05,d.y));
  float az=d.x-light.x*.34, el=d.y-light.y*.26;
  float window=band2(az,-.86,-.28,soft)*band2(el,.02,.92,soft);
  c+=vec3(1.62,1.5,1.28)*window*(1.-.32*strip(az,-.56,.03+soft*.3)*(1.-rough));
  float shelf=strip(el,.44,.028+soft*.5)+strip(el,-.03,.024+soft*.5)+.8*strip(el,-.46,.024+soft*.5);
  shelf*=smoothstep(.12-soft,.3+soft,az)*(1.-smoothstep(.86,1.02,az));
  c+=vec3(2.5,1.62,.82)*shelf*(.05/(.026+soft*.5));
  c+=vec3(.2,.165,.12)*strip(d.x*.8+d.y,.12,.22+soft);
  return c;
}
vec3 keyLight(){return normalize(vec3(-.62+light.x,.86-light.y*.8,1.15));}

// Satin brass, like the plates and trims in the office. Edges are polished.
vec3 brass(vec3 N,vec3 V,vec3 at,float rough,float ao,float sun){
  float facing=clamp(dot(-V,N),0.,1.);
  vec3 f0=vec3(.735,.455,.2);
  vec3 F=f0+(1.-f0)*pow(1.-facing,5.)*.7;
  vec3 R=normalize(reflect(V,N)+vec3(at.xy*vec2(.3,.24),0.));
  vec3 c=room(R,rough)*mix(ao,1.,.12);
  vec3 L=keyLight();
  float ndl=max(dot(N,L),0.);
  float ndh=max(dot(N,normalize(L-V)),0.);
  float a=rough*rough;
  float d=a*a/(3.1416*pow(ndh*ndh*(a*a-1.)+1.,2.));
  c+=vec3(1.,.92,.78)*(min(d*.16,4.)+.3)*ndl*sun;
  return c*F;
}

vec3 film(vec3 c){
  c*=exposure;
  c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);
  return pow(clamp(c,0.,1.),vec3(1./2.2));
}
`,Vt=`// The relief itself. It rises from the panel as the light goes by.
varying vec3 p;
varying vec3 n;
varying vec3 eye;
varying float alloy;
varying float risen;
varying vec2 mapping;
uniform sampler2D heightField;

void main(){
  if(risen<.03) discard;
  vec3 V=normalize(eye);
  vec3 N=normalize(n);
  if(dot(N,V)>0.) N=-N;
  float reeding=1.;
  if(alloy>2.5){
    float t=mapping.x*6.283185*108.;
    float fade=1.-smoothstep(2.,6.,fwidth(t));
    reeding+=.22*fade*cos(t);
    N=normalize(N+vec3(.16*fade*sin(t),0.,0.));
  }
  // Fine brushing across the plates, lost on the polished edges.
  float scratch=texture2D(grain,(p.xy*vec2(49.,671.)+p.z*88.)/256.).r-.5;
  float polish=smoothstep(1.02,1.24,alloy)*(1.-step(1.5,alloy));
  N=normalize(N+vec3(.0,.05,.0)*scratch*(1.-polish));

  vec2 uv=p.xy/3.2+.5;
  // Higher surfaces nearby darken the hollows, and the same field casts the
  // shadow of one piece on another as the light moves.
  float cavity=0.;
  for(int i=1;i<=3;i++){
    vec2 z=textureLod(heightField,uv,float(i)+.4).rg;
    cavity+=smoothstep(.0,.05,z.r*.5-p.z*z.g);
  }
  float ao=1.-.24*cavity;
  vec3 L=keyLight();
  float shade=0.;
  for(int i=1;i<=7;i++){
    float h=.034*float(i);
    float z=textureLod(heightField,uv+L.xy/L.z*h/3.2,.6+h*9.).r*.5;
    shade=max(shade,smoothstep(.0,.05+h*.4,z-p.z-h-.012));
  }
  float sun=1.-.82*shade;

  float rough=mix(.36,.17,polish)+.09*scratch;
  vec3 c;
  if(alloy>1.5&&alloy<2.5){
    // Smoked glass between the mullions reflects the window and the shelves.
    vec3 R=normalize(reflect(V,N)+vec3(p.xy*vec2(.34,.4),0.));
    c=vec3(.016,.019,.021)+room(R,.1)*(.2+.5*pow(1.-clamp(dot(-V,N),0.,1.),3.));
    c*=mix(ao,1.,.3);
  } else {
    c=brass(N,V,p,rough,ao,sun);
    c*=alloy>2.5?reeding:mix(.7,1.12,smoothstep(.5,1.2,alloy));
  }
  c+=c*vec3(1.3,1.05,.72)*crest(p.xy);
  c+=(texture2D(grain,gl_FragCoord.xy/256.).r-.5)*.008;
  gl_FragColor=vec4(film(c),1.);
}
`,Dt=`// Between two reliefs the brass melts. The outline is the blend of both
// silhouettes, blurred by the heat of the passing light, so one shape flows
// into the next before the details rise again.
varying vec2 q;
varying vec3 eye;
uniform sampler2D fieldA;
uniform sampler2D fieldB;
uniform sampler2D softA;
uniform sampler2D softB;
uniform mat3 turn;
uniform float clock;

float pool(vec2 at,out float cover){
  float s=swept(at);
  float heat=4.*s*(1.-s);
  vec2 uv=at/3.2+.5;
  float blur=smoothstep(0.,.7,heat);
  vec2 a=mix(textureLod(fieldA,uv,1.6).rg,texture2D(softA,uv).rg,blur);
  vec2 b=mix(textureLod(fieldB,uv,1.6).rg,texture2D(softB,uv).rg,blur);
  float m=smoothstep(.16,.84,s);
  vec2 f=mix(a,b,m);
  cover=f.g;
  float round_=pow(clamp((f.g-.4)/.5,0.,1.),.55);
  float swell=.012*sin(across(at)*8.-clock*7.)*heat;
  return round_*(.075+f.r*.2+swell)*heat-(1.-heat)*.06;
}
void main(){
  float cover,ignore;
  float h=pool(q,cover);
  float s=swept(q);
  float edge=smoothstep(.4,.4+max(fwidth(cover)*1.5,.004),cover);
  if(s<=.002||s>=.998||edge<.02||h<-.016) discard;
  float e=.018;
  float hx=pool(q+vec2(e,0.),ignore)-pool(q-vec2(e,0.),ignore);
  float hy=pool(q+vec2(0.,e),ignore)-pool(q-vec2(0.,e),ignore);
  vec3 N=normalize(turn*normalize(vec3(-hx,-hy,2.*e*.62)));
  vec3 V=normalize(eye);
  vec3 c=brass(N,V,vec3(q,h),.13,1.,1.);
  // Heat glow at the crest of the light.
  float heat=4.*s*(1.-s);
  c+=vec3(1.05,.52,.17)*pow(heat,3.)*.34;
  gl_FragColor=vec4(film(c),edge);
}
`,Pt=`// Honed stone, oak or graphite behind the relief, and the lit shelf at the end.
varying vec3 p;
varying vec3 n;
varying vec3 eye;
uniform vec3 tintA;
uniform vec3 tintB;
uniform vec3 kindA;
uniform vec3 kindB;
uniform sampler2D fieldA;
uniform sampler2D fieldB;
uniform float edgePosition;
uniform float night;

struct Slab{vec3 color;float height;float gloss;float rough;};

float fbm(vec2 q){
  float x=0.;
  mat2 rot=mat2(.854,-.52,.52,.854);
  for(int i=0;i<4;i++){
    x+=abs(.5-noise(q))*exp2(-.82*float(i));
    q=rot*q*2.11+4.23;
  }
  return x;
}
// kind: oak, graphite, layered travertine. What remains is veined stone.
Slab slab(vec2 q,vec3 tint,vec3 kind,float cloud,float fine){
  Slab m;
  if(kind.x>.5){
    float bend=noise(vec2(q.x*1.5+3.,q.y*.34))*.62+noise(vec2(q.x*4.7,q.y*.8))*.13;
    float ring=fract((q.x*1.35+bend)*4.6);
    ring=smoothstep(0.,.78,ring)*(1.-smoothstep(.86,1.,ring));
    float fiber=noise(vec2(q.x*94.,q.y*2.1+cloud));
    float pore=smoothstep(.66,.95,noise(vec2(q.x*165.,q.y*6.)))*(.4+.6*ring);
    m.color=tint*mix(1.18,.7,ring*.62+fiber*.3)*(1.-.3*pore)*(.9+.2*cloud);
    m.color=mix(m.color,m.color*vec3(1.06,.95,.84),ring);
    m.height=-.0035*pore-.0011*fiber;
    m.gloss=.5;m.rough=.42;
  } else if(kind.y>.5){
    float satin=noise(vec2(q.x*1.7,q.y*250.))-.5;
    float wide=noise(vec2(q.x*.8,q.y*39.))-.5;
    m.color=tint*(1.+.12*satin+.07*wide+.16*(cloud-.5));
    m.height=.0009*satin;
    m.gloss=1.1;m.rough=.4;
  } else {
    vec2 w=q+vec2(.22*cloud,.1*fine);
    float layers=noise(vec2(w.x*.7,w.y*4.6))*.5+noise(vec2(w.x*1.5+9.,w.y*13.))*.32+noise(vec2(w.x*3.,w.y*33.))*.18;
    float pit=smoothstep(.74,.97,noise(vec2(q.x*17.+fine*2.,q.y*52.)))*smoothstep(.56,.8,noise(vec2(q.x*1.3,q.y*6.)+7.));
    float path=abs(noise(q*vec2(1.1,1.5)+vec2(cloud*1.2,-fine*.4))-.53);
    float vein=(.34*exp(-path*64.)+.2*exp(-path*13.))*(.2+fine);
    vec3 travertine=mix(tint*vec3(.86,.79,.7),tint*vec3(1.2,1.2,1.22),layers)*(.94+.14*cloud);
    travertine*=mix(vec3(1.),vec3(.62,.54,.46),pit*.7);
    vec3 marble=tint*(.82+.26*cloud+.2*fine)+vec3(.3,.26,.22)*vein;
    m.color=mix(marble,travertine,kind.z);
    m.height=mix(.0008*vein,-.0055*pit,kind.z);
    m.gloss=mix(.85,.42,kind.z);m.rough=mix(.3,.46,kind.z);
  }
  return m;
}
vec3 bump(vec3 N,float h){
  vec3 dx=dFdx(eye),dy=dFdy(eye);
  vec3 r1=cross(dy,N),r2=cross(N,dx);
  float det=dot(dx,r1);
  vec3 g=sign(det)*(dFdx(h)*r1+dFdy(h)*r2);
  return normalize(abs(det)*N-g);
}
// March from the stone towards the light through the height of the relief.
float shadow(sampler2D field,vec2 q,vec3 L,float jitter){
  // The coarse levels tell whether any brass stands here or on the way to the
  // light. Most of the slab has none and needs no march.
  vec2 under=q/3.2+.5;
  float near=textureLod(field,under,5.).g+textureLod(field,under+L.xy/L.z*.22/3.2,6.).g;
  if(near<.002) return 1.;
  float shade=0.;
  for(int i=0;i<13;i++){
    float h=.034*(float(i)+jitter);
    vec2 uv=(q+L.xy/L.z*h)/3.2+.5;
    vec2 z=textureLod(field,uv,1.2+h*9.5).rg;
    shade=max(shade,smoothstep(.0,.075+h*.3,z.r*.5-h*z.g+.02*z.g)*z.g);
    if(shade>.995) break;
  }
  float contact=textureLod(field,under,2.2).g*.42+textureLod(field,under,4.3).g*.3;
  return (1.-.8*shade)*(1.-contact);
}
void main(){
  vec3 V=normalize(eye);
  vec3 N=normalize(n);
  vec2 q=p.xy;
  float dust=rand(gl_FragCoord.xy)-.5;
  float s=swept(q);
  float cloud=fbm(q*vec2(.8,1.1)+6.5);
  float fine=fbm(q*2.4+1.17);
  float change=smoothstep(.34,.66,s);
  Slab m=slab(q,tintB,kindB,cloud,fine);
  float fall=1.;
  vec3 L=keyLight();
  float jitter=.5+.5*(dust+.5);
  if(change<1.){
    Slab o=slab(q,tintA,kindA,cloud,fine);
    m.color=mix(o.color,m.color,change);
    m.height=mix(o.height,m.height,change);
    m.gloss=mix(o.gloss,m.gloss,change);
    m.rough=mix(o.rough,m.rough,change);
    fall=mix(shadow(fieldA,q,L,jitter),shadow(fieldB,q,L,jitter),smoothstep(.2,.8,s));
  } else fall=shadow(fieldB,q,L,jitter);

  N=bump(N,m.height);
  float ndl=max(dot(N,L),0.);
  // Window light falls in a soft diagonal, as in the photos of the room.
  float cut=q.x-.62*q.y+light.x*.6;
  float beam=.66+.34*band2(cut,-1.5,1.05,.5)+.1*band2(cut,-1.24,-.84,.12);
  float wash=exp(-.42*length((q-vec2(-.5+light.x*1.4,.9-light.y))*vec2(.62,.95)));
  vec3 lit=vec3(.42,.395,.365)*(.72+.28*fall);
  lit+=vec3(1.02,.95,.84)*ndl*beam*fall*(.55+.62*wash);
  vec3 R=reflect(V,N);
  vec3 c=m.color*lit;
  float ndh=max(dot(N,normalize(L-V)),0.);
  c+=vec3(1.,.93,.8)*pow(ndh,mix(90.,16.,m.rough))*.1*m.gloss*fall*beam;
  c+=(room(R,m.rough)-.3)*.035*m.gloss*fall;

  // Warm light spilling from the shelf at the end of the panel.
  float away=edgePosition-q.x;
  float spill=exp(-max(away,0.)*1.25)*(.8+.2*noise(vec2(q.y*.7,3.)));
  c+=m.color*vec3(1.25,.72,.3)*spill*mix(.5,1.35,night);
  c+=(m.color*1.25+.05)*vec3(1.25,.98,.62)*crest(q)*step(s,.999);

  if(away<0.){
    float x=-away;
    float t=x/.034*2.-1.;
    vec3 trim=normalize(n+vec3(t*.75,0.,0.));
    if(x<.034) c=brass(trim,V,p*.4,.24,1.,.8)*(1.-.5*pow(abs(t),6.));
    else {
      float slat=fract((x-.12)/.105)*2.-1.;
      float inside=1.-smoothstep(.7,.92,abs(slat));
      float fiber=noise(vec2(q.x*70.,q.y*1.8));
      vec3 wood=vec3(.155,.077,.036)*(.72+.5*fiber);
      vec3 M=normalize(n+vec3(slat*.85,0.,0.));
      float led=exp(-max(x-.075,0.)*3.4);
      c=wood*(.2+.62*max(dot(M,L),0.))+wood*vec3(4.4,2.7,1.2)*led*max(.12,.45-slat*.62);
      c*=.12+.88*inside;
      c+=wood*crest(q)*1.4;
      if(x<.12) c=vec3(.03,.017,.009);
      c+=vec3(3.4,2.5,1.45)*strip(x,.077,.013)+vec3(.5,.27,.1)*strip(x,.077,.05);
    }
  }
  c+=dust*.012*(.3+c);
  gl_FragColor=vec4(film(c),1.);
}
`,Ge={ambiental:{tint:[.5,.405,.285],kind:[0,0,1],yaw:-.27,pitch:-.12,light:.02},empresarial:{tint:[.385,.225,.122],kind:[1,0,0],yaw:-.16,pitch:-.085,light:-.16},tributario:{tint:[.112,.133,.15],kind:[0,1,0],yaw:-.33,pitch:-.065,light:.14},previdenciario:{tint:[.46,.286,.222],kind:[0,0,0],yaw:-.21,pitch:-.15,light:-.08}},Rt=880,be=2.5,Xe=99,Ye=`
varying vec3 p;
varying vec3 n;
varying vec3 eye;
void main(){
  p=position;
  n=normalMatrix*normal;
  vec4 v=modelViewMatrix*vec4(position,1.);
  eye=v.xyz;
  gl_Position=projectionMatrix*v;
}`,Et=`
attribute float finish;
uniform float front;
uniform float band;
uniform float direction;
varying vec3 p;
varying vec3 n;
varying vec3 eye;
varying float alloy;
varying float risen;
varying vec2 mapping;
void main(){
  float s=clamp((front-position.x+.44*position.y)/band+.5,0.,1.);
  risen=direction==0.?1.:direction>0.?smoothstep(.47,1.,s):1.-smoothstep(0.,.53,s);
  p=position;
  alloy=finish;
  mapping=uv;
  n=normalMatrix*vec3(normal.xy*max(risen,.02),normal.z);
  vec4 v=modelViewMatrix*vec4(position.xy,position.z*risen-.05*(1.-risen),1.);
  eye=v.xyz;
  gl_Position=projectionMatrix*v;
}`,It=`
uniform float front;
uniform float band;
uniform sampler2D fieldA;
uniform sampler2D fieldB;
uniform sampler2D softA;
uniform sampler2D softB;
varying vec2 q;
varying vec3 eye;
void main(){
  q=position.xy;
  float s=clamp((front-q.x+.44*q.y)/band+.5,0.,1.);
  float heat=4.*s*(1.-s);
  vec2 uv=q/3.2+.5;
  float blur=smoothstep(0.,.7,heat);
  vec2 a=mix(textureLod(fieldA,uv,1.6).rg,texture2D(softA,uv).rg,blur);
  vec2 b=mix(textureLod(fieldB,uv,1.6).rg,texture2D(softB,uv).rg,blur);
  vec2 f=mix(a,b,smoothstep(.16,.84,s));
  float h=pow(clamp((f.g-.4)/.5,0.,1.),.55)*(.075+f.r*.2)*heat-(1.-heat)*.06;
  vec4 v=modelViewMatrix*vec4(q,h,1.);
  eye=v.xyz;
  gl_Position=projectionMatrix*v;
}`;function _t(){const e=new Uint8Array(65536);let l=73465;for(let n=0;n<e.length;n++)l=1664525*l+1013904223>>>0,e[n]=l>>>24;const a=new gt(e,256,256,xt);return a.wrapS=a.wrapT=yt,a.minFilter=a.magFilter=wt,a.needsUpdate=!0,a}function jt(e,l){const n=e.extensions.has("EXT_color_buffer_float")?Mt:At,r=new je(512,512,{type:n,minFilter:bt,generateMipmaps:!0,samples:4}),o=new qt(-1.6,1.6,1.6,-1.6,.1,8);o.position.z=4;const i=new ne(l,new oe({vertexShader:Ye,side:Oe,fragmentShader:"varying vec3 p;void main(){gl_FragColor=vec4(p.z*2.,1.,0.,1.);}"}));e.setRenderTarget(r),e.clear(),e.render(i,o),i.material.dispose();const[f,c]=[0,1].map(()=>new je(128,128,{type:n,depthBuffer:!1})),v=new oe({uniforms:{map:{value:r.texture},along:{value:new te(1,0)},lod:{value:2}},vertexShader:"varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 at;
uniform sampler2D map;
uniform vec2 along;
uniform float lod;
void main(){
  vec4 c=vec4(0.);
  float total=0.;
  for(int i=-7;i<=7;i++){
    float w=exp(-float(i*i)/19.);
    c+=textureLod(map,at+along*float(i)/128.,lod)*w;
    total+=w;
  }
  gl_FragColor=c/total;
}`}),w=new ne(new qe(2,2),v);return w.frustumCulled=!1,e.setRenderTarget(f),e.render(w,o),v.uniforms.map.value=f.texture,v.uniforms.lod.value=0,v.uniforms.along.value.set(0,1),e.setRenderTarget(c),e.render(w,o),e.setRenderTarget(null),w.geometry.dispose(),v.dispose(),f.dispose(),{field:r,soft:c}}function Wt(e,l){const a=e.getContext("webgl2",{antialias:!0,powerPreference:"low-power"});if(!a||l.aborted)return;const n=new ut({canvas:e,context:a,antialias:!0}),r=new ht,o=new mt(35,1,.1,60),i=new vt,f=new dt,c={light:{value:new te},exposure:{value:1},front:{value:Xe},band:{value:be},grain:{value:_t()},fieldA:{value:f},fieldB:{value:f},softA:{value:f},softB:{value:f}},v=()=>({value:new We}),w={...c,tintA:v(),tintB:v(),kindA:v(),kindB:v(),edgePosition:{value:1.82},night:{value:0}},b=new ne(new qe(40,28),new oe({uniforms:w,vertexShader:Ye,fragmentShader:we+Pt}));b.position.z=-.016;const q=new ne(new qe(3.1,2.7,124,108),new oe({uniforms:{...c,turn:{value:new pt},clock:{value:0}},vertexShader:It,fragmentShader:we+Dt,transparent:!0}));q.visible=!1,q.renderOrder=2,i.add(b,q),r.add(i);const P=new Set([c.grain.value,f,b.geometry,b.material,q.geometry,q.material]),N=new Map;function S(t){let s=N.get(t);if(!s){const x=Bt(t),{field:A,soft:D}=jt(n,x),R=new oe({vertexShader:Et,fragmentShader:we+Vt,side:Oe,uniforms:{...c,heightField:{value:A.texture},direction:{value:0}}});s={mesh:new ne(x,R),field:A.texture,soft:D.texture},s.mesh.visible=!1,N.set(t,s),i.add(s.mesh),[x,R,A,D].forEach(le=>P.add(le))}return s}let u,m="ambiental",g,h=1,z=1,F=1,M=0,I=0,d=!1,p=!1,y=0,T=-1/0;const V=new te,X=new te,_=new te,L={x:0,y:0,vx:0,vy:0};let B=null;const K=matchMedia("(prefers-reduced-motion: reduce)"),Me=t=>t*t*(3-2*t);let Y=0,Ae=0,Le=704,ke=0,ue=0,H=!1,re=3;const se=()=>ue>=3;function He(t){const s=se()?420:ke>=2?Le:Y,x=t?Math.min(1,s/Y):1,A=Math.round(Y*x),D=Math.round(Ae*x);(e.width!==A||e.height!==D)&&n.setSize(A,D,!1)}function C(){!d||document.hidden?H=!1:!p&&!M&&(M=requestAnimationFrame(Je))}function Be(t){g=m,m=t,h=0,z=1,F=1}function Ze(t){if(!g){u&&u!==m&&Be(u);return}h+=t/Rt*z*F,h<=0?(m=g,g=void 0):h>=1&&(g=void 0),!g&&(h=1,z=F=1,u&&u!==m&&Be(u))}function Te(){u&&(m=u),g=void 0,h=z=F=y=1}function Ue(t,s,x){for(let D=Math.min(t,.12);D>0;D-=.008){const R=Math.min(D,.008);L.vx+=(118*(s-L.x)-13.5*L.vx)*R,L.vy+=(118*(x-L.y)-13.5*L.vy)*R,L.x+=L.vx*R,L.y+=L.vy*R}const A=Math.hypot(s-L.x,x-L.y)+Math.hypot(L.vx,L.vy)*.1>6e-4;return A||Object.assign(L,{x:s,y:x,vx:0,vy:0}),A}function Je(t){if(M=0,!d||p||document.hidden||!Y)return;const s=e.getBoundingClientRect();if(s.bottom<0||s.top>window.innerHeight){H=!1,C();return}Fe(t)}function Fe(t){const s=K.matches,x=H?t-I:16;H&&x>42&&ke++,H&&!se()&&(ue=x>140?ue+(x>900?3:1):0),I=t,s?(Te(),V.set(0,0),X.set(0,0),_.set(0,0),Object.assign(L,{x:0,y:0,vx:0,vy:0})):se()?Te():(Ze(x),y=Math.min(1,y+x/1100));const A=x/1e3,D=!s&&Ue(A,V.x*.1+X.x,V.y*.05+X.y),R=1-Math.exp(-A*9),le=V.x+X.x*2.1,Pe=V.y+X.y*2.4;_.x+=(le-_.x)*R,_.y+=(Pe-_.y)*R;const tt=Math.hypot(le-_.x,Pe-_.y)>.002,ve=s||se()?1:zt.clamp((t-T)/700,0,1),de=Math.sin(ve*Math.PI)**2,Re=g?Me(h):1,Ee=2*h-1,$=Ge[g??m],ee=Ge[m],pe=(j,E)=>j+(E-j)*Re,ge=g?Math.sin(Math.PI*Re):0;w.tintA.value.fromArray($.tint),w.tintB.value.fromArray(ee.tint),w.kindA.value.fromArray($.kind),w.kindB.value.fromArray(ee.kind),c.light.value.set(pe($.light,ee.light)+_.x*.5+de*.4,_.y*.42),i.rotation.set(pe($.pitch,ee.pitch)+L.y-ge*.05,pe($.yaw,ee.yaw)+L.x+de*.06+ge*.17,.012,"YXZ"),o.position.z=7.3+ge*.28-de*.2;const ce=g?-1:ve<1?ve:y<1?y:-1,nt=re+be;c.band.value=ce<0?be:1.1,c.front.value=g?nt*(.42*Ee+.58*Ee**3):ce<0?Xe:-re-1+(2*re+2)*Me(ce);const xe=!!g||D||tt||ce>=0;try{const j=S(m),E=g&&S(g);for(const{mesh:ot}of N.values())ot.visible=!1;j.mesh.visible=!0,j.mesh.material.uniforms.direction.value=E?1:0,c.fieldB.value=j.field,c.fieldA.value=E?E.field:j.field,E&&(c.softA.value=E.soft,c.softB.value=j.soft,E.mesh.visible=!0,E.mesh.material.uniforms.direction.value=-1,i.updateMatrixWorld(!0),q.material.uniforms.turn.value.setFromMatrix4(i.matrixWorld),q.material.uniforms.clock.value=h*2),q.visible=!!E,He(xe),n.render(r,o),p||(e.dataset.ready||(e.dataset.ready="true"),(!g||h>.92)&&e.dataset.model!==m&&(e.dataset.model=m))}catch{Q()}H=xe,xe&&C()}function he(){const t=e.clientWidth,s=e.clientHeight;if(!t||!s)return;const x=Math.min(devicePixelRatio||1,t<=530?2:1.65,1360/Math.max(t,s));Le=t<=530?480:704,Y=Math.round(t*x),Ae=Math.round(s*x);const A=Math.min(t*.59,s*.77);w.edgePosition.value=Math.max(1.82,t*1.04/A),re=Math.max(2.4,t*1.45/A),o.aspect=t/s,o.fov=2*Math.atan(s*2.61/A/14.6)*180/Math.PI,o.updateProjectionMatrix(),C()}function Ne(){const t=document.documentElement.classList.contains("dark");c.exposure.value=t?.62:1,w.night.value=t?1:0,C()}function Ke(t){if(K.matches||!d||!t.isPrimary)return;const s=e.getBoundingClientRect();if((B==null?void 0:B.id)===t.pointerId){const x=(t.clientX-B.x)/Math.min(s.width,620),A=(t.clientY-B.y)/Math.min(s.height,480);X.set(Math.atan(x*2.2)*.44,B.mouse?Math.atan(A*2)*.26:0)}else if(t.pointerType==="mouse")V.set(2*(t.clientX-s.left)/s.width-1,2*(t.clientY-s.top)/s.height-1);else return;C()}function Qe(t){if(!t.isPrimary||t.button>0||K.matches||!d)return;const s=t.pointerType==="mouse";B={id:t.pointerId,x:t.clientX,y:t.clientY,mouse:s},s&&e.setPointerCapture(t.pointerId)}function $e(t){(B==null?void 0:B.id)===t.pointerId&&(Math.hypot(t.clientX-B.x,t.clientY-B.y)<10&&(T=performance.now()),me())}function me(){B=null,X.set(0,0),C()}function et(){B!=null&&B.mouse||(V.set(0,0),me())}const Se={pointerdown:Qe,pointerup:$e,pointercancel:me,pointermove:Ke,pointerleave:et},Ce=new ResizeObserver(he),Ve=new IntersectionObserver(([t])=>{d=t.isIntersecting,d||V.set(0,0),C()}),De=new MutationObserver(Ne);function Q(){if(!p){p=!0,cancelAnimationFrame(M),Ve.disconnect(),Ce.disconnect(),De.disconnect(),K.removeEventListener("change",C);for(const[t,s]of Object.entries(Se))e.removeEventListener(t,s);e.removeEventListener("webglcontextlost",Q),document.removeEventListener("visibilitychange",C),e.removeAttribute("data-ready"),e.removeAttribute("data-model"),P.forEach(t=>t.dispose()),n.dispose()}}n.debug.onShaderError=(t,s,x,A)=>{Q()},K.addEventListener("change",C);for(const[t,s]of Object.entries(Se))e.addEventListener(t,s);return e.addEventListener("webglcontextlost",Q),document.addEventListener("visibilitychange",C),Ne(),he(),Ce.observe(e),Ve.observe(e),De.observe(document.documentElement,{attributes:!0,attributeFilter:["class"]}),{get alive(){return!p&&!a.isContextLost()},select(t){if(T=-1/0,u=t,!I){m=t;return}if(g)z=t===g?-1:1,F=t===g||t===m?1:3;else if(t===m)return;M||!d||document.hidden||p||(M=requestAnimationFrame(()=>{M=0,C()}))},refresh(){p||(d=!0,he(),Y&&(cancelAnimationFrame(M),M=0,Fe(performance.now())))},dispose:Q}}export{Wt as mount};
