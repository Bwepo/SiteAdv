import{W as g,S as h,X as w,ax as x,M as y}from"./three.module-5cPLzJwi.js";import{m as S,G as M}from"./ML-6tu7-kXR.js";import"./BufferGeometryUtils-MNNoIrOA.js";async function N(t,a){const n=await fetch(S,{signal:a});if(!n.ok||a.aborted)return;const{scene:r}=await new M().parseAsync(await n.arrayBuffer(),"");if(a.aborted)return;const i=t.getContext("webgl2",{antialias:!0,alpha:!0,powerPreference:"low-power"});if(!i)return;const o=new g({canvas:t,context:i,antialias:!0,alpha:!0}),s=new h,c=new w(-1.345,1.345,1.065,-1.065,.1,10);c.position.z=4;const l={value:0},p=new x({uniforms:{light:l},vertexShader:`varying vec3 p;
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
  }`}),m=new Set;r.traverse(e=>{e instanceof y&&(m.add(e.geometry),e.material.dispose(),e.material=p)}),s.add(r);function d(e,f=e*.38,v=e*.05){r.rotation.set(.055+v,-.085+f,.005),l.value=e,o.render(s,c)}function u(){m.forEach(e=>e.dispose()),p.dispose(),o.dispose(),o.forceContextLoss()}return{paint:d,dispose:u}}export{N as createSignature};
