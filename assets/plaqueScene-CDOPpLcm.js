import{ap as Fe,i as xe,B as ye,an as k,aq as se,ar as V,af as N,as as Re,at as be,au as Be,av as ke,aw as Ge,ax as J,v as Xe,ay as Ie,az as Ne,W as De,S as Ve,H as Ze,G as _e,V as ne,M as re,am as Oe,a as ie,aA as We,aB as Ye,R as je,n as He,J as we,t as Me,aC as Ue,o as Je,O as Ke}from"./BufferGeometryUtils-o0tKGRKK.js";const oe=Math.PI*2,z=xe,{sin:W,cos:Qe,PI:R}=Math;function $e(e){const i=[],n=(x,A=1)=>{const g=x.index?x.toNonIndexed():x;g!==x&&x.dispose(),g.hasAttribute("uv")||g.setAttribute("uv",new ye(new Float32Array(g.getAttribute("position").count*2),2)),g.setAttribute("finish",new ye(new Float32Array(g.getAttribute("position").count).fill(A),1)),i.push(g)},t={ambiental:et,empresarial:nt,tributario:ot,previdenciario:at}[e];t(n);const r=Fe(i);i.forEach(x=>x.dispose()),r.computeBoundingBox();const a=r.boundingBox,s=a.getCenter(new z),l=a.getSize(new z),u=Math.min(2.62/l.x,2.12/l.y);return r.translate(-s.x,-s.y,-a.min.z),r.scale(u,u,Math.min(u,.46/l.z)),r}function G(e,i,n=24,t=8){return new Be(e,n,i,t,!1)}function Y(e,i,n){return new ke(e,{depth:i,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelSegments:3,curveSegments:16})}function D(e,i,n,t,r){return new Ge(t,r,8,64).translate(e,i,n)}function et(e){const i=(t,r,a)=>{const s=new V;s.moveTo(t[0][0],t[0][1]);for(const[l,u]of t.slice(1))s.lineTo(l,u);s.closePath(),e(Y(s,.041,.011).translate(0,0,r),a),e(G(new J(t.slice(0,-2).map(([l,u])=>new z(l,u,r+.066))),.016,48,6),1.13)};e(new k(.23,.23,.05,48).rotateX(Math.PI/2).translate(.52,.74,.066),1.1),e(D(.52,.74,.125,.3,.012),.93),i([[-1.14,.04],[-.78,.37],[-.53,.31],[-.08,.79],[.22,.56],[.51,.24],[.92,.48],[1.27,.23],[1.27,-.14],[-1.14,-.15]],.06,.78),i([[-1.23,.14],[-.55,.06],[-.2,.36],[.13,.16],[.58,.08],[1.04,.21],[1.29,.16],[1.28,-.27],[-1.22,-.27]],.14,.93),i([[-1.31,-.06],[-.91,.009],[-.36,-.11],[.14,-.16],[.77,-.1],[1.27,.08],[1.22,-.31],[-1.3,-.32]],.22,.65);for(let t=0;t<4;t++){const r=-.38-t*.136,a=1.18-.117*t,s=new se(new z(-a,r+.06,.28),new z(-.25,r+.05,.29),new z(.51,r-.13,.29),new z(a,r+.05,.28));e(G(s,.009,42,6),.78)}const n=new V;n.moveTo(.47,-.18),n.bezierCurveTo(-.84,-.36,1.37,-.53,-.59,-.98),n.lineTo(-.18,-.98),n.bezierCurveTo(1.32,-.48,-.48,-.36,.47,-.18),e(Y(n,.024,.008).translate(0,0,.326),1.23),tt((t,r)=>e(t.scale(.49,.49,.49).rotateZ(.72).translate(-.97,.04,.365),r))}function tt(e){const i=new se(new z(-.97,-1.01,.05),new z(.11,-.64,.08),new z(-.19,.37,.16),new z(.648,.873,.1));e(G(i,.021,38,10));function n(t,r,a,s,l,u,x){const A=i.getPoint(t),g=r-A.x,b=a-A.y,y=Math.hypot(g,b),M=new z(-b/y,g/y,0);function T(d,q){const C=Math.pow(Math.max(0,W(R*d)),.84)*(.86+.31*d),w=q*s*C,E=85e-5*Qe(d*R*22-Math.abs(q)*4),h=A.z+u*W(R*d)+.05*d+w*(x+.45*(d-.5))+s*C*(.44*Math.abs(q)-.25*q*q)+E*C;return new z(A.x+g*d,A.y+b*d,h).addScaledVector(M,w+l*W(d*R))}const c=44,P=10;for(const d of[-1,1]){const q=[],C=[];for(let h=0;h<=c;h++)for(let m=0;m<=P;m++){T(h/c,d*m/P).toArray(q,q.length);const v=h*(P+1)+m,p=v+P+1;h<c&&m<P&&C.push(...d>0?[v,p,p+1,v,p+1,v+1]:[v,p+1,p,v,v+1,p+1])}const w=new Xe;w.setAttribute("position",new Ie(q,3)),w.setIndex(C),w.computeVertexNormals(),e(w);const E=Array.from({length:19},(h,m)=>T(m/18,d));e(G(new J(E),.0065,28,6),1.18);for(let h=0;h<7;h++){const m=.13+h*.095,v=Array.from({length:6},(p,Z)=>T(m+.154*Z/5,d*.88*Z/5));e(G(new J(v),.0036,7,4),.72)}}const X=Array.from({length:21},(d,q)=>T(q/20,0));e(G(new J(X),.012,24,7),1.18)}n(.1,-1.07,.25,.194,-.07,.082,.4),n(.17,.74,-.78,.22,.075,.106,-.25),n(.32,-.69,.73,.199,.053,.132,-.34),n(.39,1.13,-.047,.26,-.07,.138,.25),n(.56,.055,1.02,.18,.009,.104,.35),n(.64,1.18,.64,.176,-.06,.086,-.17),n(.76,.97,1.18,.154,.061,.16,.14)}function nt(e){function i(n,t,r,a,s,l,u,x){for(const g of[-1,1]){let b=function(c,P,X,d,q,C){const w=(P-c)*y,E=(c+P)/2,h=new N(w,d,.016),m=h.getAttribute("position");for(let v=0;v<m.count;v++){const p=m.getX(v)+E*y;m.setXYZ(v,n+g*p,t+X+m.getY(v)-p*.32,l+m.getZ(v)+q-.145*p/y)}h.computeVertexNormals(),e(h,C)};const y=g<0?a:s,M=r-t;b(0,1,M/2,M,0,2);const T=g<0?x:Math.max(3,x-1);for(let c=0;c<=u;c++)b(0,1,M*c/u,.012,.017,c===u?1.25:.67);for(let c=0;c<=T;c++){const P=(c===0||c===T?.015:.009)/y;b(c/T-P,c/T+P,M/2,M+.027,.034,g<0?1.15:.92)}b(-.025,1.03,M,.044,.04,1.15),b(0,1,M-.067,.018,.046,.86),b(-.025,1.025,.013,.048,.033,1.12)}}i(-.62,-.84,.57,.34,.31,.155,10,5),i(.62,-.79,.32,.33,.4,.15,8,4),i(.09,-.82,1.08,.44,.35,.305,14,6),i(-.26,-.92,.064,.35,.27,.478,6,4),i(.46,-.92,-.28,.26,.34,.49,4,3);for(const n of[-.105,.085,.26])e(new N(.021,.149,.023).translate(n,1.112,.304),1.16);e(new N(.42,.022,.034).translate(.08,1.175,.304),1.14),e(new N(2.22,.035,.08).translate(0,-1.061,.49),1.15),e(new N(1.9,.019,.065).translate(0,-1.121,.49),.87)}function ot(e){function i(a,s,l){l(new k(a,a,s,76,1,!0),3);for(const u of[-1,1])l(new Ne(a,76).rotateX(-u*R/2).translate(0,u*s/2,0),.87),l(D(0,0,0,a-.018,.018).rotateX(R/2).translate(0,u*s/2,0),1.22)}for(let a=0;a<8;a++){const s=-.45+.029*W(a*2.85),l=-.75+a*.178;i(.652,.143,(u,x)=>e(u.translate(s,l,0).rotateX(.34),x))}const n=(a,s)=>e(a.rotateZ(.11).rotateX(-.084).rotateY(-.17).translate(.417,-.215,.746),s),t=.749;i(t,.126,(a,s)=>n(a.rotateX(R/2),s)),n(D(0,0,.068,t-.082,.013),1.19),n(D(0,0,.066,t-.108,.0045),.52);for(let a=0;a<60;a++){const s=a*oe/60;n(new N(.014,a%5===0?.04:.023,.018).translate(0,t-.051,.068).rotateZ(s),1.18)}for(let a=0;a<9;a++)n(D(0,0,.064,.55+a*.008,.0026),a%2?.78:1.12);for(const a of[-1,1]){const s=new V;s.absarc(0,0,.142,0,oe,!1);const l=new Re;l.absarc(0,0,.07,0,oe,!0),s.holes.push(l),n(Y(s,.062,.012).translate(a*.208,-a*.222,.066),1.24)}const r=new V;r.moveTo(-.288,-.426),r.lineTo(-.205,-.426),r.lineTo(.288,.426),r.lineTo(.205,.426),r.closePath(),n(Y(r,.063,.012).translate(0,0,.065),1.22)}function at(e){for(const t of[-1,1]){const r=new k(.71,.71,.075,64);e(r.translate(0,t*1.02,.12),1.15),e(new k(.65,.65,.06,64).translate(0,t*.95,.12),.82),e(D(0,0,0,.68,.02).rotateX(R/2).translate(0,t*.97,.12),1.24);for(const s of[-.58,.58])e(new k(.025,.025,.96,16).translate(s,t*.47,.25)),e(new k(.052,.052,.18,16).translate(s,t*.83,.25),1.16),e(new be(.052,16,10).translate(s,t*.72,.25),1.25);const a=new se(new z(.46*t,.92,.2),new z(.52*t,.22,.2),new z(-.52*t,-.22,.2),new z(-.46*t,-.92,.2));e(G(a,.032,48,10),1.2)}for(const t of[-.58,.58])for(let r=0;r<11;r++)e(new k(.044,.044,.017,12).translate(t,(r-5)*.111,.25),1.15);const i=new V;i.moveTo(-.326,.5),i.lineTo(.326,.5),i.quadraticCurveTo(.29,.37,0,.08),i.quadraticCurveTo(-.29,.37,-.326,.5);const n=new V;n.moveTo(-.39,-.86),n.quadraticCurveTo(0,-.45,.39,-.86),n.closePath();for(const t of[i,n])e(Y(t,.06,.012).translate(0,0,.16),.94);for(let t=0;t<10;t++)e(new be(.014,8,6).translate(W(t)*.009,.04-t*.068,.2),1.22)}const rt=`// Satin and polished metal. The long reflected highlights echo the shelf lights.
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
  float spec=.46*pow(max(0.,dot(sun,R)),17.)+.34*strip(u,-.5,.067);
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
  shine+=.071*scratch+.019*grit;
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
  color+=vec3(.28,.22,.15)*strip(p.x-.5*p.y-glint,0.,.21);
  gl_FragColor=vec4(color,1.);
}
`,it=`varying vec3 p;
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
`,ae={ambiental:[.09,.171,.138,0,0,-.3,-.135,.02],empresarial:[.246,.125,.066,1,0,-.16,-.085,-.35],tributario:[.139,.147,.16,0,1,-.35,-.065,.28],previdenciario:[.264,.179,.13,0,0,-.21,-.164,-.15]},le=`
varying vec3 p;
varying vec3 n;
varying vec3 eye;
void main() {
  p=position;
  n=normalize(normalMatrix*normal);
  vec4 v=modelViewMatrix*vec4(position,1.);
  eye=v.xyz;
  gl_Position=projectionMatrix*v;
}`;function st(){const e=new Uint8Array(65536);let i=73465;for(let t=0;t<e.length;t++)i=1664525*i+1013904223>>>0,e[t]=i>>>24;const n=new We(e,256,256,Ye);return n.wrapS=n.wrapT=je,n.minFilter=n.magFilter=He,n.needsUpdate=!0,n}const lt=`
attribute float finish;
varying float alloy;
varying vec2 mapping;
`+le.replace("p=position;","p=position; alloy=finish; mapping=uv;");function ct(e,i){const n=new Ue(512,512,{minFilter:Je,generateMipmaps:!0}),t=new Ke(-2,2,2,-2,.1,8);t.position.z=4;const r=new re(i,new ie({vertexShader:le,side:Me,fragmentShader:"varying vec3 p;void main(){gl_FragColor=vec4(p.z*2.,1.,0.,1.);}"}));return e.setRenderTarget(n),e.render(r,t),e.setRenderTarget(null),r.material.dispose(),n}function ut(e,i){const n=e.getContext("webgl2",{antialias:!0,powerPreference:"low-power"});if(!n||i.aborted)return;const t=new De({canvas:e,context:n,antialias:!0}),r=new Ve,a=new Ze(35,1,.1,60),s=new _e,l={light:{value:new ne},tint:{value:new xe},edgePosition:{value:1.82},oak:{value:0},graphite:{value:0},grain:{value:st()},shade:{value:null},previousShade:{value:null},edge:{value:4},glint:{value:4}},u=new re(new Oe(40,28),new ie({uniforms:l,vertexShader:le,fragmentShader:it}));u.position.z=-.016,s.add(u),r.add(s);const x=new Set([l.grain.value,u.geometry,u.material]),A=new Map;function g(o,f){let S=A.get(o);if(!S){const L=$e(o),I=ct(t,L),U=new ie({vertexShader:lt,fragmentShader:rt,side:Me,uniforms:{light:l.light,grain:l.grain,glint:l.glint,edge:l.edge,heightField:{value:I.texture},direction:{value:f}}});S=new re(L,U),A.set(o,S),s.add(S),[L,U,I].forEach(Q=>x.add(Q))}return S.visible=!0,S.material.uniforms.direction.value=f,S.material.uniforms.heightField.value}let b="ambiental",y,M=0,T=!1,c=!1,P=ae.ambiental,X=P,d=P,q=0,C=0,w=0;const E=new ne,h=new ne;let m=null,v=-1/0;const p=matchMedia("(prefers-reduced-motion: reduce)"),Z=o=>1-Math.pow(1-Math.min(1,Math.max(0,o)),3);let j=0,ce=0,fe=704,ue=0,H=!1;function qe(o){const f=o&&ue>=2?Math.min(1,fe/j):1,S=Math.round(j*f),L=Math.round(ce*f);(e.width!==S||e.height!==L)&&t.setSize(S,L,!1)}function F(){!c&&!M&&T&&!document.hidden&&(M=requestAnimationFrame(Se))}function Se(o){var ge;if(M=0,!T||c||document.hidden||!j)return;C||(C=o-((ge=e.parentElement)!=null&&ge.hasAttribute("data-ml-moving")?840:0));const f=p.matches?1:Z((o-C)/840),S=p.matches?1:Z((o-q)/720);d=P.map((O,te)=>O+(X[te]-O)*S),E.lerp(h,p.matches?1:1-Math.exp(-Math.min(o-w,75)/104)),H&&w&&o-w>42&&o-w<200&&ue++;const L=p.matches?1:we.clamp((o-v)/640,0,1),I=Math.sin(L*Math.PI)**2;H=S<1||f<1||L<1||E.distanceToSquared(h)>1e-6,w=o;const[U,Q,ze,Te,Pe,Le,Ae,Ee]=d,Ce=Ee+E.x*.44+I*.35;l.glint.value=4*(L<1?L:y?S:f)-2;const $=p.matches?1:we.smoothstep((o-q)/720,0,1);l.edge.value=y?4.1*$-2.05:4,l.tint.value.set(U,Q,ze),l.oak.value=Te,l.graphite.value=Pe,l.light.value.set(Ce,E.y*.49);const ee=y?Math.sin(Math.PI*$):0;s.rotation.set(Ae+E.y*.056-ee*.075,Le+E.x*.13+I*.1+ee*.32-(1-f)*.22,.019,"YXZ"),a.position.z=7.3+.86*(1-f)+ee*.55-I*.31;try{$===1&&(y=void 0);for(const[O,te]of A)te.visible=O===b||O===y;l.shade.value=g(b,1),l.previousShade.value=y?g(y,-1):l.shade.value,qe(H),t.render(r,a),c||(e.dataset.ready||(e.dataset.ready="true"),!y&&e.dataset.model!==b&&(e.dataset.model=b))}catch{_()}H&&F()}function me(){const o=e.clientWidth,f=e.clientHeight;if(!o||!f)return;const S=Math.min(devicePixelRatio||1,o<=530?2:1.65,1260/Math.max(o,f));fe=o<=530?480:704,j=Math.round(o*S),ce=Math.round(f*S);const L=Math.min(o*.59,f*.77);l.edgePosition.value=Math.max(1.82,o*1.04/L),a.aspect=o/f,a.fov=2*Math.atan(f*2.61/L/14.6)*180/Math.PI,a.updateProjectionMatrix(),F()}function K(o){if(p.matches||!T||!o.isPrimary||o.pointerType!=="mouse"&&!m)return;const f=e.getBoundingClientRect();h.set(2*(o.clientX-f.left)/f.width-1,2*(o.clientY-f.top)/f.height-1),m&&h.clampScalar(-1,1).multiplyScalar(1.55),F()}function he(o){o.pointerType==="mouse"||!o.isPrimary||p.matches||!T||(m={x:o.clientX,y:o.clientY},K(o))}function de(o){!m||!o.isPrimary||(Math.hypot(o.clientX-m.x,o.clientY-m.y)<10&&(v=performance.now()),B())}function B(){m=null,h.set(0,0),F()}const pe=new ResizeObserver(me),ve=new IntersectionObserver(([o])=>{T=o.isIntersecting,F()});function _(){c||(c=!0,cancelAnimationFrame(M),ve.disconnect(),pe.disconnect(),p.removeEventListener("change",B),e.removeEventListener("pointerdown",he),e.removeEventListener("pointerup",de),e.removeEventListener("pointercancel",B),e.removeEventListener("pointermove",K),e.removeEventListener("pointerleave",B),e.removeEventListener("webglcontextlost",_),document.removeEventListener("visibilitychange",F),e.removeAttribute("data-ready"),e.removeAttribute("data-model"),x.forEach(o=>o.dispose()),t.dispose())}return t.debug.onShaderError=()=>_(),p.addEventListener("change",B),e.addEventListener("pointerdown",he),e.addEventListener("pointerup",de),e.addEventListener("pointercancel",B),e.addEventListener("pointermove",K),e.addEventListener("pointerleave",B),e.addEventListener("webglcontextlost",_),document.addEventListener("visibilitychange",F),me(),pe.observe(e),ve.observe(e),{select(o){if(v=-1/0,w&&b!==o){const f=y&&l.edge.value<0?y:b;y=f===o?void 0:f}b=o,P=w?d:ae[o],X=ae[o],q=performance.now(),!(!w||M||!T||document.hidden||c)&&(M=requestAnimationFrame(()=>{M=0,F()}))},dispose:_}}export{ut as mount};
