(() => {
  const menu = document.getElementById('menu');
  const nav = document.getElementById('nav-links');
  const closeNav = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Open navigation'); };
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click',closeNav));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNav()});
  const more = document.getElementById('more-work');
  const extra = [...document.querySelectorAll('.project.extra')];
  const setMore = open => {
    extra.forEach(el=>el.hidden=!open);
    more.innerHTML=open?'Show less work <span>−</span>':'View all 7 projects <span>+</span>';
    more.setAttribute('aria-expanded',String(open));
  };
  more.hidden=false;
  setMore(false);
  more.addEventListener('click',()=>setMore(more.getAttribute('aria-expanded')!=='true'));
  const dlg = document.getElementById('project-dialog');
  const img = document.getElementById('large-preview');
  const title = document.getElementById('project-title');
  if (typeof dlg.showModal === 'function') {
    document.querySelectorAll('[data-preview]').forEach(btn => btn.addEventListener('click',()=>{
      title.textContent=btn.dataset.caption; img.alt=btn.dataset.caption+' website screenshot';img.src=btn.dataset.preview;dlg.showModal();
    }));
    document.getElementById('close-preview').addEventListener('click',()=>dlg.close());
    dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
  } else {
    document.querySelectorAll('[data-preview]').forEach(btn=>btn.addEventListener('click',()=>window.location.href=btn.dataset.preview));
  }
})();
