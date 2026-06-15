
/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
   CANVAS BACKGROUND
\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */
(()=>{
  const c=document.getElementById('cvs'),x=c.getContext('2d');
  let W,H;
  const resize=()=>{W=c.width=innerWidth;H=c.height=innerHeight};
  resize();addEventListener('resize',resize);
  const N=50,pts=[];
  for(let i=0;i<N;i++) pts.push({
    x:Math.random(),y:Math.random(),
    vx:(Math.random()-.5)*.0005,vy:(Math.random()-.5)*.0005,
    r:Math.random()*1.6+.5,o:Math.random()*.4+.1
  });
  const draw=()=>{
    x.clearRect(0,0,W,H);
    pts.forEach(p=>{
      p.x+=p.vx;p.y+=p.vy;
      if(p.x<0||p.x>1)p.vx*=-1;
      if(p.y<0||p.y>1)p.vy*=-1;
    });
    for(let i=0;i<N;i++){
      for(let j=i+1;j<N;j++){
        const a=pts[i],b=pts[j];
        const dx=(a.x-b.x)*W,dy=(a.y-b.y)*H;
        const d=Math.sqrt(dx*dx+dy*dy);
        if(d<150){
          x.beginPath();
          x.moveTo(a.x*W,a.y*H);
          x.lineTo(b.x*W,b.y*H);
          x.strokeStyle=`rgba(96,165,250,${(1-d/150)*.08})`;
          x.lineWidth=.5;x.stroke();
        }
      }
    }
    pts.forEach(p=>{
      const g=x.createRadialGradient(p.x*W,p.y*H,0,p.x*W,p.y*H,p.r*2);
      g.addColorStop(0,`rgba(96,165,250,${p.o})`);
      g.addColorStop(1,'transparent');
      x.beginPath();x.arc(p.x*W,p.y*H,p.r,0,Math.PI*2);
      x.fillStyle=g;x.fill();
    });
    requestAnimationFrame(draw);
  };
  draw();
})();

/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
   ABOUT CANVAS \u2014 animated grid + glow
\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */
(()=>{
  const el=document.getElementById('avcvs');
  if(!el)return;
  const ctx=el.getContext('2d');
  let W,H,t=0;
  const setup=()=>{
    const r=el.parentElement.getBoundingClientRect();
    el.width=r.width*2;el.height=r.height*2;
    ctx.scale(2,2);W=r.width;H=r.height;
  };
  setup();new ResizeObserver(setup).observe(el.parentElement);

  // floating data points
  const pts=Array.from({length:18},(_,i)=>({
    x:20+Math.random()*(W||400-40),y:20+Math.random()*((H||400)-40),
    vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4,
    label:['+63%','+41%','38\u219294','+22%','\u00a342K','+18K','CRO','AOV','Speed','UX','CVR','ROAS'][i%12]
  }));

  const draw=()=>{
    ctx.clearRect(0,0,W,H);
    t++;

    // grid
    ctx.strokeStyle='rgba(37,99,235,.05)';ctx.lineWidth=.5;
    const step=32;
    for(let x=0;x<W;x+=step){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke()}
    for(let y=0;y<H;y+=step){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}

    // center glow
    const cx=W/2,cy=H/2;
    const g=ctx.createRadialGradient(cx,cy,0,cx,cy,Math.min(W,H)*.42);
    g.addColorStop(0,'rgba(37,99,235,.18)');
    g.addColorStop(.5,'rgba(37,99,235,.06)');
    g.addColorStop(1,'transparent');
    ctx.fillStyle=g;ctx.fillRect(0,0,W,H);

    // scan line
    const sy=((t*.8)%(H*2));
    const sy2=sy>H?H*2-sy:sy;
    const sg=ctx.createLinearGradient(0,sy2-4,0,sy2+4);
    sg.addColorStop(0,'transparent');sg.addColorStop(.5,'rgba(96,165,250,.1)');sg.addColorStop(1,'transparent');
    ctx.fillStyle=sg;ctx.fillRect(0,sy2-4,W,8);

    // corner marks
    ctx.strokeStyle='rgba(96,165,250,.2)';ctx.lineWidth=1;
    [[0,0,1,1],[W,0,-1,1],[0,H,1,-1],[W,H,-1,-1]].forEach(([x,y,dx,dy])=>{
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+dx*18,y);ctx.stroke();
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+dy*18);ctx.stroke();
    });

    // floating labels
    pts.forEach(p=>{
      p.x+=p.vx;p.y+=p.vy;
      if(p.x<10||p.x>W-40)p.vx*=-1;
      if(p.y<10||p.y>H-10)p.vy*=-1;
      ctx.font='600 10px Manrope,sans-serif';
      ctx.fillStyle='rgba(147,197,253,.35)';
      ctx.fillText(p.label,p.x,p.y);
    });

    // centre pulse
    const pr=3+Math.sin(t*.07)*1.5;
    const pg=ctx.createRadialGradient(cx,cy,0,cx,cy,pr*3);
    pg.addColorStop(0,'rgba(96,165,250,.9)');pg.addColorStop(1,'transparent');
    ctx.beginPath();ctx.arc(cx,cy,pr,0,Math.PI*2);ctx.fillStyle=pg;ctx.fill();

    requestAnimationFrame(draw);
  };
  draw();
})();

