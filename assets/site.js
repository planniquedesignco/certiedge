// Branded opening animation: every full page load, independent of storage and network latency.
(()=>{
 const splash=document.createElement('div');splash.className='signature-opening';splash.setAttribute('aria-hidden','true');
 splash.innerHTML='<div class="opening-mark"><svg viewBox="0 0 100 100" width="100" height="100" fill="none" aria-hidden="true"><circle cx="50" cy="50" r="39" class="opening-track"/><path class="opening-orbit" d="M78 23 A39 39 0 1 0 86 65" stroke-linecap="round"/><path class="opening-tick" d="m32 50 12 12 27-27" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="opening-scan"></span></div>';
 document.body.prepend(splash);const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 setTimeout(()=>splash.remove(),reduced?650:1500);
})();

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
})();

// Logo-left header, icon-only contact shortcuts, responsive navigation.
(()=>{
 const h=document.querySelector('.refined-header');if(!h)return;
 const brand=h.querySelector('.brand'),top=document.createElement('div'),tools=document.createElement('div');
 top.className='signature-top';tools.className='header-tools';
 tools.innerHTML='<a class="header-email" href="mailto:angelineloh.consulting@gmail.com" aria-label="Email CertiEdge" title="Email us"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></a><a class="header-phone" href="tel:+60182888705" aria-label="Call CertiEdge" title="Call +60 18-288 8705"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a14 14 0 0 1-7-7l2-2z"/></svg></a>';
 tools.append(menu);top.append(brand,tools);h.prepend(top);h.classList.add('signature-header');
 const progress=document.createElement('div');progress.className='reading-progress';progress.setAttribute('aria-hidden','true');h.append(progress);
 let compact=false,queued=false;
 const update=()=>{queued=false;if(scrollY>160&&!compact){compact=true;h.classList.add('compact')}else if(scrollY<60&&compact){compact=false;h.classList.remove('compact')}const max=document.documentElement.scrollHeight-innerHeight;progress.style.setProperty('--progress',String(max>0?Math.min(1,Math.max(0,scrollY/max)):0))};
 const queue=()=>{if(!queued){queued=true;requestAnimationFrame(update)}};addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);update();
 const sync=()=>menu.setAttribute('aria-label',menu.getAttribute('aria-expanded')==='true'?'Close navigation':'Open navigation');
 new MutationObserver(sync).observe(menu,{attributes:true,attributeFilter:['aria-expanded']});sync();
})();

