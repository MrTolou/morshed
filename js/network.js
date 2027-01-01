(()=>{
const canvas=document.getElementById('net'),ctx=canvas.getContext('2d'),box=canvas.parentElement;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let w,h,nodes=[],mouse=null,visible=false,frame=0;
function resize(){
  const d=devicePixelRatio||1;w=box.clientWidth;h=box.clientHeight;
  canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);
  const n=Math.min(110,Math.round(w*h/8000));
  nodes=Array.from({length:n},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}));
  draw();
}
function line(a,b,reach){
  const d=Math.hypot(a.x-b.x,a.y-b.y);if(d>reach)return;
  ctx.globalAlpha=(1-d/reach)*.55;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
}
function draw(){
  ctx.clearRect(0,0,w,h);ctx.strokeStyle=ctx.fillStyle='#E3E0D8';
  nodes.forEach((a,i)=>{
    for(let j=i+1;j<nodes.length;j++)line(a,nodes[j],130);
    if(mouse)line(a,mouse,190);
    ctx.globalAlpha=.7;ctx.fillRect(a.x-2.5,a.y-2.5,5,5);
  });
}
function tick(){
  for(const p of nodes){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;}
  draw();frame=visible?requestAnimationFrame(tick):0;
}
box.addEventListener('pointermove',e=>{const r=box.getBoundingClientRect();mouse={x:e.clientX-r.left,y:e.clientY-r.top};if(still)draw()});
box.addEventListener('pointerleave',()=>{mouse=null;if(still)draw()});
addEventListener('resize',resize);
new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible&&!still&&!frame)tick()}).observe(box);
resize();
})();
