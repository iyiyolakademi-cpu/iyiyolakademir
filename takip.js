(() => {
  const $ = id => document.getElementById(id);
  const weightsKey = 'iya-weight-v1';
  let lang;
  const t = (tr,en) => lang === 'en' ? en : tr;
  const localDay = d => [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
  const dateLabel = day => new Date(day+'T12:00:00').toLocaleDateString(lang,{day:'numeric',month:'short',year:'numeric'});
  function read(key,fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  }
  const labels = [...document.querySelectorAll('[data-label]')].map(el=>[el,el.textContent]);
  function save(day, kg) {
    const values = read(weightsKey,{});
    if (kg === null) delete values[day];
    else values[day] = kg;
    try {
      localStorage.setItem(weightsKey, JSON.stringify(values));
      $('message').textContent = kg === null ? t('Ölçüm silindi.','Measurement removed.') : t('Ölçüm kaydedildi.','Measurement saved.');
      render();
      if(kg!==null)window.dispatchEvent(new CustomEvent('iya-weight-saved',{detail:{day,kg}}));
      if(kg!==null&&!matchMedia('(prefers-reduced-motion:reduce)').matches) $('latest').animate([{opacity:.45,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:320});
    } catch { $('message').textContent=t('Ölçüm saklanamadı.','Could not save changes.'); }
  }
  let period = $('measurement') ? 1 : 0;
  const periods = [['Günlük','Day'],['Haftalık','Week'],['Aylık','Month'],['Yıllık','Year'],['Tüm zamanlar','All time']];
  function el(tag, text, cls) {
    const node = document.createElement(tag);
    if(text !== undefined) node.textContent = text;
    if(cls) node.className = cls;
    return node;
  }
  function svgNode(tag,attrs) {
    const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
    for(const [k,v] of Object.entries(attrs)) node.setAttribute(k,v);
    return node;
  }
  const dayNumber = key => Date.parse(key+'T00:00:00Z')/86400000;
  function formatNumber(n) {return n.toLocaleString(lang,{maximumFractionDigits:1});}
  function duration(seconds) {
    const minutes=Math.floor(seconds/60), remainder=seconds%60;
    return [minutes ? minutes+t(' dk',' min') : '',remainder || !minutes ? remainder+t(' sn',' sec') : ''].filter(Boolean).join(' ');
  }
  function chartCard(title,value) {
    const card=el('section',undefined,'chart-card');
    card.append(el('h3',title),el('strong',value,'chart-value'));
    $('charts').append(card);
    return card;
  }
  function drawBars(title,values,labels,format) {
    const card=chartCard(title,format(values.reduce((a,b)=>a+b,0)));
    const max=Math.max(1,...values), plot=el('div',undefined,'bars readable-bars'), scale=el('div',undefined,'chart-scale');
    scale.append(el('span',format(max)),el('span',format(0)));
    const wrap=el('div',undefined,'chart-plot');wrap.append(scale,plot);
    const detail=el('p',t('Bir sütuna dokunarak ayrıntıyı gör.','Select a bar to see details.'),'chart-detail');detail.setAttribute('aria-live','polite');
    values.forEach((value,i)=>{
      const column=el('button',undefined,'column'),fill=el('i');column.type='button';
      column.title=labels[i]+' · '+format(value);column.setAttribute('aria-label',column.title);column.setAttribute('aria-pressed','false');
      fill.style.height=(value/max*100)+'%';column.append(fill);plot.append(column);
      column.onclick=()=>{plot.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===column)));detail.textContent=column.title;};
    });
    const axis=el('div',undefined,'axis');axis.append(el('small',labels[0]),el('small',labels.length>1?labels.at(-1):''));
    card.append(wrap,axis,detail);
    if(!values.some(v=>v>0))detail.textContent=t('Bu dönemde kayıt yok.','No records in this period.');
  }
  function weightGraph(entries,start,end) {
    const newest=entries[0],oldest=entries.at(-1);
    const card=chartCard(t('Son kilo ölçümü','Latest weight'),newest?formatNumber(newest[1])+' kg':'—');
    if(!newest){card.append(el('p',t('Bu dönemde kilo ölçümü yok.','No weight measurements in this period.'),'muted'));return;}
    const delta=newest[1]-oldest[1];
    const details=el('div',undefined,'weight-metrics');
    for(const [name,value] of [[t('Ölçüm','Measurements'),entries.length],[t('Ortalama','Average'),formatNumber(entries.reduce((n,e)=>n+e[1],0)/entries.length)+' kg'],[t('Değişim','Change'),entries.length<2?'—':(delta>0?'+':'')+formatNumber(delta)+' kg']]){
      const m=el('div');m.append(el('small',name),el('b',value));details.append(m);
    }
    card.append(details);
    const weights=entries.map(e=>e[1]),min=Math.min(...weights),max=Math.max(...weights),pad=Math.max(.5,(max-min)*.12),lo=Math.max(0,min-pad),hi=max+pad;
    const graph=svgNode('svg',{viewBox:'0 0 340 130',role:'img','aria-label':t('Kilo değişimi, kilogram','Weight trend, kilograms')});
    const span=dayNumber(end)-dayNumber(start), points=entries.slice().reverse().map(([day,kg])=>[span?48+280*(dayNumber(day)-dayNumber(start))/span:188,112-94*(kg-lo)/(hi-lo)]);
    for(let i=0;i<3;i++){const y=18+i*47,v=hi-i*(hi-lo)/2;graph.append(svgNode('line',{x1:47,x2:330,y1:y,y2:y,stroke:'currentColor','stroke-opacity':'.15','stroke-dasharray':'3 4'}));const label=svgNode('text',{x:2,y:y+4,'font-size':10,fill:'currentColor'});label.textContent=formatNumber(v);graph.append(label)}
    graph.append(svgNode('polyline',{points:points.map(p=>p.join(',')).join(' '),fill:'none',stroke:'#1679d3','stroke-width':2.3,'stroke-linejoin':'round'}));
    for(const [i,[x,y]] of points.entries()){const dot=svgNode('circle',{cx:x,cy:y,r:points.length>60?1.4:3,fill:'#075ba8'});const caption=svgNode('title',{}),[day,kg]=entries[entries.length-1-i];caption.textContent=dateLabel(day)+' · '+formatNumber(kg)+' kg';dot.append(caption);graph.append(dot)}
    const axis=el('div',undefined,'axis');axis.append(el('small',dateLabel(start)),el('small',start===end?'':dateLabel(end)));
    const more=el('details',undefined,'chart-data');more.append(el('summary',t('Ölçüm değerleri','Measurement values')));const list=el('ul');entries.forEach(([day,kg])=>{const row=el('li');row.append(el('span',dateLabel(day)),el('strong',formatNumber(kg)+' kg'));list.append(row)});more.append(list);card.append(graph,axis,more);
  }
  function renderInsights(today,entries) {
    const weightOnly=!!$('measurement');
    const water=weightOnly?{}:read('iya-water-v1',{}).days||{};
    const sessions=weightOnly?[]:read('iya-breath-v1',[]);
    const dayOfSession=e=>localDay(new Date(e.date));
    const dates=[...Object.keys(water),...sessions.map(dayOfSession),...entries.map(e=>e[0]),today].filter(d=>/^\d{4}-\d\d-\d\d$/.test(d)&&d<=today).sort();
    const now=new Date(today+'T12:00:00'), week=new Date(now);week.setDate(week.getDate()-6);
    const start=[today,localDay(week),today.slice(0,7)+'-01',today.slice(0,4)+'-01-01',dates[0]][period];
    $('range').textContent=start===today?dateLabel(today):dateLabel(start)+' – '+dateLabel(today);
    const holder=$('periods');holder.style.setProperty('--selected',period);holder.setAttribute('aria-label',t('Dönem','Period'));
    if(!holder.children.length) periods.forEach((pair,i)=>{
      const btn=el('button');btn.type='button';btn.onclick=()=>{period=i;render()};holder.append(btn);
    });
    [...holder.children].forEach((b,i)=>{b.textContent=t(...periods[i]);b.setAttribute('aria-pressed',String(i===period));});
    $('charts').replaceChildren();
    const selected=entries.filter(([d])=>d>=start&&d<=today);
    if(!weightOnly){
      $('today').textContent=dateLabel(today);
      const span=dayNumber(today)-dayNumber(start)+1;
      const wholeYear=period===3, hours=period===0, width=period===4?Math.ceil(span/12):1;
      const count=hours?6:wholeYear?now.getMonth()+1:Math.ceil(span/width);
      const labels=Array.from({length:count},(_,i)=>{
        if(hours)return String(i*4).padStart(2,'0')+':00–'+String(i*4+3).padStart(2,'0')+':59';
        if(wholeYear)return new Date(now.getFullYear(),i,1).toLocaleDateString(lang,{month:'short'});
        const d=new Date(start+'T12:00:00');d.setDate(d.getDate()+i*width);
        const last=new Date(d);last.setDate(last.getDate()+width-1);
        return dateLabel(localDay(d))+(width>1?' – '+dateLabel(localDay(last)>today?today:localDay(last)):'');
      });
      const bucket=(day,time)=>hours?Math.floor(new Date(time).getHours()/4):wholeYear?Number(day.slice(5,7))-1:Math.floor((dayNumber(day)-dayNumber(start))/width);
      const ml=Array(count).fill(0), breath=Array(count).fill(0), seconds=Array(count).fill(0);
      for(const [day,drinks] of Object.entries(water)) if(day>=start&&day<=today) for(const drink of drinks){
        const i=bucket(day,drink.time||day+'T12:00:00');ml[i]+=Number(drink.ml)||0;
      }
      for(const session of sessions){const day=dayOfSession(session);if(day<start||day>today)continue;const i=bucket(day,session.date);breath[i]++;seconds[i]+=Number(session.seconds)||0;}
      drawBars(t('İçilen su','Water intake'),ml,labels,n=>formatNumber(n)+' ml');
      drawBars(t('Tamamlanan nefes seansı','Completed breathing sessions'),breath,labels,formatNumber);
      drawBars(t('Nefes egzersizi süresi','Breathing time'),seconds,labels,duration);
    }
    weightGraph(selected,start,today);
  }
  function render() {
    try {lang=localStorage.getItem('iya-language');} catch {}
    lang=lang || (/^en/i.test(navigator.language)?'en':'tr');
    document.documentElement.lang=lang;
    labels.forEach(([el,tr])=>el.textContent=t(tr,el.dataset.label));
    const today=localDay(new Date());
    const entries=Object.entries(read(weightsKey,{})).filter(([d,n])=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(n)&&n>0).sort(([a],[b])=>b.localeCompare(a));
    const latest=entries[0];
    renderInsights(today,entries);
    if (!$('measurement')) return;
    if(document.querySelector('.needle')) document.querySelector('.needle').style.transform='rotate('+(latest ? (latest[1]%10-5)*12 : -60)+'deg)';
    document.querySelectorAll('[data-step]').forEach(b=>{
      const up=b.dataset.step==='1';b.setAttribute('aria-label',up?t('0,1 kg artır','Increase by 0.1 kg'):t('0,1 kg azalt','Decrease by 0.1 kg'));
      b.onclick=()=>{const input=$('kg');if(!input.value && !latest){input.focus();return;}
        const base=input.valueAsNumber||latest?.[1]||0;input.value=Math.max(.1,Math.round(base*10+Number(b.dataset.step))/10);};
    });
    $('date').max=today;
    if(!$('date').value) $('date').value=today;
    if($('date-display')) $('date-display').textContent=dateLabel($('date').value);
    if($('date-today')) $('date-today').onclick=()=>{$('date').value=today;$('date-display').textContent=dateLabel(today)};
    $('date').onchange=()=>{if($('date-display')&&$('date').value)$('date-display').textContent=dateLabel($('date').value)};
    $('latest').textContent=latest ? latest[1].toLocaleString(lang)+' kg' : '— kg';
    $('last-date').textContent=latest ? dateLabel(latest[0]) : t('İlk ölçümünü ekle.','Add your first measurement.');
    const list=$('history');list.replaceChildren();if(!entries.length)list.append(el('li',t('Henüz ölçüm yok.','No measurements yet.'),'muted'));
    for(const [day,value] of entries){
      const row=document.createElement('li'), date=document.createElement('span'), number=document.createElement('strong'), remove=document.createElement('button');
      date.textContent=dateLabel(day);number.textContent=value.toLocaleString(lang)+' kg';remove.textContent=t('Sil','Delete');
      remove.setAttribute('aria-label',date.textContent+' · '+remove.textContent);remove.onclick=()=>save(day,null);
      row.append(date,number,remove);list.append(row);
    }
  }
  $('measurement')?.addEventListener('submit',event=>{
    event.preventDefault();
    if(event.target.reportValidity()&&Number.isFinite($('kg').valueAsNumber)&&$('kg').valueAsNumber>0) save($('date').value,$('kg').valueAsNumber);
  });
  for(const event of ['iya-language-change','iya-page-refresh','storage','pageshow']) window.addEventListener(event,render);
  render();
})();
