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
    } catch { $('message').textContent=t('Ölçüm saklanamadı.','Could not save changes.'); }
  }
  function metric(list,label,value) {
    const row=document.createElement('div'), name=document.createElement('dt'), number=document.createElement('dd');
    row.className='metric';name.textContent=label;number.textContent=value;row.append(name,number);list.append(row);
  }
  function renderStats(today,latest) {
    $('today').textContent=dateLabel(today);
    const days=read('iya-water-v1',{}).days || {}, sessions=read('iya-breath-v1',[]);
    for (const [id,length] of [['daily',1],['weekly',7]]) {
      const dates=new Set();
      for(let i=0;i<length;i++){const day=new Date();day.setDate(day.getDate()-i);dates.add(localDay(day));}
      let ml=0;
      for(const day of dates) for(const entry of days[day] || []) ml+=Number(entry.ml)||0;
      const finished=sessions.filter(entry=>dates.has(localDay(new Date(entry.date))));
      const seconds=finished.reduce((total,entry)=>total+(Number(entry.seconds)||0),0);
      const list=$(id);list.replaceChildren();
      metric(list,t('İçilen su','Water intake'),ml.toLocaleString(lang)+' ml');
      metric(list,t('Tamamlanan nefes seansı','Completed breathing sessions'),String(finished.length));
      metric(list,t('Nefes egzersizi süresi','Breathing time'),Math.floor(seconds/60)+t(' dk ',' min ')+seconds%60+t(' sn',' sec'));
    }
    $('weight').textContent=latest ? latest[1].toLocaleString(lang)+' kg · '+dateLabel(latest[0]) : t('Henüz ölçüm yok.','No measurements yet.');
  }
  function render() {
    try {lang=localStorage.getItem('iya-language');} catch {}
    lang=lang || (/^en/i.test(navigator.language)?'en':'tr');
    document.documentElement.lang=lang;
    labels.forEach(([el,tr])=>el.textContent=t(tr,el.dataset.label));
    const today=localDay(new Date());
    const entries=Object.entries(read(weightsKey,{})).filter(([d,n])=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(n)&&n>0).sort(([a],[b])=>b.localeCompare(a));
    const latest=entries[0];
    if (!$('measurement')) {renderStats(today,latest);return;}
    $('date').max=today;
    if(!$('date').value) $('date').value=today;
    $('latest').textContent=latest ? latest[1].toLocaleString(lang)+' kg' : '— kg';
    $('last-date').textContent=latest ? dateLabel(latest[0]) : t('İlk ölçümünü ekle.','Add your first measurement.');
    const list=$('history');list.replaceChildren();
    for(const [day,value] of entries){
      const row=document.createElement('li'), date=document.createElement('span'), number=document.createElement('strong'), remove=document.createElement('button');
      date.textContent=dateLabel(day);number.textContent=value.toLocaleString(lang)+' kg';remove.textContent=t('Sil','Delete');
      remove.setAttribute('aria-label',date.textContent+' · '+remove.textContent);remove.onclick=()=>save(day,null);
      row.append(date,number,remove);list.append(row);
    }
  }
  $('measurement')?.addEventListener('submit',event=>{
    event.preventDefault();
    if(event.target.reportValidity()) save($('date').value,$('kg').valueAsNumber);
  });
  for(const event of ['iya-language-change','iya-page-refresh','storage','pageshow']) window.addEventListener(event,render);
  render();
})();
