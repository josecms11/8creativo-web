(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
window.$=$;window.$$=$$;
window.RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
window.sleep=ms=>new Promise(r=>setTimeout(r,ms));
window.fmt=n=>'$'+Math.round(n).toLocaleString('en-US');
window.whenVisible=(el,start,stop)=>{let on=false;new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!on){on=true;start()}else if(!e.isIntersecting&&on){on=false;stop&&stop()}}),{threshold:.2}).observe(el)};
window.tween=(el,from,to,ms,f=fmt)=>{if(RM){el.textContent=f(to);return}const t0=performance.now();(function s(t){const p=Math.min(1,(t-t0)/ms),e=1-Math.pow(1-p,3);el.textContent=f(from+(to-from)*e);if(p<1)requestAnimationFrame(s)})(t0)};
const top=$('.top'),mbar=$('.mbar'),hero=$('.hero');
addEventListener('scroll',()=>{const y=scrollY;top&&top.classList.toggle('sc',y>10);if(mbar&&hero)mbar.classList.toggle('on',y>hero.offsetHeight*.8&&y<document.body.scrollHeight-innerHeight-300)},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.14,rootMargin:'0px 0px -40px 0px'});
$$('.rv').forEach(el=>io.observe(el));
$$('.mq .tr').forEach(t=>t.innerHTML+=t.innerHTML);
// lead form
const f=$('#leadForm');
if(f)f.addEventListener('submit',async e=>{e.preventDefault();
  const d=Object.fromEntries(new FormData(f).entries());d.necesita=[...f.querySelectorAll('input[name=necesita]:checked')].map(i=>i.value).join(', ');d.origen=location.pathname;d.fecha=new Date().toISOString();
  try{await fetch('/api/lead',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)})}catch(_){}
  const msg=`Hola 8 Creativo, soy ${d.nombre} de ${d.negocio}. Me interesa: ${d.necesita||'un proyecto a la medida'}. ${d.mensaje||''}`;
  $('#waBtn').href='https://wa.me/528187083082?text='+encodeURIComponent(msg);
  $('#ok').classList.add('on');
});
})();
