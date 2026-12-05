/* Five GPU-rendered glass solids. A single captured texture replaces five DOM trees.
   No scroll interpolation, layout reads, filters, or texture uploads in the frame loop. */
const hero=document.querySelector('.hero'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
if(hero&&!reduce.matches){
 const THREE=await import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js').catch(()=>null);
 if(THREE){
  let renderer,scene,camera,texture,material,pieces=[],width=0,height=0,frame=0,ready=false,revision=0;
  const clamp=v=>Math.max(0,Math.min(1,v));
  const planes=[{p:[[0,0],[25,0],[55,58],[0,85]],dx:-.22,dy:.12,rx:.04,ry:.18,rz:.035},{p:[[25,0],[65,0],[76,28],[55,58]],dx:.03,dy:.75,rx:-.20,ry:-.06,rz:-.025},{p:[[65,0],[100,0],[100,48],[55,58],[76,28]],dx:.27,dy:.32,rx:-.05,ry:-.22,rz:-.04},{p:[[0,85],[55,58],[72,100],[0,100]],dx:-.16,dy:-1.1,rx:.22,ry:.10,rz:.055},{p:[[55,58],[100,48],[100,100],[72,100]],dx:.18,dy:-.92,rx:.15,ry:-.16,rz:-.045}];
  const shader={vertexShader:`varying vec2 vUv;varying vec3 vNormal;varying vec3 vView;void main(){vUv=uv;vNormal=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vView=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}`,fragmentShader:`uniform sampler2D surface;uniform float alpha;uniform float time;varying vec2 vUv;varying vec3 vNormal;varying vec3 vView;void main(){vec3 n=normalize(vNormal);float fresnel=pow(1.-abs(dot(n,normalize(vView))),3.);vec2 uv=clamp(vUv+n.xy*.006,0.,1.);vec3 base=texture2D(surface,uv).rgb;float diagonal=smoothstep(.025,0.,abs(vUv.x*.75+vUv.y-.78+time*.035));float sheen=pow(max(dot(n,normalize(vec3(-.6,.8,1.))),0.),30.);vec3 reflection=vec3(.35,.70,.78)*(fresnel*.38+diagonal*.06)+vec3(1.,.15,.24)*sheen*.11;vec3 glass=base*.98+reflection;gl_FragColor=vec4(glass,alpha);
#include <colorspace_fragment>
}`};
  async function capture(){
   const token=++revision;ready=false;hero.classList.remove('glass-captured');if(renderer)renderer.domElement.hidden=true;
   width=innerWidth;height=hero.offsetHeight;const aspect=width/height;
   if(!renderer){try{renderer=new THREE.WebGLRenderer({alpha:true,antialias:false,powerPreference:'high-performance'});}catch{return;}
    renderer.domElement.className='glass-gpu';renderer.domElement.setAttribute('aria-hidden','true');renderer.domElement.setAttribute('data-implementation','webgl-single-texture');document.body.append(renderer.domElement);
    renderer.setClearColor(0,0);scene=new THREE.Scene();camera=new THREE.OrthographicCamera(-aspect,aspect,1,-1,.1,100);camera.position.z=5;
   }
   renderer.setPixelRatio(Math.min(1,1280/innerWidth));renderer.setSize(width,height);renderer.domElement.style.height=height+'px';camera.left=-aspect;camera.right=aspect;camera.updateProjectionMatrix();
   await document.fonts.ready;await hero.querySelector('.portrait')?.decode().catch(()=>{});
   if(!window.html2canvas)await new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js';s.onload=resolve;s.onerror=reject;document.head.append(s);}).catch(()=>{});
   if(!window.html2canvas||token!==revision)return;
   let canvas;try{canvas=await html2canvas(hero,{scale:Math.min(1,1280/width),backgroundColor:'#0b0b10',logging:false,useCORS:true,ignoreElements:el=>el.classList?.contains('glass-gpu'),onclone:doc=>{const h=doc.querySelector('.hero');h.style.opacity='1';h.style.visibility='visible';h.style.transform='none';doc.querySelectorAll('*').forEach(el=>{el.style.animation='none';el.style.transition='none';});}});}catch{return;}
   if(token!==revision)return;
   pieces.forEach(({mesh,edge})=>{scene.remove(mesh,edge);mesh.geometry.dispose();edge.geometry.dispose();edge.material.dispose();});pieces=[];material?.dispose();texture?.dispose();texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;texture.generateMipmaps=false;texture.minFilter=THREE.LinearFilter;texture.magFilter=THREE.LinearFilter;
   material=new THREE.ShaderMaterial({...shader,uniforms:{surface:{value:texture},alpha:{value:1},time:{value:0}},transparent:true,side:THREE.DoubleSide,depthWrite:true});
   planes.forEach((plane,i)=>{const pts=plane.p.map(([x,y])=>new THREE.Vector2((x/50-1)*aspect,1-y/50));const shape=new THREE.Shape(pts),geo=new THREE.ExtrudeGeometry(shape,{depth:.018,steps:1,bevelEnabled:true,bevelThickness:.003,bevelSize:.003,bevelSegments:1});const positions=geo.attributes.position,uv=geo.attributes.uv;for(let j=0;j<positions.count;j++)uv.setXY(j,(positions.getX(j)/aspect+1)/2,(positions.getY(j)+1)/2);uv.needsUpdate=true;const center=new THREE.Vector2(pts.reduce((s,p)=>s+p.x,0)/pts.length,pts.reduce((s,p)=>s+p.y,0)/pts.length);geo.translate(-center.x,-center.y,0);const mesh=new THREE.Mesh(geo,material),edge=new THREE.LineSegments(new THREE.EdgesGeometry(geo,20),new THREE.LineBasicMaterial({color:0xc5e7ed,transparent:true,opacity:.45}));mesh.position.set(center.x,center.y,i*.002);edge.position.copy(mesh.position);scene.add(mesh,edge);pieces.push({...plane,mesh,edge,center,index:i});});
   renderer.compile(scene,camera);renderer.render(scene,camera);ready=true;render();
  }
  function render(){frame=0;if(!ready)return;const y=scrollY,p=clamp(y/Math.min(height*.88,850));if(p<=0||p>=1){renderer.domElement.hidden=true;hero.style.opacity=p>=1?'0':'1';return;}renderer.domElement.hidden=false;hero.style.opacity=String(1-clamp(p/.045));const release=Math.pow(clamp((p-.08)/.92),1.65),aspect=width/height,vertical=y/height*1.12;material.uniforms.alpha.value=1-clamp((p-.80)/.20);material.uniforms.time.value=p;
   pieces.forEach(s=>{const opening=Math.min(p/.12,1)*.014;s.mesh.position.set(s.center.x+s.dx*(opening+release)*aspect,s.center.y+s.dy*(opening+release)-vertical,.01+s.index*.002+release*.12);s.mesh.rotation.set(s.rx*release,s.ry*release,s.rz*release);s.edge.position.copy(s.mesh.position);s.edge.rotation.copy(s.mesh.rotation);s.edge.material.opacity=(.28+p*.3)*(1-clamp((p-.82)/.18));});const start=performance.now();renderer.render(scene,camera);renderer.domElement.dataset.progress=p.toFixed(3);renderer.domElement.dataset.renderMs=(performance.now()-start).toFixed(2);
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(render);}
  addEventListener('scroll',schedule,{passive:true});let timer;addEventListener('resize',()=>{if(innerWidth===width)return;clearTimeout(timer);timer=setTimeout(capture,200);});document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule();});reduce.addEventListener('change',()=>{if(reduce.matches){ready=false;hero.style.opacity='1';if(renderer)renderer.domElement.hidden=true;}});
  const boot=()=>capture().catch(()=>{hero.style.opacity='1';if(renderer)renderer.domElement.hidden=true;});if('requestIdleCallback'in window)requestIdleCallback(boot,{timeout:1600});else setTimeout(boot,200);
 }
}
