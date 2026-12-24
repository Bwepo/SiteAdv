import{af as Fe,f as ge,B as pe,ag as Te,ah as W,ai as K,aj as ye,ak as be,al as U,am as Re,an as ke,V as H,ao as Ce,ap as Ge,r as Be,aq as Ne,ar as De,as as Xe,ac as Ie,ad as Ze,z as _e,G as Ve,t as oe,at as Ye,ae,au as je,av as Oe,R as We,j as Ue,A as ve,p as xe,aw as He,k as Je,E as Ke}from"./BufferGeometryUtils-NWeWjYKT.js";const D=Math.PI*2,T=ge,{sin:B,cos:G,PI:R}=Math;function Qe(e){const r=[],n=(s,z=1)=>{const f=s.index?s.toNonIndexed():s;f!==s&&s.dispose(),f.hasAttribute("uv")||f.setAttribute("uv",new pe(new Float32Array(f.getAttribute("position").count*2),2)),f.setAttribute("finish",new pe(new Float32Array(f.getAttribute("position").count).fill(z),1)),r.push(f)},l={ambiental:$e,empresarial:et,tributario:tt,civil:nt}[e];l(n);const u=Fe(r);r.forEach(s=>s.dispose()),u.computeBoundingBox();const i=u.boundingBox,c=i.getCenter(new T),a=i.getSize(new T),o=Math.min(2.62/a.x,2.12/a.y);return u.translate(-c.x,-c.y,-i.min.z),u.scale(o,o,Math.min(o,.46/a.z)),u}function O(e,r,n=24,l=8){return new be(e,n,r,l,!1)}function Q(e,r,n){return new Ce(e,{depth:r,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelSegments:3,curveSegments:16})}function J(e,r,n,l,u){return new Ge(l,u,8,64).translate(e,r,n)}function $e(e){const r=new Te(new T(-.97,-1.01,.05),new T(.11,-.64,.08),new T(-.19,.37,.16),new T(.648,.873,.1));e(O(r,.021,38,10));function n(l,u,i,c,a,o,s){const z=r.getPoint(l),f=u-z.x,d=i-z.y,p=Math.hypot(f,d),x=new T(-d/p,f/p,0);function M(y,q){const F=Math.pow(Math.max(0,B(R*y)),.84)*(.86+.31*y),S=q*c*F,E=85e-5*G(y*R*22-Math.abs(q)*4),g=z.z+o*B(R*y)+.05*y+S*(s+.45*(y-.5))+c*F*(.44*Math.abs(q)-.25*q*q)+E*F;return new T(z.x+f*y,z.y+d*y,g).addScaledVector(x,S+a*B(y*R))}const m=44,L=10;for(const y of[-1,1]){const q=[],F=[];for(let g=0;g<=m;g++)for(let v=0;v<=L;v++){M(g/m,y*v/L).toArray(q,q.length);const w=g*(L+1)+v,b=w+L+1;g<m&&v<L&&F.push(...y>0?[w,b,b+1,w,b+1,w+1]:[w,b+1,b,w,w+1,b+1])}const S=new Be;S.setAttribute("position",new Ne(q,3)),S.setIndex(F),S.computeVertexNormals(),e(S);const E=Array.from({length:19},(g,v)=>M(v/18,y));e(O(new U(E),.0065,28,6),1.18);for(let g=0;g<7;g++){const v=.13+g*.095,w=Array.from({length:6},(b,X)=>M(v+.154*X/5,y*.88*X/5));e(O(new U(w),.0036,7,4),.72)}}const N=Array.from({length:21},(y,q)=>M(q/20,0));e(O(new U(N),.012,24,7),1.18)}n(.1,-1.07,.25,.194,-.07,.082,.4),n(.17,.74,-.78,.22,.075,.106,-.25),n(.32,-.69,.73,.199,.053,.132,-.34),n(.39,1.13,-.047,.26,-.07,.138,.25),n(.56,.055,1.02,.18,.009,.104,.35),n(.64,1.18,.64,.176,-.06,.086,-.17),n(.76,.97,1.18,.154,.061,.16,.14)}function et(e){function r(n,l,u,i,c,a,o,s){for(const f of[-1,1]){let d=function(m,L,N,y,q,F){const S=(L-m)*p,E=(m+L)/2,g=new W(S,y,.016),v=g.getAttribute("position");for(let w=0;w<v.count;w++){const b=v.getX(w)+E*p;v.setXYZ(w,n+f*b,l+N+v.getY(w)-b*.32,a+v.getZ(w)+q-.145*b/p)}g.computeVertexNormals(),e(g,F)};const p=f<0?i:c,x=u-l;d(0,1,x/2,x,0,2);const M=f<0?s:Math.max(3,s-1);for(let m=0;m<=o;m++)d(0,1,x*m/o,.012,.017,m===o?1.25:.67);for(let m=0;m<=M;m++){const L=(m===0||m===M?.015:.009)/p;d(m/M-L,m/M+L,x/2,x+.027,.034,f<0?1.15:.92)}d(-.025,1.03,x,.044,.04,1.15),d(0,1,x-.067,.018,.046,.86),d(-.025,1.025,.013,.048,.033,1.12)}}r(-.62,-.84,.57,.34,.31,.155,10,5),r(.62,-.79,.32,.33,.4,.15,8,4),r(.09,-.82,1.08,.44,.35,.305,14,6),r(-.26,-.92,.064,.35,.27,.478,6,4),r(.46,-.92,-.28,.26,.34,.49,4,3),e(new W(2.22,.035,.08).translate(0,-1.061,.49),1.15),e(new W(1.9,.019,.065).translate(0,-1.121,.49),.87)}function tt(e){function r(i,c,a){a(new De(i,i,c,76,1,!0),3);for(const o of[-1,1])a(new Xe(i,76).rotateX(-o*R/2).translate(0,o*c/2,0),.87),a(J(0,0,0,i-.018,.018).rotateX(R/2).translate(0,o*c/2,0),1.22)}for(let i=0;i<8;i++){const c=-.45+.029*B(i*2.85),a=-.75+i*.178;r(.652,.143,(o,s)=>e(o.translate(c,a,0).rotateX(.34),s))}const n=(i,c)=>e(i.rotateZ(.11).rotateX(-.084).rotateY(-.17).translate(.417,-.215,.746),c),l=.749;r(l,.126,(i,c)=>n(i.rotateX(R/2),c)),n(J(0,0,.068,l-.082,.013),1.19),n(J(0,0,.066,l-.108,.0045),.52);for(let i=0;i<60;i++){const c=i*D/60;n(new W(.014,i%5===0?.04:.023,.018).translate(0,l-.051,.068).rotateZ(c),1.18)}for(const i of[-1,1]){const c=new K;c.absarc(0,0,.142,0,D,!1);const a=new ye;a.absarc(0,0,.07,0,D,!0),c.holes.push(a),n(Q(c,.062,.012).translate(i*.208,-i*.222,.066),1.24)}const u=new K;u.moveTo(-.288,-.426),u.lineTo(-.205,-.426),u.lineTo(.288,.426),u.lineTo(.205,.426),u.closePath(),n(Q(u,.063,.012).translate(0,0,.065),1.22)}function nt(e){const r=(o,s=1)=>e(o.translate(-1.39,0,0).rotateZ(-.605),s),n=new K,l=new ye;function u(o,s,z){for(let f=0;f<=144;f++){const d=D*f/144,p=s+z*G(d*4),x=.53+p*G(d),M=p*B(d);f===0?o.moveTo(x,M):o.lineTo(x,M)}o.closePath()}u(n,.505,.097),u(l,.303,.091),n.holes.push(l),r(Q(n,.118,.018));for(const o of[.331,.476]){const s=Array.from({length:80},(z,f)=>{const d=D*f/80,p=o+.096*G(d*4);return new T(.53+p*G(d),p*B(d),.125)});r(new be(new U(s,!0),128,.014,7,!0),1.26)}for(let o=0;o<32;o++){const s=D*o/32,z=.405+.096*G(s*4),f=o%8===0?.048:o%4===0?.035:.017;r(new Re(f,10,6).translate(.53+z*G(s),z*B(s),.122),1.16)}const i=[[0,1.016],[.108,1.016],[.106,1.09],[.148,1.115],[.145,1.174],[.09,1.22],[.104,1.272],[.082,1.32],[.081,2.235],[.1,2.27],[.108,2.32],[.085,2.36],[.086,2.89],[.072,2.946],[0,2.966]],c=new ke(i.map(([o,s])=>new H(o,s)),32);r(c.rotateZ(-R/2).translate(0,0,.06));for(const[o,s]of[[1.09,.128],[1.18,.135],[1.275,.101],[1.361,.088],[2.233,.092],[2.335,.101],[2.875,.091]])r(J(0,0,0,s,.018).rotateY(R/2).translate(o,0,.06),1.18);const a=new K;a.moveTo(2.438,-.03);for(const[o,s]of[[2.438,-.38],[2.552,-.38],[2.552,-.241],[2.668,-.241],[2.668,-.334],[2.797,-.334],[2.797,-.167],[2.738,-.167],[2.738,-.03]])a.lineTo(o,s);a.closePath(),r(Q(a,.075,.015).translate(0,0,.021))}const ot=`// Satin and polished metal. The long reflected highlights echo the shelf lights.
varying vec3 p;
varying vec3 n;
varying vec3 eye;
varying float alloy;
varying vec2 mapping;
uniform vec2 light;
uniform float edge;
uniform float direction;
uniform float glint;
uniform sampler2D heightField;
uniform sampler2D grain;

float strip(float value, float c, float width) {
  float f=(value-c)/width;
  return exp(-f*f);
}
void main(){
  float seam=p.x-.44*p.y-edge;
  if(seam*direction>0.) discard;
  vec3 N=normalize(n);
  float reeding=1.;
  if(alloy>2.5){
    float t=mapping.x*6.283185*108.;
    float fade=1.-smoothstep(2.,6.,fwidth(t));
    reeding+=.27*fade*cos(t);
    N=normalize(N+vec3(.115*fade*sin(t),0.,0.));
  }
  vec3 R=reflect(normalize(eye),N);
  vec3 sun=normalize(vec3(.65+light.x,.93+light.y,1.2));
  float lit=dot(N,sun)*.5+.5;
  float u=R.x-.5*R.y+.32*p.x-.16*p.y+light.x*.43;
  float v=R.y+.18*p.y-light.y*.32;
  float shelf=.35*strip(u,-.61,.26)+.46*strip(u,.19,.33)+.48*strip(u,.62,.085);
  shelf+=.54*strip(v,.51,.11)+.32*strip(v,-.53,.17)+.23*strip(v,-.09,.043);
  float fresnel=pow(1.-abs(dot(normalize(eye),N)),2.);
  float spec=.61*pow(max(0.,dot(sun,R)),20.)+.48*strip(u,-.5,.044);
  float scratch=texture2D(grain,(p.xy*vec2(49.,671.)+p.z*88.)/256.).r-.5;
  float grit=texture2D(grain,gl_FragCoord.xy/256.).r-.5;
  vec2 uv=p.xy*.25+.5;
  // Nearby higher surfaces darken the hollows between the ridges.
  float cavity=0.;
  for(int i=1;i<=3;i++){
    vec2 sampleZ=textureLod(heightField,uv,float(i)+.5).rg;
    float diff=sampleZ.r-2.*p.z*sampleZ.g;
    cavity+=smoothstep(.0,.055,diff);
  }
  float occlusion=1.-.15*cavity;
  float shine= .12+.39*lit*lit+shelf*(.23+.7*lit)+.25*fresnel;
  shine*=alloy>1.5?1.:alloy;
  shine*=reeding;
  shine+=.04*scratch+.028*grit;
  vec3 brass=mix(vec3(.32,.155,.047),vec3(1.,.783,.50),smoothstep(.23,.97,shine));
  vec3 color=brass*min(1.,shine+.22)+vec3(1.,.9,.68)*spec;
  color+=vec3(.1,.27,.38)*smoothstep(.94,1.36,shine);
  if(alloy>1.5 && alloy<2.5){
    float window=.18+.55*shelf+.47*strip(u+.16*p.x,-.57,.23);
    color=mix(vec3(.041,.051,.048),vec3(.71,.63,.51),window);
  }
  color*=occlusion;
  color+=vec3(.046,.071,.084)*smoothstep(.43,.95,shine);
  if(alloy<1.5)color+=vec3(.086,.062,.038)*(1.-lit);
  color+=vec3(.35,.28,.17)*strip(seam,0.,.149);
  color+=vec3(.49,.4,.29)*strip(p.x-.5*p.y-glint,0.,.115);
  gl_FragColor=vec4(color,1.);
}
`,at=`varying vec3 p;
uniform float graphite;
uniform float edgePosition;
varying vec3 n;
varying vec3 eye;
uniform vec2 light;
uniform vec3 tint;
uniform sampler2D grain;
uniform sampler2D shade;
uniform sampler2D previousShade;
uniform float edge;
uniform float oak;
float rand(vec2 uv){return texture2D(grain,uv/256.).x;}
float noise(vec2 uv) {
  vec2 t=floor(uv), f=fract(uv);
  f=f*f*(3.-2.*f);
  return rand(t+.5+f);
}
float fbm(vec2 q){
  float x=0.;
  mat2 rot=mat2(.854,-.52,.52,.854);
  for(int i=0;i<5;i++){
    x+=abs(.5-noise(q))*exp2(-.82*float(i));
    q=rot*q*2.11+4.23;
  }
  return x;
}
float band(float t,float start,float end,float blur){
  return smoothstep(start-blur,start+blur,t)*(1.-smoothstep(end-blur,end+blur,t));
}
vec3 metal(vec3 r){
  float h=r.x-r.y*.65+light.x*.1;
  float shine=0.12+.28*band(h,-1.4,.12,.13)+.62*band(h,.11,.34,.09)+.22*band(h,.3,.38,.05);
  shine+=.6*band(h,.57,1.2,.05)+.50*band(h,-.41,-.385,.02);
  shine+=.22*band(r.y-.12*r.x,-.5,-.13,.04);
  shine+=.87*band(r.y,.31,.96,.025)+.80*band(r.y,-.85,-.74,.01);
  shine+=.23*band(r.x,.81,1.,.06)+.42*band(r.x,-.9,-.86,.02);
  return vec3(1.,.811,.589)*shine;
}
float contact(sampler2D field,vec2 uv,vec2 drop){
  float distanceShade=textureLod(field,uv+drop,3.1).g;
  float under=textureLod(field,uv,2.65).g;
  float penumbra=textureLod(field,uv+drop*.7,4.53).g;
  return (1.-.78*distanceShade)*(1.-.76*under)*(1.-.53*penumbra);
}
void main(){
  vec3 N=normalize(n);
  vec3 R=reflect(normalize(eye),N);
  vec2 q=p.xy;
  vec2 film=gl_FragCoord.xy;
  float dust=rand(film)-.5;

  vec2 st=q*vec2(.85,1.28);
  st.x+=.33*q.y;
  float a=fbm(st*.88+6.5);
  float b=fbm(st*2.1+1.17);
  float bloom=noise(st*.7+17.82);
  float v=noise(st*1.3+vec2(a*.85,-b*.25));
  float path=abs(v-.53);
  float pathB=abs(noise(st*3.+a*.8)-.58);
  float vein=.27*exp(-path*115.)+.10*exp(-path*21.)+.13*exp(-pathB*185.);
  vein*=(.14+1.42*b*b);
  float stone=.40+.46*a+.32*b+.25*bloom+.19*noise(st*7.);
  float cut=q.x-.68*q.y+light.x*.45;
  float beam=.21+.74*band(cut,-1.08,1.38,.28)+.34*band(cut,-1.03,-.7,.075)+.4*band(cut,1.56,1.95,.095);
  beam*=.42+.58*smoothstep(-1.58,1.39,q.y+light.y*.62);
  float torch=exp(-.57*length((q-vec2(.42+light.x,1.1+light.y))*vec2(.9,1.15)));
  vec3 body=tint*stone+vec3(.61,.58,.47)*vein;
  float grainOak=noise(vec2(q.x*93.+noise(q*3.)*4.,q.y*1.5))*.3+.7*noise(vec2(q.x*19.,q.y*.64));
  body=mix(body,tint*(.44+grainOak*.74+a*.28),oak);
  // Brushed finish on the graphite panel, across the grain of the timber.
  float satin = noise(vec2(q.x*1.4, q.y*440.));
  body=mix(body,tint*(.79+.14*satin+.17*bloom),graphite);
  float spot=dot(normalize(vec3(.42+light.x,.36+light.y,1.)),R);
  vec3 c=body*(.46+beam+.63*torch);
  c+=vec3(.14,.118,.092)*(beam*.43+torch*.46+.25*pow(max(spot,0.),9.));
  c+=vec3(1.,.84,.58)*(.09*beam*torch);
  c*=1.-.38*smoothstep(edgePosition-.12,edgePosition+.02,q.x);
  float marks=noise(st*185.)-.5;
  c+=vec3((.038*marks+.041*dust)*(.35+beam*.77));
  vec2 uv=clamp(q/4.+.5,0.,1.);
  float seam=q.x-.44*q.y-edge;
  vec2 drop=vec2(.018+.008*light.x,.024+.007*light.y);
  float shadow=mix(contact(shade,uv,drop),contact(previousShade,uv,drop),smoothstep(-.06,.06,seam));
  c*=shadow;
  c+=vec3(.12,.095,.065)*exp(-abs(seam)*9.);
  if(q.x>edgePosition){
    float edge=q.x-edgePosition;
    float d=fract((edge-.068)*10.0);
    c=vec3(.052,.043,.035);
    if(edge>.006 && edge<.042)c=metal(R)*(.8+.2*beam);
    if(edge>.068){
      c=vec3(.22,.16,.10)*(.47+.54*beam)*(.29+smoothstep(.4,.96,d)*.9);
      c+=vec3(.46,.33,.18)*band(d,.07,.17,.03)*(.7+beam);
      c*=.6+grainOak*.6;
    }
    c+=.018*dust;
  }
  gl_FragColor=vec4(c,1.);

}
`,ne={ambiental:[.09,.171,.138,0,0,-.3,-.135,.02],empresarial:[.246,.125,.066,1,0,-.16,-.085,-.35],tributario:[.139,.147,.16,0,1,-.35,-.065,.28],civil:[.203,.077,.083,0,0,-.21,-.164,-.15]},ie=`
varying vec3 p;
varying vec3 n;
varying vec3 eye;
void main() {
  p=position;
  n=normalize(normalMatrix*normal);
  vec4 v=modelViewMatrix*vec4(position,1.);
  eye=v.xyz;
  gl_Position=projectionMatrix*v;
}`;function it(){const e=new Uint8Array(65536);let r=73465;for(let l=0;l<e.length;l++)r=1664525*r+1013904223>>>0,e[l]=r>>>24;const n=new je(e,256,256,Oe);return n.wrapS=n.wrapT=We,n.minFilter=n.magFilter=Ue,n.needsUpdate=!0,n}const rt=`
attribute float finish;
varying float alloy;
varying vec2 mapping;
`+ie.replace("p=position;","p=position; alloy=finish; mapping=uv;");function st(e,r){const n=new He(512,512,{minFilter:Je,generateMipmaps:!0}),l=new Ke(-2,2,2,-2,.1,8);l.position.z=4;const u=new oe(r,new ae({vertexShader:ie,side:xe,fragmentShader:"varying vec3 p;void main(){gl_FragColor=vec4(p.z*2.,1.,0.,1.);}"}));return e.setRenderTarget(n),e.render(u,l),e.setRenderTarget(null),u.material.dispose(),n}function ct(e,r){const n=e.getContext("webgl2",{antialias:!0,powerPreference:"low-power"});if(!n||r.aborted)return;const l=new Ie({canvas:e,context:n,antialias:!0}),u=new Ze,i=new _e(35,1,.1,60),c=new Ve,a={light:{value:new H},tint:{value:new ge},edgePosition:{value:1.82},oak:{value:0},graphite:{value:0},grain:{value:it()},shade:{value:null},previousShade:{value:null},edge:{value:4},glint:{value:4}},o=new oe(new Ye(40,28),new ae({uniforms:a,vertexShader:ie,fragmentShader:at}));o.position.z=-.016,c.add(o),u.add(c);const s=new Set([a.grain.value,o.geometry,o.material]),z=new Map;function f(t,h){let P=z.get(t);if(!P){const A=Qe(t),Z=st(l,A),j=new ae({vertexShader:rt,fragmentShader:ot,side:xe,uniforms:{light:a.light,grain:a.grain,glint:a.glint,edge:a.edge,heightField:{value:Z.texture},direction:{value:h}}});P=new oe(A,j),z.set(t,P),c.add(P),[A,j,Z].forEach(ee=>s.add(ee))}return P.visible=!0,P.material.uniforms.direction.value=h,P.material.uniforms.heightField.value}let d="ambiental",p,x=0,M=!1,m=!1,L=ne.ambiental,N=L,y=L,q=0,F=0,S=0;const E=new H,g=new H;let v=null,w=-1/0;const b=matchMedia("(prefers-reduced-motion: reduce)"),X=t=>1-Math.pow(1-Math.min(1,Math.max(0,t)),3);let V=0,re=0,se=704,le=0,Y=!1;function we(t){const h=t&&le>=2?Math.min(1,se/V):1,P=Math.round(V*h),A=Math.round(re*h);(e.width!==P||e.height!==A)&&l.setSize(P,A,!1)}function k(){!m&&!x&&M&&!document.hidden&&(x=requestAnimationFrame(Me))}function Me(t){if(x=0,!M||m||document.hidden||!V)return;F||(F=t);const h=b.matches?1:X((t-F)/840),P=b.matches?1:X((t-q)/720);y=L.map((_,te)=>_+(N[te]-_)*P),E.lerp(g,b.matches?1:1-Math.exp(-Math.min(t-S,75)/104)),Y&&S&&t-S>42&&t-S<200&&le++;const A=b.matches?1:ve.clamp((t-w)/640,0,1),Z=Math.sin(A*Math.PI)**2;Y=P<1||h<1||A<1||E.distanceToSquared(g)>1e-6,S=t;const[j,ee,ze,Se,qe,Le,Pe,Ae]=y,Ee=Ae+E.x*.44+Z*.35;a.glint.value=4*(A<1?A:h)-2;const he=b.matches?1:ve.smoothstep((t-q)/720,0,1);a.edge.value=p?4.1*he-2.05:4,a.tint.value.set(j,ee,ze),a.oak.value=Se,a.graphite.value=qe,a.light.value.set(Ee,E.y*.49),c.rotation.set(Pe+E.y*.04,Le+E.x*.073+Z*.1,.019,"YXZ"),i.position.z=7.3+.55*(1-h);try{he===1&&(p=void 0);for(const[_,te]of z)te.visible=_===d||_===p;a.shade.value=f(d,1),a.previousShade.value=p?f(p,-1):a.shade.value,we(Y),l.render(u,i),m||(e.dataset.ready||(e.dataset.ready="true"),!p&&e.dataset.model!==d&&(e.dataset.model=d))}catch{I()}Y&&k()}function ce(){const t=e.clientWidth,h=e.clientHeight;if(!t||!h)return;const P=Math.min(devicePixelRatio||1,t<=530?2:1.65,1260/Math.max(t,h));se=t<=530?480:704,V=Math.round(t*P),re=Math.round(h*P);const A=Math.min(t*.59,h*.77);a.edgePosition.value=Math.max(1.82,t*1.04/A),i.aspect=t/h,i.fov=2*Math.atan(h*2.61/A/14.6)*180/Math.PI,i.updateProjectionMatrix(),k()}function $(t){if(b.matches||!M||!t.isPrimary||t.pointerType!=="mouse"&&!v)return;const h=e.getBoundingClientRect();g.set(2*(t.clientX-h.left)/h.width-1,2*(t.clientY-h.top)/h.height-1),v&&g.clampScalar(-1,1).multiplyScalar(1.55),k()}function fe(t){t.pointerType==="mouse"||!t.isPrimary||b.matches||!M||(v={x:t.clientX,y:t.clientY},$(t))}function ue(t){!v||!t.isPrimary||(Math.hypot(t.clientX-v.x,t.clientY-v.y)<10&&(w=performance.now()),C())}function C(){v=null,g.set(0,0),k()}const de=new ResizeObserver(ce),me=new IntersectionObserver(([t])=>{M=t.isIntersecting,k()});function I(){m||(m=!0,cancelAnimationFrame(x),me.disconnect(),de.disconnect(),b.removeEventListener("change",C),e.removeEventListener("pointerdown",fe),e.removeEventListener("pointerup",ue),e.removeEventListener("pointercancel",C),e.removeEventListener("pointermove",$),e.removeEventListener("pointerleave",C),e.removeEventListener("webglcontextlost",I),document.removeEventListener("visibilitychange",k),e.removeAttribute("data-ready"),e.removeAttribute("data-model"),s.forEach(t=>t.dispose()),l.dispose())}return l.debug.onShaderError=()=>I(),b.addEventListener("change",C),e.addEventListener("pointerdown",fe),e.addEventListener("pointerup",ue),e.addEventListener("pointercancel",C),e.addEventListener("pointermove",$),e.addEventListener("pointerleave",C),e.addEventListener("webglcontextlost",I),document.addEventListener("visibilitychange",k),ce(),de.observe(e),me.observe(e),{select(t){if(w=-1/0,S&&d!==t){const h=p&&a.edge.value<0?p:d;p=h===t?void 0:h}d=t,L=S?y:ne[t],N=ne[t],q=performance.now(),!(!S||x||!M||document.hidden||m)&&(x=requestAnimationFrame(()=>{x=0,k()}))},dispose:I}}export{ct as mount};
