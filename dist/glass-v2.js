/* Broad glass planes and a damped scroll-driven release, based on the reference. */
(function(){
 'use strict';
 const hero=document.querySelector('.hero');if(!hero)return;
 const motion=matchMedia('(prefers-reduced-motion: reduce)'),clamp=v=>Math.max(0,Math.min(1,v)),smooth=v=>v*v*(3-2*v);
 let layer,shards=[],frame=0,height=0,span=1,heroTop=0,current=0,target=0;
 const planes=[
  {points:[[0,0],[25,0],[55,58],[0,85]],x:-.14,y:-.05,rx:-5,ry:7,rz:-5,delay:0},
  {points:[[25,0],[65,0],[76,28],[55,58]],x:.025,y:-.33,rx:7,ry:-3,rz:3,delay:.035},
  {points:[[65,0],[100,0],[100,48],[55,58],[76,28]],x:.16,y:-.13,rx:-4,ry:-8,rz:6,delay:.07},
  {points:[[0,85],[55,58],[72,100],[0,100]],x:-.10,y:.54,rx:8,ry:4,rz:-6,delay:.025},
  {points:[[55,58],[100,48],[100,100],[72,100]],x:.12,y:.43,rx:6,ry:-6,rz:5,delay:.065}
 ];
 function build(){
  if(frame)cancelAnimationFrame(frame);frame=0;layer?.remove();hero.classList.remove('glass-source-hidden');shards=[];if(motion.matches)return;
  height=hero.offsetHeight;span=Math.min(innerHeight*.98,850);heroTop=hero.getBoundingClientRect().top+scrollY;
  layer=document.createElement('div');layer.className='glass-layer';layer.setAttribute('aria-hidden','true');layer.inert=true;layer.style.height=height+'px';
  planes.forEach(plane=>{
   const shard=document.createElement('div');shard.className='glass-shard';shard.style.clipPath='polygon('+plane.points.map(p=>p.join('% ')+'%').join(',')+')';shard.style.transformOrigin='55% 58%';
   const face=hero.cloneNode(true);face.classList.add('glass-face');face.removeAttribute('id');face.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));face.querySelectorAll('a,button').forEach(el=>el.setAttribute('tabindex','-1'));face.style.height=height+'px';face.style.minHeight=height+'px';face.style.maxHeight=height+'px';
   const tint=document.createElement('div');tint.className='glass-tint';
   const edge=document.createElementNS('http://www.w3.org/2000/svg','svg');edge.setAttribute('viewBox','0 0 100 100');edge.setAttribute('preserveAspectRatio','none');edge.classList.add('shard-edge');const polygon=document.createElementNS('http://www.w3.org/2000/svg','polygon');polygon.setAttribute('points',plane.points.map(p=>p.join(',')).join(' '));edge.append(polygon);
   shard.append(face,tint,edge);layer.append(shard);shards.push({...plane,element:shard,edge,tint});
  });
  document.body.append(layer);target=clamp((scrollY-heroTop)/span);current=target;render();
 }
 function render(){
  if(!layer)return;const p=current,distance=Math.max(0,scrollY-heroTop),active=p>.001&&p<.998;
  hero.classList.toggle('glass-source-hidden',distance>1&&distance<span+height);layer.hidden=!active;layer.dataset.progress=p.toFixed(3);if(!active)return;
  const opening=smooth(clamp(p/.19)),release=smooth(clamp((p-.19)/.81));
  const mobile=innerWidth<480,motionScale=mobile?.28:1;
  shards.forEach(s=>{const q=smooth(clamp((p-.19-s.delay)/(.81-s.delay))),x=s.x*(opening*70+q*innerWidth*.72)*motionScale,y=s.y*(opening*24+q*height*1.1)-distance*.48;
   s.element.style.transform=`translate3d(${x}px,${y}px,${q*55*motionScale}px) rotateX(${s.rx*q*motionScale}deg) rotateY(${s.ry*q*motionScale}deg) rotateZ(${s.rz*q*motionScale}deg)`;s.element.style.opacity=String(1-smooth(clamp((p-.69)/.31)));s.edge.style.opacity=String(.35+opening*.45-release*.3);s.tint.style.opacity=String(.65*(1-release));});
 }
 function tick(){frame=0;current+=(target-current)*.115;if(Math.abs(target-current)<.0005)current=target;render();if(current!==target)frame=requestAnimationFrame(tick);}
 function schedule(){if(motion.matches)return;target=clamp((scrollY-heroTop)/span);if(target===0){if(frame)cancelAnimationFrame(frame);frame=0;current=0;render();return;}if(!frame)frame=requestAnimationFrame(tick);}
 addEventListener('scroll',schedule,{passive:true});let resizeTimer;addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(build,150);});motion.addEventListener('change',build);
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build,{once:true});else build();
})();
