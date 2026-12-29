import{W as f,S as v,O as g,a as h,M as w}from"./BufferGeometryUtils-x4hPqg9g.js";import{l as x,G as y}from"./ML-qtVcKnUf.js";async function b(t,a){const n=await fetch(x,{signal:a});if(!n.ok||a.aborted)return;const{scene:o}=await new y().parseAsync(await n.arrayBuffer(),"");if(a.aborted)return;const i=t.getContext("webgl2",{antialias:!0,alpha:!0,powerPreference:"low-power"});if(!i)return;const r=new f({canvas:t,context:i,antialias:!0,alpha:!0}),s=new v,c=new g(-1.345,1.345,1.065,-1.065,.1,10);c.position.z=4;const l={value:0},p=new h({uniforms:{light:l},vertexShader:`varying vec3 p;
  varying vec3 n;
  void main(){
    p=position;
    n=normalMatrix*normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fragmentShader:`varying vec3 p;
  varying vec3 n;
  uniform float light;
  void main(){
    vec3 N=normalize(n);
    float u=p.x-.6*p.y+N.x-1.4*light;
    float band=exp(-abs(u+.3)*2.)+.5*exp(-abs(u-.99)*12.);
    float value=.47+.18*N.z+.19*cos(u*4.5)+.40*band+.23*N.y;
    vec3 color=mix(vec3(.48,.29,.12),vec3(1.,.845,.607),smoothstep(.05,.845,value));
    color+=vec3(.21,.24,.29)*smoothstep(.83,1.15,value);
    gl_FragColor=vec4(color,1.);
  }`}),d=new Set;o.traverse(e=>{e instanceof w&&(d.add(e.geometry),e.material.dispose(),e.material=p)}),s.add(o);function m(e){o.rotation.set(.055+e*.05,-.085+e*.38,.005),l.value=e,r.render(s,c)}function u(){d.forEach(e=>e.dispose()),p.dispose(),r.dispose(),r.forceContextLoss()}return{paint:m,dispose:u}}export{b as createSignature};
