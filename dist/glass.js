/* Scroll-scrubbed hero fragmentation. Each piece clips the real hero content. */
(function(){
  'use strict';
  const hero=document.querySelector('.hero');
  if(!hero)return;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let layer,shards=[],frame=0,height=0,span=1,heroTop=0;
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  function build(){
    layer?.remove();hero.classList.remove('glass-source-hidden');shards=[];
    if(motion.matches)return;
    height=hero.offsetHeight;span=Math.min(innerHeight*.85,720);heroTop=hero.getBoundingClientRect().top+scrollY;
    layer=document.createElement('div');layer.className='glass-layer';layer.setAttribute('aria-hidden','true');layer.inert=true;layer.style.height=height+'px';
    // Uneven mesh: adjoining triangles share exact vertices, leaving no missing regions.
    const grid=[[[0,0],[28,0],[63,0],[100,0]],[[0,35],[36,28],[69,38],[100,31]],[[0,70],[25,65],[61,72],[100,68]],[[0,100],[34,100],[72,100],[100,100]]];
    const triangles=[];
    for(let y=0;y<3;y++)for(let x=0;x<3;x++){
      const a=grid[y][x],b=grid[y][x+1],c=grid[y+1][x+1],d=grid[y+1][x];
      if((x+y)%2)triangles.push([a,b,d],[b,c,d]);else triangles.push([a,b,c],[a,c,d]);
    }
    triangles.forEach((points,i)=>{
      const cx=points.reduce((s,p)=>s+p[0],0)/3,cy=points.reduce((s,p)=>s+p[1],0)/3;
      const shard=document.createElement('div');shard.className='glass-shard';
      shard.style.clipPath='polygon('+points.map(p=>p.join('% ')+'%').join(',')+')';
      shard.style.transformOrigin=cx+'% '+cy+'%';
      const face=hero.cloneNode(true);face.classList.add('glass-face');face.classList.remove('glass-source-hidden');
      face.removeAttribute('id');face.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
      face.querySelectorAll('a,button').forEach(el=>el.setAttribute('tabindex','-1'));
      face.style.height=height+'px';face.style.minHeight=height+'px';face.style.maxHeight=height+'px';
      const edge=document.createElementNS('http://www.w3.org/2000/svg','svg');edge.setAttribute('viewBox','0 0 100 100');edge.setAttribute('preserveAspectRatio','none');edge.classList.add('shard-edge');
      const polygon=document.createElementNS('http://www.w3.org/2000/svg','polygon');polygon.setAttribute('points',points.map(p=>p.join(',')).join(' '));edge.append(polygon);
      shard.append(face,edge);layer.append(shard);
      const dx=(cx-48)/50,dy=(cy-42)/50;
      shards.push({element:shard,edge,x:dx*(innerWidth*.85+90),y:dy*(innerHeight*.6+120)+100,rx:(i%2?1:-1)*(24+i%4*12),ry:(i%3-1)*45,rz:(i%2?1:-1)*(12+i%5*9),delay:i%4*.025});
    });
    document.body.append(layer);update();
  }
  function update(){
    frame=0;if(!layer||motion.matches)return;
    const distance=scrollY-heroTop,p=clamp(distance/span),active=distance>1&&p<1;
    hero.classList.toggle('glass-source-hidden',distance>1&&distance<span+height);
    layer.hidden=!active;layer.dataset.progress=p.toFixed(3);
    if(!active)return;
    const separation=Math.pow(p,1.35),fade=1-clamp((p-.53)/.47);
    shards.forEach(s=>{
      const q=clamp((p-s.delay)/(1-s.delay)),burst=Math.pow(q,1.35);
      s.element.style.transform=`translate3d(${s.x*burst}px,${s.y*burst-distance*.34}px,${burst*230}px) rotateX(${s.rx*burst}deg) rotateY(${s.ry*burst}deg) rotateZ(${s.rz*burst}deg)`;
      s.element.style.opacity=String(fade);s.edge.style.opacity=String(clamp(p*11)*(1-separation*.6));
    });
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(update);}
  addEventListener('scroll',schedule,{passive:true});
  let resizeTimer;addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(build,150);});
  motion.addEventListener('change',build);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build,{once:true});else build();
})();