// Responsive customer feedback carousel, independent of the services carousel.
(()=>{
 const section=document.querySelector('.testimonials');
 if(!section)return;
 const track=section.querySelector('.testimonial-track'), cards=[...track.children], dots=section.querySelector('.testimonial-dots');
 if(!cards.length)return;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 let positions=[],active=0,hover=false,focus=false,visible=false,timer;
 const stop=()=>clearTimeout(timer);
 const schedule=()=>{stop();if(!motion.matches&&!hover&&!focus&&visible&&!document.hidden&&positions.length>1)timer=setTimeout(()=>go((active+1)%positions.length),6500)};
 const sync=()=>{active=positions.reduce((best,pos,i)=>Math.abs(pos-track.scrollLeft)<Math.abs(positions[best]-track.scrollLeft)?i:best,0);[...dots.children].forEach((b,i)=>b.setAttribute('aria-current',String(i===active)))};
 function go(i){if(!positions.length)return;track.scrollTo({left:positions[(i+positions.length)%positions.length],behavior:motion.matches?'instant':'smooth'});schedule()}
 function rebuild(){const max=track.scrollWidth-track.clientWidth;positions=[0];for(const card of cards.slice(1)){const pos=Math.min(max,card.offsetLeft-cards[0].offsetLeft);if(pos>positions.at(-1)+2)positions.push(pos)}dots.replaceChildren();positions.forEach((pos,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','View customer comment '+(i+1));b.addEventListener('click',()=>go(i));dots.append(b)});sync();schedule()}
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
 rebuild();
})();


// Scroll choreography: independent card turns, word wipes and layered parallax.
// Each value is derived from the current scroll position; reversing scroll reverses it.
(()=>{
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const hero=document.querySelector('main .hero');
 const selectors='main .wrap h2, main .wrap .tile, main .wrap .split > *, main .controls, .testimonial-heading, .testimonial-card, .testimonial-bottom, .testimonial-feedback, main .cta, .founder-photo, .founder-bio, .founder-story, .founder-principle, .section-intro, main details, main .wrap > p, .article-body > h2, .article-body > p, .article-body > ul, .article-callout, .article-related, .footer-column, .footer-identity';
 const selected=[...new Set(document.querySelectorAll(selectors))].filter(e=>!e.hidden);
 const nodes=selected.filter(e=>!selected.some(parent=>parent!==e&&parent.contains(e)));
 const items=nodes.map(e=>{
   const siblings=e.parentElement?[...e.parentElement.children]:[];
   const index=Math.max(0,siblings.indexOf(e));
   const card=e.matches('.tile,.testimonial-card');
   const photo=e.matches('.founder-photo');
   const stagger=card||e.matches('.founder-story,.footer-column')?Math.min(3,index)*15:0;
   e.classList.remove('reveal','animate','scroll-reveal','scroll-visible');
   if(card)e.classList.add('motion-turn');if(photo)e.classList.add('motion-photo');
   return {e,card,photo,stagger,sign:index%2===0?-1:1,last:null};
 });
 // Preserve the original heading text and its accessible name; split only plain text headings.
 const headings=[...document.querySelectorAll('main .wrap h2, .testimonial-heading h2, .founder-story h3, .article-body h2, main .cta h2')].filter(h=>!h.childElementCount&&h.textContent.trim()&&!h.closest('.tile,.testimonial-card'));
 const words=headings.map(h=>{
   const original=h.textContent;
   const parts=original.split(/(\s+)/);
   let n=0;const fragment=document.createDocumentFragment();
   parts.forEach(part=>{
     if(!part)return;
     if(/^\s+$/.test(part)){fragment.append(document.createTextNode(part));return}
     const outer=document.createElement('span'),inner=document.createElement('span');
     outer.className='motion-word';outer.style.setProperty('--word-index',n++);inner.className='motion-word-inner';inner.textContent=part;outer.append(inner);fragment.append(outer);
   });
   h.setAttribute('aria-label',original.trim());h.classList.add('motion-heading');h.style.setProperty('--word-count',n);h.replaceChildren(fragment);
   return {e:h,n,last:null};
 });
 let queued=false,lastHero='';
 const clamp=x=>Math.min(1,Math.max(0,x));
 const ease=x=>x*x*(3-2*x);
 // offsetTop geometry is independent of CSS rotations and translations, unlike bounding rectangles.
 const layoutTop=e=>{let y=0;for(let n=e;n;n=n.offsetParent)y+=n.offsetTop;return y};
 const progress=(top,vh,span,stagger,endBoost)=>{
   const entered=clamp((vh-top-stagger)/span);
   const endVisible=endBoost*clamp((vh-top)/40);
   return Math.max(entered,endVisible);
 };
 function update(){
   queued=false;
   if(motion.matches){
     if(hero){hero.style.removeProperty('--hero-image-drift');hero.style.removeProperty('--hero-copy-drift');lastHero=''}
     items.forEach(item=>{item.e.classList.remove('scrub-motion');['--scrub-y','--scrub-opacity','--turn-x','--turn-y','--photo-progress'].forEach(k=>item.e.style.removeProperty(k));item.last=null});
     words.forEach(w=>{w.e.style.setProperty('--word-progress',w.n);w.last=null});return;
   }
   const vh=innerHeight, sy=scrollY, small=innerWidth<650;
   const span=Math.max(150,Math.min(340,vh*.40));
   const remaining=Math.max(0,document.documentElement.scrollHeight-(sy+vh));
   const endBoost=clamp(1-remaining/180);
   // Measure all layout geometry before updating styles; no layout feedback from 3D transforms.
   const values=items.map(item=>{
     const top=layoutTop(item.e)-sy;
     const focused=item.e.contains(document.activeElement);
     const raw=focused?1:progress(top,vh,span,item.stagger,endBoost);
     const p=ease(raw);
     return {
       y:item.photo?0:Math.round((1-p)*(small?24:42)*10)/10,
       opacity:Math.round((.35+p*.65)*1000)/1000,
       rx:item.card?Math.round((1-p)*(small?30:48)*10)/10:0,
       ry:item.card?Math.round((1-p)*item.sign*(small?5:14)*10)/10:0,
       photo:Math.round(p*1000)/1000
     };
   });
   const wordValues=words.map(w=>{
     const top=layoutTop(w.e)-sy;
     const raw=progress(top,vh,Math.max(125,Math.min(290,vh*.33)),0,endBoost);
     return Math.round(clamp(raw)*w.n*1000)/1000;
   });
   const hr=hero?hero.getBoundingClientRect():null;
   let imageShift=0,copyShift=0;
   if(hr){
     const p=clamp(-hr.top/Math.max(1,hr.height));
     const max=hero.classList.contains('home')?.027:.065;
     imageShift=Math.round(p*hr.height*max*(small?.75:1)*10)/10;
     copyShift=Math.round(p*(small?12:32)*10)/10;
   }
   if(hero){const key=imageShift+':'+copyShift;if(key!==lastHero){hero.style.setProperty('--hero-image-drift',imageShift+'px');hero.style.setProperty('--hero-copy-drift',copyShift+'px');lastHero=key}}
   items.forEach((item,i)=>{
     const v=values[i],key=Object.values(v).join(':');
     if(key===item.last)return;item.last=key;item.e.classList.add('scrub-motion');
     item.e.style.setProperty('--scrub-y',v.y+'px');item.e.style.setProperty('--scrub-opacity',v.opacity);
     if(item.card){item.e.style.setProperty('--turn-x',v.rx+'deg');item.e.style.setProperty('--turn-y',v.ry+'deg')}
     if(item.photo)item.e.style.setProperty('--photo-progress',v.photo);
   });
   words.forEach((w,i)=>{const value=wordValues[i];if(value!==w.last){w.e.style.setProperty('--word-progress',value);w.last=value}});
 }
 const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(update)}};
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});
 document.addEventListener('focusin',schedule);document.addEventListener('focusout',schedule);
 document.addEventListener('load',schedule,true);document.addEventListener('toggle',schedule,true);
 if(motion.addEventListener)motion.addEventListener('change',schedule);else if(motion.addListener)motion.addListener(schedule);
 if('ResizeObserver' in window)new ResizeObserver(schedule).observe(document.body);
 update();
})();
