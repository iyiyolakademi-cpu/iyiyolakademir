(() => {
  const $ = id => document.getElementById(id);
  const modes = [
    {name:['Rahatlama','Unwind'],purpose:['Kısa bir mola için nefes verişini yavaşlat.','Slow your exhale during a short break.'],pattern:[4,0,6,0],icon:'M2 14q4-8 9-2t11-2 M3 18q5-6 9-2t9-1'},
    {name:['Odaklanma','Focus'],purpose:['Bir işe başlamadan önce dikkatini dört eşit aşamaya ver.','Bring your attention to four equal phases before starting a task.'],pattern:[4,4,4,4],icon:'M5 9V5h4m6 0h4v4m0 6v4h-4m-6 0H5v-4 M10 12h4'},
    {name:['Uyku öncesi','Wind down'],purpose:['Günü kapatırken uzun nefes aralıklarıyla sakin bir ritim izle.','Follow a slow rhythm with longer phases as you wind down.'],pattern:[4,7,8,0],icon:'M18 16A8 8 0 0 1 9 5a8 8 0 1 0 9 11Z'},
    {name:['Kendi ritmin','Your rhythm'],purpose:['Nefes alma, verme ve bekleme sürelerini kendine göre ayarla.','Choose how long to inhale, exhale and pause.'],pattern:[4,0,6,0],icon:'M3 8h5m4 0h9M3 16h10m4 0h4 M8 5v6m8 2v6'}
  ];
  const phases=[['Nefes al','Inhale'],['Tut','Hold'],['Nefes ver','Exhale'],['Bekle','Rest']];
  const translations=[...document.querySelectorAll('[data-copy]')].map(el=>[el,el.textContent]);
  let lang='tr', mode=0, seconds=180, screen='library', run=null, timer=0, sea, audible=true, saved=false;
  const en=()=>lang==='en', t=pair=>pair[en()?1:0], custom=[4,0,6,0];
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  function language(){
    try{lang=localStorage.getItem('iya-language')||(/^en/i.test(navigator.language)?'en':'tr')}catch{}
    document.documentElement.lang=lang;
    translations.forEach(([el,tr])=>el.textContent=en()?el.dataset.copy:tr);
    labels();
  }
  function labels(){
    const chosen=modes[mode];
    $('modes').replaceChildren(...modes.slice(0,3).map((m,i)=>{
      const b=document.createElement('button');b.className='choice';b.dataset.mode=String(i);
      b.innerHTML='<span class="symbol" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="'+m.icon+'"/></svg></span><span><strong></strong><small></small></span><span class="arrow" aria-hidden="true">›</span>';
      b.querySelector('strong').textContent=t([['Sakinleş','Relax'],['Odaklan','Focus'],['Uykuya hazırlan','Wind down']][i]);b.querySelector('small').textContent=t(m.purpose)+' · '+[3,4,5][i]+(en()?' min':' dk');
      b.onclick=()=>{mode=i;seconds=[180,240,300][i];show('setup')};return b;
    }));
    $('title').textContent=$('mode').textContent=t(chosen.name);$('purpose').textContent=t(chosen.purpose);
    $('custom').hidden=mode!==3;$('custom').disabled=mode!==3;
    [...$('custom').querySelectorAll('label span')].forEach((el,i)=>el.textContent=t(phases[i]));
    $('rhythm').hidden=mode===3;
    $('rhythm').textContent=chosen.pattern.map((v,i)=>v?t(phases[i])+' '+v+(en()?' s':' sn'):'').filter(Boolean).join(' · ');
    [...$('durations').children].forEach(b=>{b.textContent=Number(b.value)/60+(en()?' min':' dk');b.setAttribute('aria-pressed',String(Number(b.value)===seconds))});
    $('progress').setAttribute('aria-label',en()?'Session progress':'Seans ilerlemesi');
    if(screen==='done')$('summary').textContent=t(chosen.name)+' · '+seconds+(en()?' sec. ':' sn. ')+(saved?t(['Seansın istatistiklere eklendi.','Your session was added to statistics.']):t(['Seans tamamlandı. Bu tarayıcıda kayıt yapılamadı.','Session complete. This browser could not save it.']));
    if(run)draw();
  }
  function show(next){
    screen=next;
    for(const id of ['library','setup','player','done'])$(id).hidden=id!==next;
    window.frameElement?.toggleAttribute('data-immersive',next==='player');
    labels();window.scrollTo(0,0);
    const focus={library:'.choice',setup:'.back',player:'#pause',done:'#metrics'}[next];$(next).querySelector(focus)?.focus({preventScroll:true});
  }
  function stop(){cancelAnimationFrame(timer);sound(false);run=null;}
  function complete(){
    stop();saved=false;
    try{
      const items=JSON.parse(localStorage.getItem('iya-breath-v1')||'[]');
      items.push({date:new Date().toISOString(),seconds,mode});
      localStorage.setItem('iya-breath-v1',JSON.stringify(items));saved=true;
    }catch{}
    show('done');
  }
  function draw(){
    if(!run)return;
    const elapsed=run.elapsed+(run.paused?0:(performance.now()-run.since)/1000);
    if(elapsed>=seconds){complete();return;}
    let pos=elapsed%run.cycle,i=0;
    while(i<3&&pos>=run.pattern[i])pos-=run.pattern[i++];
    const fraction=run.pattern[i]>0?pos/run.pattern[i]:0, left=Math.ceil(seconds-elapsed);
    const scale=[.86+.38*fraction,1.24,1.24-.38*fraction,.86][i];
    $('orb').style.transform='scale('+(reduced.matches?1:scale)+')';
    const mascot=$('breath-mascot');if(mascot){const breath=(scale-.86)/.38;mascot.style.transform=reduced.matches?'none':'scale('+(1+.06*breath)+','+(1+.10*breath)+')';const body=mascot.querySelector('.pingo-body');if(body)body.style.transform=reduced.matches?'none':'scale('+(1+.035*breath)+','+(1+.025*breath)+')';const beak=mascot.querySelector('.pingo-beak');if(beak)beak.style.transform=reduced.matches?'none':'scaleY('+(i===2?1+.18*(1-fraction):1)+')';}
    const phase=run.paused?t(['Duraklatıldı','Paused']):t(phases[i]);if($('phase').textContent!==phase)$('phase').textContent=phase;
    $('count').textContent=run.paused?'':Math.ceil(run.pattern[i]-pos);
    $('clock').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');
    $('progress').value=elapsed/seconds*100;$('pause').textContent=run.paused?t(['Devam et','Resume']):t(['Duraklat','Pause']);
    if(!run.paused&&run.last!==i){if($('haptic').checked)navigator.vibrate?.(20);run.last=i;}
  }
  function tick(){draw();if(run&&!run.paused)timer=requestAnimationFrame(tick);}
  function pause(){if(!run||run.paused)return;run.elapsed+=(performance.now()-run.since)/1000;run.paused=true;cancelAnimationFrame(timer);sound(false);draw();}
function sound(play){
 if(!play){if(sea){sea.close().catch(()=>{});sea=null}return}
 try{
  const Audio=window.AudioContext||window.webkitAudioContext;
  if(!audible||!Audio||sea)return;
  sea=new Audio();
  const noise=sea.createBuffer(1,sea.sampleRate*3,sea.sampleRate);
  const samples=noise.getChannelData(0);
  for(let i=0;i<samples.length;i++) samples[i]=Math.random()*2-1;
  const surf=sea.createBufferSource(), filter=sea.createBiquadFilter(), volume=sea.createGain();
  surf.buffer=noise;surf.loop=true;filter.type='lowpass';filter.frequency.value=730;
  volume.gain.setValueAtTime(0,sea.currentTime);volume.gain.linearRampToValueAtTime(.13,sea.currentTime+1.3);
  const tide=sea.createOscillator(), depth=sea.createGain();tide.frequency.value=.13;depth.gain.value=.045;
  tide.connect(depth).connect(volume.gain);surf.connect(filter).connect(volume).connect(sea.destination);
  tide.start();surf.start();sea.resume().catch(()=>{});
 }catch(e){sound(false)}
}
  phases.forEach((pair,i)=>{
    const label=document.createElement('label'),span=document.createElement('span'),input=document.createElement('input');
    input.type='number';input.required=true;input.min=i%2?'0':'1';input.max=i===2?'10':'8';input.value=custom[i];
    input.oninput=()=>custom[i]=input.valueAsNumber;label.append(span,input);$('custom').append(label);
  });
  for(const value of [180,240,300]){
    const b=document.createElement('button');b.type='button';b.value=value;b.onclick=()=>{seconds=value;labels()};$('durations').append(b);
  }
  $('options').onsubmit=e=>{
    e.preventDefault();if(run)return;
    const pattern=mode===3?[...custom]:modes[mode].pattern;
    if(!pattern.every((n,i)=>Number.isFinite(n)&&n>=(i%2?0:1)))return;
    audible=$('audio').checked;run={pattern,cycle:pattern.reduce((sum,n)=>sum+n,0),since:performance.now(),elapsed:0,paused:false,last:-1};
    sound(true);show('player');tick();
  };
  document.querySelectorAll('[data-back]').forEach(b=>b.onclick=()=>show('library'));
  $('pause').onclick=()=>{if(!run)return;if(!run.paused){pause();return}run.since=performance.now();run.paused=false;sound(true);tick()};
  $('exit').onclick=()=>{stop();show('setup')};
  $('metrics').onclick=()=>{if(window.parent!==window)parent.location.hash='istatistikler';else location.href='./index.html#istatistikler'};
  function leave(){if(run){stop();show('setup')}}
  window.addEventListener('iya-breath-hide',leave);
  window.addEventListener('pagehide',leave);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  window.addEventListener('keydown',e=>{if(e.key==='Escape'&&run)$('exit').click()});
  window.addEventListener('iya-language-change',language);
  language();
})();
