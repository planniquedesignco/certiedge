const certiPage=(()=>{const name=location.pathname.replace(/\/+$/,'').split('/').pop()||'index';const candidate=name.endsWith('.html')?name:name+'.html';return ['index.html','about.html','services.html','iso-consultancy.html','integrated-management.html','training.html','process.html','resources-overview.html','resources.html','faq.html','contact.html','iso-9001-clauses-4-5-6.html','iso-9001-transition.html'].includes(candidate)?candidate:'index.html'})();
const menu=document.querySelector('.menu'),nav=document.querySelector('nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open)});document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});const video=document.querySelector('video');if(video){video.addEventListener('error',()=>video.remove());if(matchMedia('(prefers-reduced-motion: reduce)').matches)video.pause()}const c=document.querySelector('.carousel');if(c){const move=d=>{const step=c.firstElementChild.offsetWidth+20;const end=c.scrollWidth-c.clientWidth;if(d>0&&c.scrollLeft>=end-5)c.scrollTo({left:0,behavior:'smooth'});else if(d<0&&c.scrollLeft<5)c.scrollTo({left:end,behavior:'smooth'});else c.scrollBy({left:d*step,behavior:'smooth'})};document.querySelector('[data-prev]').onclick=()=>move(-1);document.querySelector('[data-next]').onclick=()=>move(1);let paused=false;c.addEventListener('pointerenter',()=>paused=true);c.addEventListener('pointerleave',()=>paused=false);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{if(!paused&&!c.contains(document.activeElement)&&!document.hidden)move(1)},4500)}const f=document.querySelector('#enquiry');if(f){const message=()=>Array.from(new FormData(f),([k,v])=>`${k}: ${v}`).join('\n');f.addEventListener('submit',e=>{e.preventDefault();location.href='https://wa.me/60182888705?text='+encodeURIComponent(message())});document.querySelector('#email').onclick=()=>{if(f.reportValidity())location.href='mailto:angelineloh.consulting@gmail.com?subject='+encodeURIComponent('ISO consultancy enquiry')+'&body='+encodeURIComponent(message())}}

// Shared navigation and contact enhancements, applied to all existing pages.
(()=>{
const links=[...nav.querySelectorAll('a')];if(links.length!==9)return;
const currentPage=certiPage;
const group=(title,href,items)=>{
 const d=document.createElement('div');d.className='nav-group nav-group-linked';
 const row=document.createElement('div');row.className='nav-group-row';
 const a=document.createElement('a');a.href=href;a.textContent=title;a.className='nav-parent';
 if(currentPage===href)a.setAttribute('aria-current','page');
 if(items.some(a=>a.hasAttribute('aria-current')))a.classList.add('current');
 const toggle=document.createElement('button');toggle.type='button';toggle.className='nav-toggle';toggle.setAttribute('aria-label','Expand '+title);toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls','dropdown-'+title.toLowerCase());toggle.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m6 9 6 6 6-6"/></svg>';
 const panel=document.createElement('div');panel.className='nav-panel';panel.id='dropdown-'+title.toLowerCase();panel.hidden=true;items.forEach(a=>panel.append(a));row.append(a,toggle);d.append(row,panel);return d;
};
const left=document.createElement('div'),right=document.createElement('div');left.className='nav-side nav-left';right.className='nav-side nav-right';
left.append(links[0],links[1],group('Services','services.html',links.slice(2,5)));right.append(links[5],group('Resources','resources-overview.html',links.slice(6,8)),links[8]);links[8].classList.add('nav-contact');nav.replaceChildren(left,right);nav.id='main-navigation';menu.setAttribute('aria-controls',nav.id);menu.innerHTML='<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8"><path class="hamburger-lines" d="M3 6h18M3 12h18M3 18h18"/><path class="close-lines" d="m5 5 14 14M19 5 5 19"/></svg>';document.querySelector('header').classList.add('refined-header');
const groups=[...nav.querySelectorAll('.nav-group-linked')];const hoverDevice=matchMedia('(hover:hover) and (pointer:fine)');
function setGroup(d,on){if(on)groups.filter(x=>x!==d).forEach(x=>setGroup(x,false));d.classList.toggle('is-open',on);d.querySelector('.nav-panel').hidden=!on;const t=d.querySelector('.nav-toggle');t.setAttribute('aria-expanded',String(on));t.setAttribute('aria-label',(on?'Collapse ':'Expand ')+d.querySelector('.nav-parent').textContent)}
groups.forEach(d=>{let timer;d.addEventListener('pointerenter',e=>{if(hoverDevice.matches&&e.pointerType==='mouse'){clearTimeout(timer);setGroup(d,true)}});d.addEventListener('pointerleave',e=>{if(hoverDevice.matches&&e.pointerType==='mouse'){clearTimeout(timer);timer=setTimeout(()=>{if(!d.contains(document.activeElement))setGroup(d,false)},180)}});d.querySelector('.nav-toggle').addEventListener('click',()=>{clearTimeout(timer);setGroup(d,!d.classList.contains('is-open'))});d.addEventListener('focusout',e=>{if(!d.contains(e.relatedTarget)&&!d.matches(':hover'))setGroup(d,false)})});
document.addEventListener('click',e=>{if(!e.target.closest('header')){groups.forEach(d=>setGroup(d,false));nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){groups.forEach(d=>setGroup(d,false));if(innerWidth<=1050)menu.focus()}});
menu.addEventListener('click',()=>{if(!nav.classList.contains('open'))groups.forEach(d=>setGroup(d,false))});
const footer=document.querySelector('footer');if(footer){
const footnav=footer.querySelector('.footnav');if(footnav){for(const [href,title,before] of [['services.html','Services','iso-consultancy.html'],['resources-overview.html','Resources','resources.html']]){const a=document.createElement('a');a.href=href;a.textContent=title;if(currentPage===href)a.setAttribute('aria-current','page');footnav.insertBefore(a,footnav.querySelector('a[href="'+before+'"]'))}}
const social=document.createElement('div');social.className='footer-social';social.innerHTML='<a aria-label="WhatsApp" href="https://wa.me/60182888705">'+document.querySelector('.whatsapp').innerHTML+'</a><a aria-label="Email" href="mailto:angelineloh.consulting@gmail.com"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></a><a aria-label="Phone" href="tel:+60182888705"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a14 14 0 0 1-7-7l2-2z"/></svg></a>';footer.firstElementChild.append(social)}
})();

// Two-tier signature header; preserve the shared navigation and all links.
(()=>{const h=document.querySelector('.refined-header');if(!h)return;const brand=h.querySelector('.brand');const top=document.createElement('div');top.className='signature-top';top.innerHTML='<a class="header-email" href="mailto:angelineloh.consulting@gmail.com"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg> Email Us</a><a class="header-phone" href="tel:+60182888705"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a14 14 0 0 1-7-7l2-2z"/></svg> +60 18-288 8705</a>';h.prepend(top);top.insertBefore(brand,top.lastElementChild);top.append(menu);h.classList.add('signature-header');let compact=false;const update=()=>{if(scrollY>160&&!compact){compact=true;h.classList.add('compact')}else if(scrollY<60&&compact){compact=false;h.classList.remove('compact')}};addEventListener('scroll',update,{passive:true});update();const sync=()=>menu.setAttribute('aria-label',menu.getAttribute('aria-expanded')==='true'?'Close navigation':'Open navigation');new MutationObserver(sync).observe(menu,{attributes:true,attributeFilter:['aria-expanded']});sync();})();

// Responsive customer feedback carousel, independent of the services carousel.
(()=>{
 const section=document.querySelector('.testimonials');
 if(!section)return;
 const track=section.querySelector('.testimonial-track'), cards=[...track.children], dots=section.querySelector('.testimonial-dots'), pause=section.querySelector('.testimonial-pause');
 if(!cards.length)return;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let positions=[],active=0,manualPause=motion.matches,hover=false,focus=false,visible=false,timer;
 const stop=()=>clearTimeout(timer);
 const schedule=()=>{stop();if(!manualPause&&!hover&&!focus&&visible&&!document.hidden&&positions.length>1)timer=setTimeout(()=>go((active+1)%positions.length),6500)};
 const sync=()=>{active=positions.reduce((best,pos,i)=>Math.abs(pos-track.scrollLeft)<Math.abs(positions[best]-track.scrollLeft)?i:best,0);[...dots.children].forEach((b,i)=>b.setAttribute('aria-current',String(i===active)))};
 function go(i){if(!positions.length)return;track.scrollTo({left:positions[(i+positions.length)%positions.length],behavior:motion.matches?'instant':'smooth'});schedule()}
 function rebuild(){const max=track.scrollWidth-track.clientWidth;positions=[0];for(const card of cards.slice(1)){const pos=Math.min(max,card.offsetLeft-cards[0].offsetLeft);if(pos>positions.at(-1)+2)positions.push(pos)}dots.replaceChildren();positions.forEach((pos,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','View customer comment '+(i+1));b.addEventListener('click',()=>go(i));dots.append(b)});sync();schedule()}
 const setPause=()=>{pause.setAttribute('aria-label',manualPause?'Resume automatic sliding':'Pause automatic sliding');pause.innerHTML=manualPause?'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m8 5 12 7-12 7z"/></svg>':'<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 5v14m6-14v14"/></svg>';schedule()};
 pause.addEventListener('click',()=>{manualPause=!manualPause;setPause()});
 section.querySelector('.testimonial-prev').addEventListener('click',()=>go(active-1));
 section.querySelector('.testimonial-next').addEventListener('click',()=>go(active+1));
 track.addEventListener('scroll',()=>{sync();schedule()},{passive:true});
 track.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(active+(e.key==='ArrowRight'?1:-1))}});
 track.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=true;stop()}});
 track.addEventListener('pointerleave',()=>{hover=false;schedule()});
 section.addEventListener('focusin',()=>{focus=true;stop()});
 section.addEventListener('focusout',e=>{if(!section.contains(e.relatedTarget)){focus=false;schedule()}});
 document.addEventListener('visibilitychange',schedule);
 if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()},{threshold:.15}).observe(section);else visible=true;
 if('ResizeObserver' in window)new ResizeObserver(rebuild).observe(track);else window.addEventListener('resize',rebuild);
 rebuild();setPause();
})();


