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


 
 // Original Loki-inspired background score. No external player or embed.
 const scoreButton=document.querySelector('.noir-audio-toggle');
 if(scoreButton){
   const AudioContextClass=window.AudioContext||window.webkitAudioContext;
   const OfflineContextClass=window.OfflineAudioContext||window.webkitOfflineAudioContext;
   let audioContext=null,scoreBuffer=null,source=null,offset=0,startedAt=0,building=null;

   const setButtonState=(playing)=>{
     scoreButton.setAttribute('aria-pressed',String(playing));
     scoreButton.setAttribute('aria-label',playing?'Turn background music off':'Turn background music on');
     scoreButton.title=playing?'Turn background music off':'Turn background music on';
   };

   const midiHz=midi=>440*Math.pow(2,(midi-69)/12);

   async function createOriginalScore(){
     if(!OfflineContextClass) throw new Error('This browser does not support offline audio rendering.');
     const sampleRate=44100;
     const duration=72;
     const offline=new OfflineContextClass(2,Math.ceil(sampleRate*duration),sampleRate);
     const bus=offline.createGain();
     bus.gain.value=.82;
     const dry=offline.createGain(); dry.gain.value=.86;
     const convolver=offline.createConvolver();
     const wet=offline.createGain(); wet.gain.value=.24;
     const compressor=offline.createDynamicsCompressor();
     compressor.threshold.value=-18;
     compressor.knee.value=22;
     compressor.ratio.value=3;
     compressor.attack.value=.015;
     compressor.release.value=.28;
     const impulseLength=Math.floor(sampleRate*2.6);
     const impulse=offline.createBuffer(2,impulseLength,sampleRate);
     let seed=24731;
     const random=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646;};
     for(let channel=0;channel<2;channel++){
       const data=impulse.getChannelData(channel);
       for(let i=0;i<impulseLength;i++){
         const decay=Math.pow(1-i/impulseLength,2.7);
         data[i]=(random()*2-1)*decay*.34;
       }
     }
     convolver.buffer=impulse;
     bus.connect(dry); bus.connect(convolver); convolver.connect(wet);
     dry.connect(compressor); wet.connect(compressor); compressor.connect(offline.destination);

     function tone(midi,start,length,options={}){
       const attack=options.attack??.06,release=options.release??.22;
       const osc=offline.createOscillator();
       const filter=offline.createBiquadFilter();
       const amp=offline.createGain();
       osc.type=options.wave||'sine';
       osc.frequency.setValueAtTime(midiHz(midi),start);
       osc.detune.setValueAtTime(options.detune||0,start);
       filter.type='lowpass';
       filter.frequency.setValueAtTime(options.cutoff||2400,start);
       filter.Q.value=options.q||.35;
       amp.gain.setValueAtTime(.0001,start);
       amp.gain.exponentialRampToValueAtTime(Math.max(.0002,options.volume||.025),start+Math.max(.012,attack));
       amp.gain.setValueAtTime(Math.max(.0002,options.volume||.025),start+Math.max(attack+.012,length));
       amp.gain.exponentialRampToValueAtTime(.0001,start+length+release);
       osc.connect(filter); filter.connect(amp); amp.connect(bus);
       osc.start(start); osc.stop(start+length+release+.025);
     }

     const chords=[
       [50,53,57], [46,50,53], [53,57,60], [48,52,55],
       [43,46,50], [50,53,57], [45,49,52], [45,49,52]
     ];
     const bars=24,barSeconds=3;
     for(let bar=0;bar<bars;bar++){
       const start=bar*barSeconds;
       const chord=chords[bar%chords.length];
       // Warm, layered low strings with a slow cinematic swell.
       chord.forEach((note,index)=>{
         tone(note,start,3.1,{wave:'sawtooth',volume:.011,attack:.82,release:.9,cutoff:880,detune:-6});
         tone(note+12,start,3.05,{wave:'triangle',volume:.009,attack:.72,release:.8,cutoff:1450,detune:5});
         if(index===0) tone(note-12,start,2.8,{wave:'sine',volume:.035,attack:.42,release:.65,cutoff:210});
       });
       // A delicate, repeating celesta/harp arpeggio.
       const arp=[0,1,2,1,0,1,2,1];
       arp.forEach((degree,step)=>{
         const t=start+step*.375;
         const note=chord[degree]+(step===2||step===6?24:12);
         tone(note,t,.19,{wave:'sine',volume:.026,attack:.012,release:.48,cutoff:5200});
         tone(note+12,t+.008,.12,{wave:'triangle',volume:.006,attack:.008,release:.28,cutoff:6400});
       });
       // Quiet low pulses keep the cue moving without sounding like a trailer hit.
       if(bar%2===0) tone(chord[0]-12,start,1.1,{wave:'sine',volume:.052,attack:.16,release:.55,cutoff:155});
     }

     // Original five-note motif: regal, mysterious and slightly mischievous.
     const motif=[
       [0,74,1.25],[1.5,77,1.0],[3,81,1.35],[4.5,79,1.1],
       [6,77,1.15],[7.5,76,1.0],[9,74,1.7],[11.25,69,1.2],
       [12,74,1.25],[13.5,77,1.0],[15,84,1.35],[16.5,81,1.1],
       [18,79,1.15],[19.5,77,1.0],[21,76,1.5],[22.5,74,1.25]
     ];
     [0,24,48].forEach((section,sectionIndex)=>{
       motif.forEach(([beat,note,length],i)=>{
         const t=section+beat;
         const transposition=sectionIndex===1?0:(sectionIndex===2?-2:0);
         const n=note+transposition;
         tone(n,t,length,{wave:'sawtooth',volume:.012,attack:.19,release:.38,cutoff:1050,detune:-4});
         tone(n+12,t,length*.82,{wave:'sine',volume:.009,attack:.24,release:.42,cutoff:1800,detune:3});
       });
     });

     // Soft timpani-like swells at the start of each eight-bar movement.
     [0,24,48].forEach((t,index)=>{
       const osc=offline.createOscillator(),amp=offline.createGain(),filter=offline.createBiquadFilter();
       osc.type='sine';
       osc.frequency.setValueAtTime(58,t+.02);
       osc.frequency.exponentialRampToValueAtTime(39,t+1.15);
       filter.type='lowpass'; filter.frequency.value=150;
       amp.gain.setValueAtTime(.0001,t);
       amp.gain.exponentialRampToValueAtTime(index===0?.055:.044,t+.12);
       amp.gain.exponentialRampToValueAtTime(.0001,t+1.8);
       osc.connect(filter);filter.connect(amp);amp.connect(bus);
       osc.start(t);osc.stop(t+1.9);
     });

     return await offline.startRendering();
   }

   function currentOffset(){
     if(!audioContext||!scoreBuffer)return offset;
     return (offset+audioContext.currentTime-startedAt)%scoreBuffer.duration;
   }

   async function toggleBackgroundMusic(){
     if(source){
       offset=currentOffset();
       const oldSource=source;
       source=null;
       try{oldSource.stop();}catch(_){}
       setButtonState(false);
       return;
     }
     if(!AudioContextClass){
       scoreButton.title='Audio playback is not supported in this browser';
       return;
     }
     scoreButton.setAttribute('aria-busy','true');
     try{
       if(!audioContext) audioContext=new AudioContextClass();
       const resume=audioContext.resume();
       if(!scoreBuffer){
         if(!building) building=createOriginalScore();
         scoreBuffer=await building;
       }
       await resume;
       const player=audioContext.createBufferSource();
       const volume=audioContext.createGain();
       volume.gain.value=.24;
       player.buffer=scoreBuffer;
       player.loop=true;
       player.connect(volume);
       volume.connect(audioContext.destination);
       const startAt=offset%scoreBuffer.duration;
       player.onended=()=>{if(source===player){source=null;setButtonState(false);}};
       player.start(0,startAt);
       source=player;
       startedAt=audioContext.currentTime;
       setButtonState(true);
     }catch(error){
       console.error('Background music could not start:',error);
       setButtonState(false);
       scoreButton.title='Could not start the music. Tap to try again.';
     }finally{
       scoreButton.removeAttribute('aria-busy');
     }
   }

   scoreButton.addEventListener('click',toggleBackgroundMusic);
   setButtonState(false);
   window.addEventListener('pagehide',()=>{
     if(source){try{source.stop();}catch(_){} source=null;}
   },{once:true});
 }


})();