/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
   CURSOR
\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */
const dot=document.getElementById('dot'),ring=document.getElementById('ring');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY});
(function animCursor(){
  dot.style.left=mx+'px';dot.style.top=my+'px';
  rx+=(mx-rx)*.11;ry+=(my-ry)*.11;
  ring.style.left=rx+'px';ring.style.top=ry+'px';
  requestAnimationFrame(animCursor);
})();
document.querySelectorAll('a,button,.arr,.scard,.pcard').forEach(el=>{
  el.addEventListener('mouseenter',()=>{dot.style.width='16px';dot.style.height='16px';ring.style.width='48px';ring.style.height='48px';ring.style.borderColor='var(--blue2)'});
  el.addEventListener('mouseleave',()=>{dot.style.width='8px';dot.style.height='8px';ring.style.width='28px';ring.style.height='28px';ring.style.borderColor='rgba(96,165,250,.5)'});
});

/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
   NAV
\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */
addEventListener('scroll',()=>document.getElementById('nav').classList.toggle('s',scrollY>60));

/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
   MOBILE DRAWER
\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */
const drawer=document.getElementById('drawer');
document.getElementById('hbg').onclick=()=>drawer.classList.add('open');
document.getElementById('dclose').onclick=()=>drawer.classList.remove('open');
document.querySelectorAll('.da').forEach(a=>a.addEventListener('click',()=>drawer.classList.remove('open')));

/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
   REVEAL
\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */
const rvObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')});
},{threshold:.1,rootMargin:'0px 0px -50px 0px'});
document.querySelectorAll('.rv').forEach(el=>rvObs.observe(el));

/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
   COUNTERS
\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */
const cntObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting&&!e.target.dataset.done){
      e.target.dataset.done='1';
      const el=e.target,tgt=+el.dataset.count,p=el.dataset.p||'',s=el.dataset.s||'';
      let v=0;const step=tgt/60;
      const t=setInterval(()=>{v=Math.min(v+step,tgt);el.textContent=p+Math.round(v)+s;if(v>=tgt)clearInterval(t)},16);
    }
  });
},{threshold:.5});
document.querySelectorAll('[data-count]').forEach(el=>cntObs.observe(el));

/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
   SERVICES STACK
\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */
const SVCS=[
  {icon:'<svg viewBox="0 0 24 24"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',title:'CRO \u2014 Conversion Rate Optimisation',desc:'Forensic identification of every friction point in your funnel. Landing page to checkout \u2014 fixed with data-backed precision.',tag:'Revenue Impact'},
  {icon:'<svg viewBox="0 0 24 24"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>',title:'AOV Optimisation',desc:'Bundles, upsells, cross-sells and post-purchase flows that increase the value of every single order. More revenue, same traffic.',tag:'Order Value'},
  {icon:'<svg viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',title:'Shopify Speed & Performance',desc:'1s load time improvement = up to 7% more conversions. Full Core Web Vitals audit, lazy loading, code splitting, CDN config.',tag:'Performance'},
  {icon:'<svg viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',title:'Custom Theme Development',desc:'Shopify 2.0 theme builds from scratch or precision customisations. Conversion-first, on-brand, performance-optimised.',tag:'Development'},
  {icon:'<svg viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',title:'App Integration & Fixes',desc:'Conflicting apps bleeding revenue and speed? I audit, clean, and configure your Shopify app stack for peak efficiency.',tag:'Integration'},
  {icon:'<svg viewBox="0 0 24 24"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>',title:'Checkout Optimisation',desc:'The most critical page in your store. Custom flows, trust signals, express payments \u2014 recovering thousands in lost revenue.',tag:'Checkout'},
];
let si=0;
const sEl=document.getElementById('stack'),sDots=document.getElementById('sDots');
document.getElementById('sT').textContent=SVCS.length;