// Optional image assets and accessible scroll reveals.
(()=>{
 const page=certiPage;
 const heroes={'about.html':'hero-about.webp','services.html':'hero-services.webp','iso-consultancy.html':'hero-iso-consultancy.webp','integrated-management.html':'hero-integrated-management.webp','training.html':'hero-training.webp','process.html':'hero-process.png','resources-overview.html':'hero-resources.webp','resources.html':'hero-industry-blog.webp','faq.html':'hero-faq.webp','contact.html':'hero-contact.webp','iso-9001-clauses-4-5-6.html':'hero-industry-blog.webp','iso-9001-transition.html':'hero-industry-blog.webp'};
 const hero=document.querySelector('.hero:not(.home)');
 if(hero&&heroes[page]){hero.classList.add('inner-hero');const img=new Image();img.alt='';img.className='page-hero-image';img.decoding='async';img.onload=()=>{hero.prepend(img);hero.classList.add('has-banner')};const path='assets/'+heroes[page];const alternate=path.endsWith('.png')?path.replace(/\.png$/,'.webp'):path.replace(/\.webp$/,'.png');img.onerror=()=>{img.onerror=null;img.src=alternate};img.src=path}
 const portrait=document.querySelector('.founder-photo');
 if(portrait){const img=new Image();img.alt='Angeline Loh, Principal Consultant';img.decoding='async';img.onload=()=>{portrait.append(img);portrait.hidden=false;portrait.closest('.founder-profile').classList.add('has-portrait')};img.onerror=()=>{img.onerror=null;img.src='assets/founder-angeline-loh.png'};img.src='assets/founder-angeline-loh.webp'}
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
 const nodes=[...new Set(document.querySelectorAll('main .wrap h2, main .wrap .tile, main .wrap .split > *, main .carousel, .testimonial-heading, .testimonials .testimonial-track, main .cta, .founder-profile, .section-intro, main details'))].filter(e=>!e.closest('.carousel')&&!e.matches('.founder-photo'));
 const obs=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('scroll-visible');obs.unobserve(entry.target)}}),{threshold:0.08,rootMargin:'0px 0px -12px 0px'});
 nodes.forEach(e=>{e.classList.remove('reveal','animate');e.classList.add('scroll-reveal');obs.observe(e)});
 document.querySelectorAll('.grid').forEach(g=>[...g.children].forEach((e,i)=>e.style.setProperty('--reveal-delay',Math.min(i,4)*75+'ms')));
})();


