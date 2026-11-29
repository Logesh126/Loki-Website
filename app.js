(async()=>{
 const $=s=>document.querySelector(s); const grid=$('#project-grid');
 const menu=$('.menu-toggle'), nav=$('.main-nav');
 menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
 nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false')}));
 try{
  const response=await fetch('gallery-data.json'); if(!response.ok) throw new Error('Could not load gallery data');
  const data=await response.json();
  const projectInfo=[
   ['mother-teresa-group','Mother Teresa Group','Eight institutional websites · UI/UX & graphic design','projects/mother-teresa-group.html','01',[['Main website','https://www.motherterasakalvi.com/'],['Instagram','https://www.instagram.com/mother_terasa_kalvi?dlrf=M2lrYW85em4xNmcy']]],
   ['ciphermutex','CipherMutex','Product design, brand communication & creative work','projects/ciphermutex.html','02',[['Live website','https://www.ciphermutex.com/'],['Instagram','https://www.instagram.com/ciphermutex/']]],
   ['pebblezapp','Pebblezapp','Digital product experience & interface design','projects/pebblezapp.html','02',[['Live website','https://www.pebblezapp.com/collections/all-products/3186552000001364608'],['Instagram','https://www.instagram.com/pebblezapp/']]],
   ['nesswa','Nesswa','A visual identity and digital design collection','projects/nesswa.html','03',[['Live website','https://nesswaelitestore.com/'],['Instagram','https://www.instagram.com/perricofoods/']]],
   ['v-study-global','V Study Global','Study-abroad brand communication & digital content','projects/v-study-global.html','04',[['Instagram','https://www.instagram.com/v_studyglobal/']]],
   ['vyess-fms','Vyess FMS','Fleet management product and visual design','projects/vyess-fms.html','05'],
   ['marsforce','Marsforce','Selected visual communication','projects/marsforce.html','06',[['Live website','https://www.marsforce.in/']]],
   ['mukkani','Mukkani','Brand and visual design explorations','projects/mukkani.html','07',[['Instagram','https://www.instagram.com/mukkani_trichy?dlrf=eXJ0ZWhsbGswZm1o']]],
   ['varunan-drone','Varunan Drone','Aerial technology brand and visual work','projects/varunan-drone.html','08',[['Instagram','https://www.instagram.com/varunan_drone?xtok=eXB0ZDhkd2E4c2sy']]]
  ];
  const safe=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const usable=data.filter(x=>x.pages&&x.pages[0]&&!/payslip|salary|offer letter|employee|id card|intern form|agreement|contract|bank|aadhaar|pan card/i.test((x.name||'')+' '+(x.file||'')));
  if(grid) grid.classList.add('project-list');
  if(grid) grid.innerHTML=projectInfo.map(([key,name,desc,href,num,links=[]])=>`<div class="project-card project-list-item"><span class="project-list-number">${num}</span><span class="project-list-copy"><small>Selected project</small><a class="project-title-link" href="${href}"><strong>${safe(name)}</strong><em>${safe(desc)}</em></a><span class="project-external-links">${links.map(([label,url])=>`<a href="${url}" target="_blank" rel="noopener">${label} ↗</a>`).join('')}</span></span><span class="project-list-category">${safe(key.replace(/-/g,' ').toLowerCase())}</span><a class="project-list-arrow" href="${href}" aria-label="View ${safe(name)} project">↗</a></div>`).join('');
  const picks=usable.filter(x=>['UI/UX Design','Graphic Design','Brand Identity','Print & Stationery','Packaging Design'].includes(x.category)).slice(0,20);
  const makeCard=x=>`<a class="marquee-item" href="#work"><img loading="lazy" decoding="async" src="${safe(x.pages[0])}" alt="${safe(x.name||x.category||'Selected design')}"><span>${safe(x.category||'Selected work')}</span></a>`;
  const split=Math.ceil(picks.length/2);const a=picks.slice(0,split).map(makeCard).join('');const b=picks.slice(split).map(makeCard).join('');
  const one=$('#marquee-one'),two=$('#marquee-two');if(one)one.innerHTML=a+a;if(two)two.innerHTML=b+b;
 }catch(error){console.error(error);if(grid)grid.innerHTML='<p class="loading">The project archive could not be loaded. Please refresh in a moment.</p>';}

 // Scroll vertically to move the career timeline horizontally; normal page flow resumes afterwards.
 const experience=$('.experience'), horizontal=$('.experience-horizontal'), pin=$('.experience-pin'), track=$('.career-track');
 let travel=0, frame=0;
 const measureCareer=()=>{
   if(!experience||!horizontal||!pin||!track)return;
   travel=Math.max(0,track.scrollWidth-window.innerWidth+24);
   horizontal.style.height=(window.innerHeight+travel)+'px';
   updateCareer();
 };
 const updateCareer=()=>{
   if(!experience||!horizontal||!track)return;
   const rect=horizontal.getBoundingClientRect();
   const distance=Math.max(1,horizontal.offsetHeight-window.innerHeight);
   const progress=Math.min(1,Math.max(0,-rect.top/distance));
   track.style.transform='translate3d('+(-travel*progress)+'px,0,0)';
 };
 const onCareerScroll=()=>{if(!frame){frame=requestAnimationFrame(()=>{updateCareer();frame=0;});}};
 if(experience&&horizontal&&track){
   measureCareer();
   window.addEventListener('resize',measureCareer,{passive:true});
   window.addEventListener('scroll',onCareerScroll,{passive:true});
   if('ResizeObserver' in window){new ResizeObserver(measureCareer).observe(track);}
 }


 // Rotate one client review at a time; also allow manual navigation.
 const testimonialStage=$('.testimonial-stage');
 if(testimonialStage){
   const reviews=[...testimonialStage.querySelectorAll('.testimonial-card')];
   const counter=$('.testimonial-counter');
   const previous=$('.testimonial-prev');
   const next=$('.testimonial-next');
   let activeReview=Math.max(0,reviews.findIndex(review=>review.classList.contains('is-active')));
   let rotationTimer;
   const showReview=(index)=>{
     if(!reviews.length)return;
     reviews[activeReview]?.classList.remove('is-active');
     reviews[activeReview]?.setAttribute('aria-hidden','true');
     activeReview=(index+reviews.length)%reviews.length;
     reviews[activeReview].classList.add('is-active');
     reviews[activeReview].setAttribute('aria-hidden','false');
     if(counter)counter.textContent=String(activeReview+1).padStart(2,'0')+' / '+String(reviews.length).padStart(2,'0');
   };
   const restartRotation=()=>{
     window.clearInterval(rotationTimer);
     if(reviews.length>1)rotationTimer=window.setInterval(()=>{
       if(!document.hidden)showReview(activeReview+1);
     },15000);
   };
   previous?.addEventListener('click',()=>{showReview(activeReview-1);restartRotation();});
   next?.addEventListener('click',()=>{showReview(activeReview+1);restartRotation();});
   if(reviews.length>1)restartRotation();
 }

 
 // Site-wide scroll reveals: headings, copy, cards and controls enter as they reach view.
 const motionTargets=[
   '.hero-meta','.hero .eyebrow','.hero h1','.hero-bottom p','.hero-bottom .text-link','.hero-index',
   '.section-kicker','.intro-grid h2','.intro-copy > *','.skills-marquee-heading',
   '.experience-heading > *','.experience-scroll-note','.career-card',
   '.marquee-heading > *','.marquee-item','.work-heading > *','.project-list-item',
   '.testimonial-intro > *','.testimonial-stage .testimonial-card','.testimonial-footer',
   '.contact > .eyebrow','.contact-link','.contact-bottom > *',
   '.detail > *','.story .row > *','.project-gallery > *',
   '.collection .section-head > *','.collection .work-row','.section .work-row',
   'main > .section > *'
 ].join(',');
 const motionNodes=[...document.querySelectorAll(motionTargets)];
 const uniqueMotionNodes=[...new Set(motionNodes)].filter(node=>!node.closest('.site-loader'));
 uniqueMotionNodes.forEach((node,index)=>{
   node.setAttribute('data-motion-reveal','');
   const siblings=[...node.parentElement.children].filter(item=>item.matches('[data-motion-reveal]'));
   node.style.setProperty('--motion-delay',Math.min(siblings.length-1,5)*85+'ms');
 });
 if('IntersectionObserver' in window){
   const motionObserver=new IntersectionObserver(entries=>{
     entries.forEach(entry=>{
       if(entry.isIntersecting){
         entry.target.classList.add('motion-visible');
         motionObserver.unobserve(entry.target);
       }
     });
   },{threshold:.12,rootMargin:'0px 0px -36px 0px'});
   uniqueMotionNodes.forEach(node=>motionObserver.observe(node));
 }else{
   uniqueMotionNodes.forEach(node=>node.classList.add('motion-visible'));
 }


 
 // Loki Green Theme — official embedded track, started only after the visitor clicks.
 const scoreButton=document.querySelector('.noir-audio-toggle');
 if(scoreButton){
   const hero=document.querySelector('.noir-hero');
   let musicPanel=null;
   const videoId='yV_76cm2BWU';
   const setState=active=>{
     scoreButton.setAttribute('aria-pressed',String(active));
     scoreButton.setAttribute('aria-label',active?'Stop Loki Green Theme':'Play Loki Green Theme');
     scoreButton.title=active?'Stop Loki Green Theme':'Play Loki Green Theme';
   };
   const stopTheme=()=>{
     if(musicPanel){
       const frame=musicPanel.querySelector('iframe');
       if(frame)frame.src='about:blank';
       musicPanel.remove();
       musicPanel=null;
     }
     setState(false);
   };
   const playTheme=()=>{
     if(!hero)return;
     musicPanel=document.createElement('div');
     musicPanel.className='noir-audio-player';
     musicPanel.setAttribute('role','region');
     musicPanel.setAttribute('aria-label','Loki Green Theme music player');
     const heading=document.createElement('div');
     heading.className='noir-audio-player-heading';
     const copy=document.createElement('div');
     copy.className='noir-audio-player-copy';
     const title=document.createElement('strong');
     title.textContent='Loki Green Theme';
     const artist=document.createElement('span');
     artist.textContent='Natalie Holt · Official audio';
     copy.append(title,artist);
     const close=document.createElement('button');
     close.type='button';
     close.className='noir-audio-player-close';
     close.setAttribute('aria-label','Stop and close Loki theme player');
     close.textContent='×';
     close.addEventListener('click',stopTheme);
     heading.append(copy,close);
     const frame=document.createElement('iframe');
     frame.src='https://www.youtube-nocookie.com/embed/'+videoId+'?autoplay=1&playsinline=1&controls=1&rel=0&modestbranding=1';
     frame.title='Loki Green Theme by Natalie Holt — official audio';
     frame.loading='eager';
     frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
     frame.referrerPolicy='strict-origin-when-cross-origin';
     frame.allowFullscreen=true;
     const fallback=document.createElement('a');
     fallback.href='https://www.youtube.com/watch?v='+videoId;
     fallback.target='_blank';
     fallback.rel='noopener noreferrer';
     fallback.textContent='Open track on YouTube ↗';
     musicPanel.append(heading,frame,fallback);
     hero.appendChild(musicPanel);
     setState(true);
   };
   scoreButton.addEventListener('click',()=>{
     if(musicPanel)stopTheme();
     else playTheme();
   });
   window.addEventListener('pagehide',stopTheme,{once:true});
   setState(false);
 }


})();