function buildSvcs(){
  sEl.innerHTML='';sDots.innerHTML='';
  SVCS.forEach((s,i)=>{
    const c=document.createElement('div');c.className='scard';
    c.innerHTML=`<div class="scard-num">0${i+1}</div><div class="scard-icon">${s.icon}</div><h3>${s.title}</h3><p>${s.desc}</p><span class="scard-tag">${s.tag}</span>`;
    c.onclick=()=>stepS(1);sEl.appendChild(c);
    const d=document.createElement('button');d.className='d';d.onclick=()=>goS(i);sDots.appendChild(d);
  });
  renderSvcs();
}
function renderSvcs(){
  const cards=[...sEl.querySelectorAll('.scard')];
  const dots=[...sDots.querySelectorAll('.d')];
  cards.forEach((c,i)=>{
    const r=(i-si+SVCS.length)%SVCS.length;
    c.classList.toggle('top',r===0);
    const tx=r*9,sc=1-r*.045,op=r===0?1:r===1?.7:r===2?.42:0,z=SVCS.length-r;
    c.style.cssText=`z-index:${z};transform:translateX(${tx}px) scale(${sc});opacity:${op};pointer-events:${r===0?'auto':'none'}`;
  });
  dots.forEach((d,i)=>d.classList.toggle('on',i===si));
  document.getElementById('sC').textContent=si+1;
}
function stepS(d){si=(si+d+SVCS.length)%SVCS.length;renderSvcs()}
function goS(i){si=i;renderSvcs()}
buildSvcs();
document.getElementById('sP').onclick=()=>stepS(-1);
document.getElementById('sN').onclick=()=>stepS(1);
let sa=setInterval(()=>stepS(1),3800);
sEl.addEventListener('mouseenter',()=>clearInterval(sa));
sEl.addEventListener('mouseleave',()=>{sa=setInterval(()=>stepS(1),3800)});

/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
   PROJECTS STACK
\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */
const PROJS=[
  {cat:'UK Fashion DTC',title:'Checkout Overhaul & CRO Sprint',metrics:[{l:'Conversion Rate',v:'+63%'},{l:'Cart Abandonment',v:'\u221228%'},{l:'Monthly Revenue',v:'+\u00a342K'}]},
  {cat:'EU Supplements Brand',title:'AOV Optimisation & Bundle Strategy',metrics:[{l:'Avg. Order Value',v:'+41%'},{l:'Upsell Revenue',v:'+\u00a318K/mo'},{l:'Repeat Purchases',v:'+22%'}]},
  {cat:'US Home & Living',title:'Shopify 2.0 Migration & Speed',metrics:[{l:'Page Speed Score',v:'38 \u2192 94'},{l:'Bounce Rate',v:'\u221235%'},{l:'Revenue Impact',v:'+$31K'}]},
  {cat:'UK Skincare Brand',title:'Full Funnel CRO & UX Redesign',metrics:[{l:'Add-to-Cart Rate',v:'+48%'},{l:'Checkout Drop-off',v:'\u221231%'},{l:'Monthly Revenue',v:'+\u00a328K'}]},
  {cat:'AU Fitness Brand',title:'App Stack Audit & Speed Fix',metrics:[{l:'Page Speed',v:'41 \u2192 91'},{l:'Revenue Recovery',v:'+AU$24K'},{l:'Load Time',v:'4.2s \u2192 1.1s'}]},
];
let pi=0;
const pEl=document.getElementById('pstack'),pDots=document.getElementById('pDots');
document.getElementById('pT').textContent=PROJS.length;

function buildProjs(){
  pEl.innerHTML='';pDots.innerHTML='';
  PROJS.forEach((p,i)=>{
    const c=document.createElement('div');c.className='pcard';
    const ms=p.metrics.map(m=>`<div class="metric"><span class="ml">${m.l}</span><span class="mv">${m.v}</span></div>`).join('');
    c.innerHTML=`<div class="pcard-bg-num">0${i+1}</div><div class="pcard-cat">${p.cat}</div><h3>${p.title}</h3><div class="metrics">${ms}</div><a href="#contact" class="pcard-link">Discuss This Project</a>`;
    c.onclick=()=>stepP(1);pEl.appendChild(c);
    const d=document.createElement('button');d.className='d';d.onclick=()=>goP(i);pDots.appendChild(d);
  });
  renderProjs();
}
function renderProjs(){
  const cards=[...pEl.querySelectorAll('.pcard')];
  const dots=[...pDots.querySelectorAll('.d')];
  cards.forEach((c,i)=>{
    const r=(i-pi+PROJS.length)%PROJS.length;
    c.classList.toggle('top',r===0);
    const tx=r*10,sc=1-r*.045,op=r===0?1:r===1?.68:r===2?.4:0,z=PROJS.length-r;
    c.style.cssText=`z-index:${z};transform:translateX(${tx}px) scale(${sc});opacity:${op};pointer-events:${r===0?'auto':'none'}`;
  });
  dots.forEach((d,i)=>d.classList.toggle('on',i===pi));
  document.getElementById('pC').textContent=pi+1;
}
function stepP(d){pi=(pi+d+PROJS.length)%PROJS.length;renderProjs()}
function goP(i){pi=i;renderProjs()}
buildProjs();
document.getElementById('pP').onclick=()=>stepP(-1);
document.getElementById('pN').onclick=()=>stepP(1);
let pa=setInterval(()=>stepP(1),4200);
pEl.addEventListener('mouseenter',()=>clearInterval(pa));
pEl.addEventListener('mouseleave',()=>{pa=setInterval(()=>stepP(1),4200)});

