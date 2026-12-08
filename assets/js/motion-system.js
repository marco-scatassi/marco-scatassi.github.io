/* Personal Hub — progressive motion enhancement */
(()=>{const root=document.documentElement;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!('IntersectionObserver'in window)||reduced)return;
const candidates=[...document.querySelectorAll('main > section, main article, main .ph-card, main .album, main .glass, main .panel')];
const targets=candidates.filter((el,i,list)=>list.indexOf(el)===i&&!el.classList.contains('reveal')&&!el.closest('.reveal')&&!list.some(other=>other!==el&&other.contains(el)));
targets.forEach((el,i)=>el.setAttribute('data-ph-reveal',''));
targets.forEach((el,i)=>el.style.setProperty('--ph-reveal-delay',Math.min((i%4)*65,195)+'ms'));
root.classList.add('ph-motion-ready');
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;entry.target.classList.add('ph-is-visible');observer.unobserve(entry.target)}),{threshold:.08,rootMargin:'0px 0px -35px 0px'});
targets.forEach(el=>observer.observe(el));
})();