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


 
 // Original Loki-inspired orchestral background score.
// The first user tap starts audio immediately; the score is sequenced in the live AudioContext.
 const scoreButton=document.querySelector('.noir-audio-toggle');
 if(scoreButton){
   const AudioContextClass=window.AudioContext||window.webkitAudioContext;
   const LOOP_SECONDS=72;
   let audioContext=null,voiceBus=null,scheduler=null,timelineStart=0;
   let scoreEvents=[],eventIndex=0;

   const setButtonState=playing=>{
     scoreButton.setAttribute('aria-pressed',String(playing));
     scoreButton.setAttribute('aria-label',playing?'Turn background music off':'Turn background music on');
     scoreButton.title=playing?'Turn background music off':'Turn background music on';
   };
   const hz=midi=>440*Math.pow(2,(midi-69)/12);

   function buildScore(){
     if(scoreEvents.length)return;
     const beat=.75,bar=3;
     const chords=[
       [50,53,57],[46,50,53],[41,45,48],[48,52,55],
       [50,53,57],[48,52,55],[46,50,53],[45,49,52],
       [43,46,50],[50,53,57],[46,50,53],[45,49,52],
       [50,53,57],[46,50,53],[41,45,48],[45,49,52],
       [43,46,50],[46,50,53],[48,52,55],[45,49,52],
       [50,53,57],[48,52,55],[46,50,53],[50,53,57]
     ];
     const add=(time,pitch,duration,wave,volume,cutoff,attack,release,detune=0)=>{
       scoreEvents.push({time,pitch,duration,wave,volume,cutoff,attack,release,detune});
     };
     for(let b=0;b<chords.length;b++){
       const t=b*bar,ch=chords[b];
       ch.forEach((note,j)=>{
         add(t+j*.012,note+12,2.85,'sawtooth',.052,980,.62,.78,-4);
         add(t+j*.012,note+24,2.82,'triangle',.019,1750,.72,.72,5);
         if(j===0)add(t,note-12,2.8,'sine',.085,230,.35,.62,0);
       });
       const pattern=[0,1,2,1,0,1,2,1];
       pattern.forEach((degree,k)=>{
         const when=t+k*(beat/2);
         const pitch=ch[degree]+12+((k===2||k===6)?12:0);
         add(when,pitch,.22,'triangle',.047,3900,.012,.48,(k%2?4:-4));
       });
       if(b%2===0){
         [2,1,0,1].forEach((degree,k)=>{
           add(t+.18+k*.68,ch[degree]+24,.24,'sine',.035,5200,.009,.43,0);
         });
       }
       if(b%2===0)add(t,ch[0]-24,1.15,'sine',.055,145,.22,.62,0);
     }

     // A new five-note theme: curious, stately and slightly mischievous.
     const phrase=[
       [0,74,.72],[1,77,.58],[2,81,.9],[3.35,79,.55],
       [4,77,.72],[5,76,.58],[6,74,1.05],[7.55,69,.65],
       [8,74,.72],[9,77,.58],[10,84,.9],[11.35,81,.55],
       [12,79,.72],[13,77,.58],[14,76,1.05],[15.55,74,.65],
       [16,77,.72],[17,81,.58],[18,84,.9],[19.35,82,.55],
       [20,81,.72],[21,79,.58],[22,77,1.05],[23.55,76,.65],
       [24,74,.72],[25,77,.58],[26,81,.9],[27.35,79,.55],
       [28,77,.72],[29,76,.58],[30,74,1.05],[31.55,69,.65]
     ];
     [0,32,64].forEach((section,index)=>{
       phrase.forEach(([position,pitch,duration])=>{
         const time=(section+position)*beat;
         const note=pitch+(index===2?-2:0);
         add(time,note,duration,'sawtooth',.058,1280,.18,.42,-3);
         add(time,note+12,duration*.82,'sine',.023,2150,.2,.42,3);
       });
     });

     // A restrained French-horn-like counter-line enters in the second movement.
     const counter=[
       [32,69,1.35],[34,74,1.0],[36,77,1.5],[38,76,1.0],
       [40,74,1.35],[42,72,1.0],[44,69,1.7],[48,72,1.2],
       [50,77,1.2],[52,81,1.5],[54,79,1.2],[56,77,1.6],
       [58,76,1.2],[60,74,1.8],[64,69,1.2],[66,74,1.2],
       [68,77,1.4],[70,74,1.5],[72,72,1.2],[74,76,1.2],
       [76,79,1.5],[78,77,1.2],[80,76,1.6],[82,74,1.6],
       [84,72,1.2],[86,74,1.2],[88,77,1.5],[90,76,1.2],
       [92,74,1.7]
     ];
     counter.forEach(([position,pitch,duration])=>{
       const time=position*beat;
       if(time<LOOP_SECONDS){
         add(time,pitch,duration,'triangle',.045,1050,.35,.65,0);
         add(time,pitch-12,duration,'sine',.025,380,.42,.72,0);
       }
     });
     scoreEvents.sort((a,b)=>a.time-b.time);
   }

   function createAudioGraph(){
     if(audioContext)return;
     audioContext=new AudioContextClass();
     const sampleRate=audioContext.sampleRate;
     voiceBus=audioContext.createGain();
     voiceBus.gain.value=.88;
     const dry=audioContext.createGain();dry.gain.value=.82;
     const wet=audioContext.createGain();wet.gain.value=.27;
     const reverb=audioContext.createConvolver();
     const impulseLength=Math.floor(sampleRate*2.1);
     const impulse=audioContext.createBuffer(2,impulseLength,sampleRate);
     let seed=27183;
     const random=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646;};
     for(let channel=0;channel<2;channel++){
       const data=impulse.getChannelData(channel);
       for(let i=0;i<impulseLength;i++)data[i]=(random()*2-1)*Math.pow(1-i/impulseLength,2.8);
     }
     reverb.buffer=impulse;
     const compressor=audioContext.createDynamicsCompressor();
     compressor.threshold.value=-19;
     compressor.knee.value=22;
     compressor.ratio.value=3.4;
     compressor.attack.value=.018;
     compressor.release.value=.27;
     voiceBus.connect(dry);
     voiceBus.connect(reverb);
     reverb.connect(wet);
     dry.connect(compressor);
     wet.connect(compressor);
     compressor.connect(audioContext.destination);
   }

   function playNote(note,when){
     const oscillator=audioContext.createOscillator();
     const filter=audioContext.createBiquadFilter();
     const envelope=audioContext.createGain();
     oscillator.type=note.wave;
     oscillator.frequency.setValueAtTime(hz(note.pitch),when);
     oscillator.detune.setValueAtTime(note.detune,when);
     filter.type='lowpass';
     filter.frequency.setValueAtTime(note.cutoff,when);
     filter.Q.value=.55;
     const peak=Math.max(.0001,note.volume);
     envelope.gain.setValueAtTime(.0001,when);
     envelope.gain.linearRampToValueAtTime(peak,when+note.attack);
     envelope.gain.setValueAtTime(peak*.78,when+note.duration*.78);
     envelope.gain.exponentialRampToValueAtTime(.0001,when+note.duration+note.release);
     oscillator.connect(filter);
     filter.connect(envelope);
     envelope.connect(voiceBus);
     oscillator.start(when);
     oscillator.stop(when+note.duration+note.release+.03);
   }

   function resetEventCursor(){
     eventIndex=0;
   }

   function scheduleAhead(){
     if(!audioContext||audioContext.state!=='running')return;
     const elapsed=Math.max(0,audioContext.currentTime-timelineStart);
     const horizon=elapsed+.32;
     while(eventIndex<scoreEvents.length&&scoreEvents[eventIndex].time<horizon){
       const note=scoreEvents[eventIndex++];
       const when=timelineStart+note.time;
       if(when>=audioContext.currentTime-.015)playNote(note,Math.max(audioContext.currentTime+.004,when));
     }
     // Seamlessly repeat the arrangement after its last note.
     if(eventIndex>=scoreEvents.length&&elapsed>=LOOP_SECONDS-.45){
       const carry=elapsed-LOOP_SECONDS;
       timelineStart+=LOOP_SECONDS;
       resetEventCursor();
       const newHorizon=carry+.32;
       while(eventIndex<scoreEvents.length&&scoreEvents[eventIndex].time<newHorizon){
         const note=scoreEvents[eventIndex++];
         const when=timelineStart+note.time;
         if(when>=audioContext.currentTime-.015)playNote(note,Math.max(audioContext.currentTime+.004,when));
       }
     }
   }

   async function toggleMusic(){
     if(!AudioContextClass){
       console.error('Web Audio is not supported in this browser.');
       scoreButton.title='This browser does not support background audio';
       return;
     }
     scoreButton.setAttribute('aria-busy','true');
     try{
       if(!audioContext){
         buildScore();
         createAudioGraph();
         timelineStart=audioContext.currentTime+.09;
         resetEventCursor();
         scheduleAhead();
         scheduler=window.setInterval(scheduleAhead,45);
         await audioContext.resume();
         // Some browsers suspend a context until after the first user gesture.
         if(audioContext.state!=='running')await audioContext.resume();
         setButtonState(true);
       }else if(audioContext.state==='running'){
         await audioContext.suspend();
         setButtonState(false);
       }else{
         await audioContext.resume();
         setButtonState(audioContext.state==='running');
       }
     }catch(error){
       console.error('Loki background score failed to start:',error);
       setButtonState(false);
       scoreButton.title='Music could not start. Tap to retry.';
     }finally{
       scoreButton.removeAttribute('aria-busy');
     }
   }

   scoreButton.addEventListener('click',toggleMusic);
   setButtonState(false);
   window.addEventListener('pagehide',()=>{
     if(scheduler)window.clearInterval(scheduler);
     if(audioContext&&audioContext.state!=='closed')audioContext.close();
   },{once:true});
 }


})();