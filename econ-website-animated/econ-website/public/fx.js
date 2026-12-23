(()=>{const root=document.body,bar=document.createElement('div');bar.id='bar';root.append(bar);
addEventListener('scroll',()=>bar.style.transform=`scaleX(${scrollY/(document.documentElement.scrollHeight-innerHeight||1)})`,{passive:true});
addEventListener('pointermove',e=>{root.style.setProperty('--cx',e.clientX+'px');root.style.setProperty('--cy',e.clientY+'px');const c=e.target.closest('.card');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')}});
const nav=document.querySelector('nav'),links=[...nav.querySelectorAll('a:not(.btn)')],pill=document.createElement('i');pill.id='pill';nav.append(pill);
const move=a=>{pill.style.width=(a?a.offsetWidth:0)+'px';if(a){pill.style.left=a.offsetLeft+'px';pill.style.top=a.offsetTop+a.offsetHeight+4+'px'}};
const home=()=>move(nav.querySelector('.on'));links.forEach(a=>a.onmouseenter=()=>move(a));nav.onmouseleave=home;addEventListener('resize',home);document.fonts.ready.then(home);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('hide');io.unobserve(e.target)}}));
document.querySelectorAll('.grid .card,.block').forEach((el,i)=>{el.classList.add('hide');el.style.transitionDelay=`0s,0s,0s,${i%4*.08}s,${i%4*.08}s`;io.observe(el)})})();