// Branded logo and a brief optional first-visit opening animation.
(()=>{
 const logo=new Image();logo.alt='CertiEdge Consultancy';logo.decoding='async';
 logo.onload=()=>{
   document.querySelectorAll('header .brand, footer .brand').forEach(brand=>{
     const image=logo.cloneNode();image.className='brand-image';
     [...brand.childNodes].forEach(n=>{if(n.nodeType===3||n.nodeType===1&&n.tagName==='SPAN')n.remove()});
     brand.prepend(image);brand.classList.add('has-logo');
   });
   const mark=document.querySelector('.opening-mark');if(mark){const image=logo.cloneNode();image.className='opening-logo';mark.replaceChildren(image)}
 };
 logo.src='assets/logo.png';
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 let first=true;try{first=!sessionStorage.getItem('certiedge-opened');sessionStorage.setItem('certiedge-opened','1')}catch(e){first=false}
 if(!first)return;
 const intro=document.createElement('div');intro.className='opening-screen';intro.setAttribute('aria-hidden','true');
 intro.innerHTML='<div class="opening-emblem"><div class="opening-mark">CertiEdge<span>CONSULTANCY</span></div><div class="opening-line"></div></div>';
 document.body.prepend(intro);
 if(logo.complete&&logo.naturalWidth){const image=logo.cloneNode();image.className='opening-logo';intro.querySelector('.opening-mark').replaceChildren(image)}
 let dismissed=false;const dismiss=()=>{if(dismissed)return;dismissed=true;intro.classList.add('opening-exit');setTimeout(()=>intro.remove(),300)};
 setTimeout(dismiss,650);window.addEventListener('pageshow',e=>{if(e.persisted)dismiss()},{once:true});
 document.addEventListener('pointerdown',dismiss,{once:true});document.addEventListener('keydown',dismiss,{once:true});
})();