/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
   PROCESS
\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */
const procObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      document.getElementById('pFill').classList.add('go');
      document.querySelectorAll('.pstep').forEach((s,i)=>setTimeout(()=>s.classList.add('lit'),i*200));
    }
  });
},{threshold:.3});
procObs.observe(document.getElementById('pSteps'));

/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
   TESTIMONIALS MARQUEE
\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */
const R1=[
  {av:'SR',name:'Sarah R.',role:'Founder, Bloom & Co.',flag:'\ud83c\uddec\ud83c\udde7',q:'"Talha identified \u00a320K of leaking revenue in our first audit call. Fixes live within a week \u2014 results immediate."'},
  {av:'MK',name:'Marcus K.',role:'CEO, Vitaform EU',flag:'\ud83c\udde9\ud83c\uddea',q:'"Our AOV jumped 38% in 30 days. Talha thinks like a revenue partner, not just a developer."'},
  {av:'JP',name:'Jessica P.',role:'Operations Director, Nest & Oak',flag:'\ud83c\uddfa\ud83c\uddf8',q:'"Speed scores 38 to 94 after the Shopify 2.0 migration. Customer experience transformed overnight."'},
  {av:'LH',name:'Liam H.',role:'eComm Director, Luxe Collective',flag:'\ud83c\uddec\ud83c\udde7',q:'"The checkout redesign alone recovered over \u00a360K in abandoned orders in Q1. Call Talha."'},
  {av:'AK',name:'Ahmed K.',role:'Head of Growth, FitNation',flag:'\ud83c\udde6\ud83c\uddea',q:'"Conversion rate from 1.4% to 3.2% in under 3 weeks. The impact on revenue was instant."'},
];
const R2=[
  {av:'CW',name:'Clara W.',role:'Founder, Maison Clara',flag:'\ud83c\uddeb\ud83c\uddf7',q:'"Within 48 hours of the fixes going live, we saw a measurable lift. Talha\u2019s audit was eerily accurate."'},
  {av:'TO',name:'Tom O.',role:'MD, Outdoor Collective',flag:'\ud83c\uddec\ud83c\udde7',q:'"Store was slow and losing customers. Talha fixed it in days \u2014 bounce rate down 30%, revenue up."'},
  {av:'RS',name:'Riya S.',role:'CEO, Glow Essentials',flag:'\ud83c\uddee\ud83c\uddf3',q:'"Scaled from \u00a330K to \u00a380K monthly in 60 days. The upsell system Talha built is a machine."'},
  {av:'BM',name:'Ben M.',role:'Founder, StackHouse',flag:'\ud83c\udde6\ud83c\uddfa',q:'"Best investment this year. Talha treats your store like his own \u2014 strategic, fast, precise."'},
  {av:'NJ',name:'Nina J.',role:'Growth Lead, Vela Store',flag:'\ud83c\uddf8\ud83c\uddea',q:'"Add-to-Cart jumped 22% three hours after the CTA redesign. That\u2019s the kind of work Talha delivers."'},
];
function mkCard(t){
  return `<div class="tcard"><div class="tstars">\u2605\u2605\u2605\u2605\u2605</div><p class="tquote">${t.q}</p><div class="tauth"><div class="tava">${t.av}</div><div><div class="tname">${t.name}</div><div class="trole">${t.role}</div></div><span class="tflag">${t.flag}</span></div></div>`;
}
function fillMQ(id,arr){
  const el=document.getElementById(id);
  el.innerHTML=[...arr,...arr].map(mkCard).join('');
}
fillMQ('mq1t',R1);fillMQ('mq2t',R2);

/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
   FORM
\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */
function sendForm(e){
  e.preventDefault();
  const btn=e.target.querySelector('.fsend');
  btn.textContent='Sending...';btn.disabled=true;
  setTimeout(()=>{document.getElementById('cform').style.display='none';document.getElementById('fok').style.display='block'},1100);
}

/* \u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550
   SMOOTH SCROLL
\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550\u2550 */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    e.preventDefault();
    const t=document.querySelector(a.getAttribute('href'));
    if(t)t.scrollIntoView({behavior:'smooth',block:'start'});
  });
});

/* keyboard nav for stacks */
document.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'){stepS(1);stepP(1)}
  if(e.key==='ArrowLeft'){stepS(-1);stepP(-1)}
});