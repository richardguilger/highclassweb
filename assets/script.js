(() => {
 const menu=document.getElementById('menu'),nav=document.getElementById('nav-links');
 const closeNav=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation')};
 menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeNav));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNav()});
 const choices=[...document.querySelectorAll('.work-choice')];
 const image=document.getElementById('work-image'), preview=document.getElementById('work-preview');
 const sector=document.getElementById('work-sector'),name=document.getElementById('work-name'),description=document.getElementById('work-description'),domain=document.getElementById('work-domain'),counter=document.getElementById('work-counter');
 let active=0;
 const select=(i,reveal=false)=>{
  active=(i+choices.length)%choices.length;
  const c=choices[active],p=c.dataset;
  choices.forEach((b,j)=>{b.classList.toggle('active',j===active);b.setAttribute('aria-pressed',String(j===active))});
  image.src=p.image;image.alt=p.name+' website screenshot';preview.setAttribute('aria-label','Enlarge '+p.name+' website preview');
  sector.textContent=p.sector;name.textContent=p.name;description.textContent=p.description;domain.textContent=p.domain;counter.textContent=String(active+1).padStart(2,'0')+' / '+String(choices.length).padStart(2,'0');
  if(reveal&&window.matchMedia('(max-width:800px)').matches){const strip=c.closest('.work-choices');strip.scrollTo({left:c.parentElement.offsetLeft-strip.firstElementChild.offsetLeft,behavior:window.matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});}
 };
 choices.forEach((c,i)=>c.addEventListener('click',()=>select(i,true)));
 document.getElementById('work-prev').addEventListener('click',()=>select(active-1,true));
 document.getElementById('work-next').addEventListener('click',()=>select(active+1,true));
 const dlg=document.getElementById('project-dialog'),large=document.getElementById('large-preview'),title=document.getElementById('project-title');
 preview.addEventListener('click',()=>{const p=choices[active].dataset;if(typeof dlg.showModal==='function'){title.textContent=p.name;large.alt=p.name+' website screenshot';large.src=p.image;dlg.showModal()}else window.location.href=p.image});
 document.getElementById('close-preview').addEventListener('click',()=>dlg.close());
 dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
})();
