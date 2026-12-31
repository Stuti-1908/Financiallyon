{
const $$=(s,r=document)=>[...r.querySelectorAll(s)],$=(s,r=document)=>r.querySelector(s);
const menu=$('#menu'),mb=$('.mb'),shut=()=>{menu.hidden=true;mb.setAttribute('aria-expanded','false')};
mb.onclick=()=>{menu.hidden=!menu.hidden;mb.setAttribute('aria-expanded',String(!menu.hidden))};
addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){shut();mb.focus()}});
menu.addEventListener('click',e=>{if(e.target.closest('a'))shut()});
$$('.dd').forEach(d=>{const b=$('button',d),set=o=>{d.classList.toggle('on',o);b.setAttribute('aria-expanded',String(o))};
  b.onclick=()=>set(!d.classList.contains('on'));d.addEventListener('focusout',e=>{if(!d.contains(e.relatedTarget))set(false)});
  d.addEventListener('keydown',e=>{if(e.key==='Escape'&&d.classList.contains('on')){set(false);b.focus()}});addEventListener('click',e=>{if(!d.contains(e.target))set(false)})});
// Dated promotions swap to their evergreen version by themselves.
$$('[data-until]').forEach(e=>e.hidden=Date.now()>=Date.parse(e.dataset.until));$$('[data-from]').forEach(e=>e.hidden=Date.now()<Date.parse(e.dataset.from));
// GoHighLevel: paste a form's ID between the quotes and that form replaces the page's own form.
// While an ID is empty, the page keeps its own form. Each GoHighLevel form applies its own tag and holds the email consent checkbox.
const GHL={credit:'',retirement:'',divorce:'',graduation:'',gifts:'',contact:''};
$$('.fm[data-lead]').forEach(f=>{const id=GHL[f.dataset.lead];if(!id)return;const i=document.createElement('iframe');
  i.src='https://api.leadconnectorhq.com/widget/form/'+id+'?'+new URLSearchParams({website_source:'thefinanciallyon.com',visitor_interest:f.dataset.lead});
  i.id='inline-'+id;i.dataset.formId=id;i.title='Sign-up form';i.style.cssText='width:100%;min-height:520px;border:0;border-radius:20px;background:#fff';f.replaceWith(i);
  if(!$('#ghl-js')){const s=document.createElement('script');s.id='ghl-js';s.src='https://link.msgsndr.com/js/form_embed.js';document.body.append(s)}});
const pages=$$('main[data-t]');
if(pages.length>1){
  const show=first=>{const id=location.hash.slice(1),el=id&&document.getElementById(id),p=pages.find(m=>m.id==='p-'+id)||(el&&el.closest('main[data-t]'))||pages[0];
    pages.forEach(m=>{m.hidden=m!==p;if(m!==p)$$('video',m).forEach(v=>v.pause())});
    $$('.site nav.main a').forEach(a=>a.getAttribute('href')==='#'+p.id.slice(2)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
    if(first!==true){scrollTo(0,0);p.focus({preventScroll:true});if(el&&p.contains(el))el.scrollIntoView()}};
  addEventListener('hashchange',show);show(true);
}
// Guide forms open the PDF straight away. Other forms open the visitor's email app with the message filled in. Neither is stored anywhere until a CRM is connected.
$$('.fm').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const m=$('.msg',f),A=(h,t,n)=>{const a=document.createElement('a');a.href=h;a.textContent=t;if(n){a.target='_blank';a.rel='noopener'}return a};
  if(f.dataset.done){m.replaceChildren('Your guide is ready. ',A(f.dataset.done,'Open the guide (PDF)',1));return}
  const to='WendyTheLyon@gmail.com',l=$$('input,textarea',f).filter(i=>i.type!=='checkbox'||i.checked).map(i=>i.type==='checkbox'?i.labels[0].textContent.trim():i.labels[0].textContent.trim()+': '+i.value);
  m.replaceChildren('Your email app should open with your message ready to send. If it doesn’t, write to ',A('mailto:'+to,to),'.');
  location.href='mailto:'+to+'?subject='+encodeURIComponent('Website message: '+$('h1',f.closest('main')).textContent.trim())+'&body='+encodeURIComponent(l.join('\n'))}));
$$('.car').forEach(c=>{const r=$('.rail',c),go=d=>r.scrollBy({left:d*(r.firstElementChild.offsetWidth+24),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
  $$('button',c).forEach(b=>b.onclick=()=>go(+b.dataset.d));r.addEventListener('keydown',e=>{if(e.target===r&&/^Arrow(Left|Right)$/.test(e.key)){e.preventDefault();go(e.key==='ArrowLeft'?-1:1)}})});
const bene=$('.bene');
if(bene)bene.addEventListener('change',()=>{const n=$$('input[value="I want that"]:checked',bene).length;$('.tally').textContent=n?`You marked ${n} of 20 as “I want that.”`:'You haven’t marked any as “I want that” yet.'});
const gs=$('#gs');
if(gs)gs.addEventListener('input',()=>{const q=gs.value.trim().toLowerCase();let n=0;$$('.g').forEach(g=>{const ok=g.textContent.toLowerCase().includes(q);g.hidden=!ok;n+=ok});$('#gc').textContent=n?`${n} guest${n===1?'':'s'}`:'No guests match. Try a shorter word.'});
const z=$('.quiz');
if(z){const q=$$('.qq',z),b=$$('[data-q]',z);let i=0;
  const draw=()=>{q.forEach((f,k)=>f.hidden=k!==i);$('.bar i',z).style.width=(i+1)*5+'%';$('.count',z).textContent=i<20?`Question ${i+1} of 20`:'All 20 questions answered';b[0].disabled=!i;b[1].textContent=i===19?'Finish':'Next question';b[1].hidden=i>19;
    let r=$('.recap',z);if(r)r.remove();
    if(i>19){r=document.createElement('div');r.className='recap';const p=document.createElement('p');p.className='lede';p.textContent='Here are your answers. Scoring isn’t connected on this version yet.';const o=document.createElement('ol');
      q.forEach(f=>{const c=$('input:checked',f),l=document.createElement('li'),s=document.createElement('b');s.textContent=c?c.nextElementSibling.textContent:'Skipped';l.append($('legend',f).textContent+' ',s);o.append(l)});r.append(p,o);$('.count',z).after(r)}};
  b.forEach(x=>x.onclick=()=>{i=Math.max(0,Math.min(20,i+ +x.dataset.q));draw()});draw()}
}
