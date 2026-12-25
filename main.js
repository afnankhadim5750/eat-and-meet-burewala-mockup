// Mobile menu
const toggle=document.querySelector('[data-menu-toggle]');
const menu=document.querySelector('[data-mobile-menu]');
toggle.addEventListener('click',()=>{
  const open=menu.hidden;
  menu.hidden=!open;
  toggle.setAttribute('aria-expanded',String(open));
  toggle.textContent=open?'✕':'☰';
});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.hidden=true;toggle.textContent='☰';toggle.setAttribute('aria-expanded','false');}));

// Scroll-spy
const links=[...document.querySelectorAll('.main-nav a')];
const spy=new IntersectionObserver(es=>{
  es.forEach(e=>{if(e.isIntersecting){links.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+e.target.id));}});
},{rootMargin:'-40% 0px -55% 0px'});
links.forEach(l=>{const s=document.querySelector(l.getAttribute('href'));if(s)spy.observe(s);});

// FAQ accordion
document.querySelectorAll('.acc button').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const panel=btn.nextElementSibling;
    const open=panel.hidden;
    document.querySelectorAll('.acc div').forEach(d=>d.hidden=true);
    document.querySelectorAll('.acc button').forEach(b=>b.setAttribute('aria-expanded','false'));
    panel.hidden=!open;
    btn.setAttribute('aria-expanded',String(open));
  });
});

// Gallery lightbox
const lb=document.querySelector('.lightbox');
const lbImg=lb.querySelector('img');
document.querySelectorAll('.gallery button').forEach(b=>{
  b.addEventListener('click',()=>{
    lbImg.src=b.dataset.full;
    lbImg.alt=b.querySelector('img').alt;
    lb.hidden=false;
  });
});
lb.addEventListener('click',()=>{lb.hidden=true;lbImg.src='';});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){lb.hidden=true;lbImg.src='';}});
