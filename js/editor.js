const original=[[[8.94,55.5],[8.52,60.22],[19.88,60.22],[20.24,58.85],[14.86,43.6],[22.45,39.29],[28.19,57.71],[30.52,60.22],[34.23,60.22],[35.79,58.13],[37.16,50.71],[43.5,50.71],[43.26,58.37],[45.35,60.22],[47.09,60.22],[49.18,58.43],[50.56,51.01],[56.84,51.01],[56.6,58.91],[57.91,60.22],[61.8,60.22],[60.13,48.86],[67.0,44.67],[69.69,60.22],[63.71,69.01],[56.24,69.01],[53.13,65.66],[49.72,69.01],[42.96,69.01],[39.79,65.78],[36.68,69.01],[28.61,69.01],[25.44,67.4],[23.41,65.13],[19.94,69.01],[5.89,69.01],[2.0,63.99],[3.44,54.6]],[[46.31,39.35],[46.31,32.83],[61.02,32.83],[61.02,39.35]],[[50.5,31.34],[50.5,25.0],[56.84,25.0],[56.84,31.34]],[[61.74,79.36],[62.34,75.05],[68.86,72.78],[73.88,65.31],[72.21,51.79],[79.02,47.43],[81.29,56.81],[84.22,60.22],[87.87,60.22],[90.03,59.03],[93.91,49.52],[98.94,45.57],[106.77,45.57],[113.89,54.48],[114.07,61.06],[108.92,69.01],[105.04,69.01],[98.7,67.94],[93.61,65.6],[90.15,69.01],[83.87,69.01],[81.41,67.52],[81.0,70.27],[72.27,82.71],[63.71,82.71]],[[103.18,60.22],[105.75,60.22],[107.13,57.53],[104.08,53.17],[100.61,53.17],[96.96,58.49]]];
const svg=document.getElementById('art'),shape=svg.querySelector('.shape');
let rings=structuredClone(original);
const handles=[];
const make=(tag,attrs)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const k in attrs)e.setAttribute(k,attrs[k]);return svg.appendChild(e)};
function draw(){
  shape.setAttribute('d',rings.map(r=>'M'+r.join('L')+'Z').join(''));
  for(const h of handles){const [x,y]=rings[h.i][h.j];
    h.hit.setAttribute('cx',x);h.hit.setAttribute('cy',y);
    h.pt.setAttribute('x',x-.7);h.pt.setAttribute('y',y-.7);}
}
rings.forEach((r,i)=>r.forEach((_,j)=>{
  const hit=make('circle',{class:'hit',r:1.6}),pt=make('rect',{class:'pt',width:1.4,height:1.4,'pointer-events':'none'});
  handles.push({i,j,hit,pt});
  hit.addEventListener('pointerdown',e=>hit.setPointerCapture(e.pointerId));
  hit.addEventListener('pointermove',e=>{
    if(!hit.hasPointerCapture(e.pointerId))return;
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    rings[i][j]=[p.x,p.y];draw();
  });
}));
document.getElementById('reset').onclick=()=>{rings=structuredClone(original);draw()};
draw();

const size=document.getElementById('size'),tester=document.getElementById('text');
size.addEventListener('input',()=>tester.style.setProperty('--size',size.value+'px'));

// ابزارهای ویرایشگر
const leading=document.getElementById('leading'),sample=document.getElementById('sample'),copy=document.getElementById('copy');
leading.addEventListener('input',()=>tester.style.lineHeight=leading.value);
const press=(b,on)=>b.setAttribute('aria-pressed',on);
const put=(s,a=tester.selectionStart,b=tester.selectionEnd)=>{tester.setRangeText(s,a,b,'end');tester.focus()};
document.querySelectorAll('[data-ins]').forEach(b=>b.onclick=()=>put(b.dataset.ins));
document.querySelector('[data-wrap]').onclick=()=>put('«'+tester.value.slice(tester.selectionStart,tester.selectionEnd)+'»');
document.querySelectorAll('[data-digits]').forEach(b=>b.onclick=()=>{
  tester.value=tester.value.replace(/[0-9۰-۹٠-٩]/g,c=>{
    const n=c<='9'?+c:c.charCodeAt(0)&15;
    return b.dataset.digits==='fa'?'۰۱۲۳۴۵۶۷۸۹'[n]:String(n);
  });
});
const aligns=document.querySelectorAll('[data-align]');
aligns.forEach(b=>b.onclick=()=>{tester.style.textAlign=b.dataset.align;aligns.forEach(x=>press(x,x===b))});
document.getElementById('invert').onclick=e=>press(e.currentTarget,tester.classList.toggle('dark'));
const samples=['هر نقطه آغاز یک حرف است','آینده اینجاست!','بنی‌آدم اعضای یکدیگرند','۰۱۲۳۴۵۶۷۸۹ ؟ ! ، ؛ «»','ا ب پ ت ث ج چ ح خ د ذ ر ز ژ س ش ص ض ط ظ ع غ ف ق ک گ ل م ن و ه ی'];
let next=0;
sample.onclick=()=>{next=(next+1)%samples.length;tester.value=samples[next]};
copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(tester.value);copy.textContent='کپی شد'}
  catch{tester.select();copy.textContent='متن را دستی کپی کنید'}
  setTimeout(()=>copy.textContent='کپی متن',1500);
};
document.getElementById('clear').onclick=()=>{tester.value='';tester.focus()};
