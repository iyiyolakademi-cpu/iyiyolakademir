(()=>{'use strict';
const style=document.createElement('style');style.id='iya-poll-style';style.textContent=`
#iya-home #iyaHomePoll{margin:20px 0 0;padding:18px;background:#faf9f6;border:1px solid #e8e5df;border-radius:22px;color:#282821;min-width:0;text-align:left}
#iya-home #iyaHomePoll[hidden]{display:none!important}
#iya-home #iyaHomePoll .ip-head{display:flex;align-items:center;gap:10px;margin-bottom:15px}
#iya-home #iyaHomePoll .ip-icon{width:42px;height:42px;border-radius:14px;background:#e6ebdf;color:#5a765c;display:grid;place-items:center;flex:none}
#iya-home #iyaHomePoll .ip-icon svg{width:23px;height:23px}
#iya-home #iyaHomePoll .ip-kicker{font-size:10px;font-weight:750;letter-spacing:1px;color:#777469;text-transform:uppercase}
#iya-home #iyaHomePoll .ip-title{font-size:16px;font-weight:750;color:#282821;line-height:1.3}
#iya-home #iyaHomePoll .ip-new{margin-left:auto;background:#edf2e8;border-radius:20px;padding:5px 9px;color:#537156;font-size:10px;font-weight:700}
#iya-home #iyaHomePoll h3{font-size:20px;letter-spacing:-.5px;line-height:1.3;margin:0 0 6px;color:#282821}
#iya-home #iyaHomePoll .ip-note{font-size:12px;color:#777469;line-height:1.5;margin:5px 0 12px}
#iya-home #iyaHomePoll .ip-options{display:grid;gap:8px}
#iya-home #iyaHomePoll .ip-option{position:relative;isolation:isolate;overflow:hidden;display:flex;align-items:center;gap:9px;width:100%;min-height:47px;border:1px solid #e7e3dc;background:#fff;color:#38382f;border-radius:13px;padding:11px 12px;font:600 13px/1.4 system-ui,sans-serif;text-align:left;box-sizing:border-box}
#iya-home #iyaHomePoll button.ip-option{cursor:pointer;transition:border-color .18s,background .18s}
#iya-home #iyaHomePoll .ip-option[aria-pressed=true],#iya-home #iyaHomePoll .ip-option.ip-own{border-color:#8cad8b;background:#f7faf4}
#iya-home #iyaHomePoll .ip-dot{display:grid;place-items:center;width:16px;height:16px;border:1.5px solid #babbb0;border-radius:50%;flex:none}
#iya-home #iyaHomePoll .ip-option[aria-pressed=true] .ip-dot:after{content:'';width:8px;height:8px;border-radius:50%;background:#709872}
#iya-home #iyaHomePoll .ip-label{flex:1;min-width:0;overflow-wrap:anywhere}
#iya-home #iyaHomePoll .ip-fill{position:absolute;inset:0 auto 0 0;background:#dce8d7;z-index:-1;border-radius:12px}
#iya-home #iyaHomePoll .ip-percent{font-variant-numeric:tabular-nums;white-space:nowrap;font-weight:750;color:#48684b}
#iya-home #iyaHomePoll .ip-submit{width:100%;border:0;border-radius:13px;min-height:46px;margin-top:12px;background:#334b39;color:white;font:700 13px system-ui,sans-serif;cursor:pointer}
#iya-home #iyaHomePoll .ip-submit:disabled{opacity:.45;cursor:default}
#iya-home #iyaHomePoll .ip-foot{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;font-size:11px;color:#777469;margin-top:12px}
#iya-home #iyaHomePoll .ip-status{font-size:12px;color:#526e54;margin:9px 0 0;line-height:1.5}
#iya-home #iyaHomePoll .ip-error{color:#a33e30}
#iya-home #iyaHomePoll button:focus-visible{outline:2px solid #537156;outline-offset:2px}
@media(max-width:360px){#iya-home #iyaHomePoll{padding:14px}#iya-home #iyaHomePoll h3{font-size:18px}}

#iya-home #iyaHomePoll{background:#f7f4ed;border-color:#eae5db;padding:18px}
#iya-home #iyaHomePoll .ip-head{position:relative;display:grid;grid-template-columns:minmax(0,1fr) 102px;align-items:center;gap:8px;margin:0 0 12px}
#iya-home #iyaHomePoll .ip-hero-copy{min-width:0}
#iya-home #iyaHomePoll .ip-kicker{font-size:10px;letter-spacing:1px;margin-bottom:6px}
#iya-home #iyaHomePoll .ip-title{font-size:clamp(21px,5.5vw,28px);letter-spacing:-.9px;line-height:1.14;font-weight:800}
#iya-home #iyaHomePoll .ip-illustration{width:100%;height:auto;display:block}
#iya-home #iyaHomePoll h3{font-size:15px;letter-spacing:-.15px;font-weight:650;margin:9px 0 12px;line-height:1.45;color:#514e43}
#iya-home #iyaHomePoll .ip-options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
#iya-home #iyaHomePoll .ip-option{min-height:120px;padding:12px 8px 11px;display:flex;flex-direction:column;justify-content:center;gap:9px;text-align:center;border-radius:17px;background:#fff;border:1px solid #e8e4db}
#iya-home #iyaHomePoll .ip-option[aria-pressed=true],#iya-home #iyaHomePoll .ip-option.ip-own{border-color:#719873;background:#f5faf2;box-shadow:inset 0 0 0 1px #719873}
#iya-home #iyaHomePoll .ip-tile-icon{width:48px;height:48px;display:grid;place-items:center;border-radius:14px;flex:none}
#iya-home #iyaHomePoll .ip-tile-icon svg{width:26px;height:26px}
#iya-home #iyaHomePoll .ip-label{width:100%;flex:none;font-size:12px;line-height:1.4;font-weight:700}
#iya-home #iyaHomePoll .ip-option .ip-dot{position:absolute;top:8px;right:8px;width:14px;height:14px;background:#fff}
#iya-home #iyaHomePoll .ip-percent{font-size:13px}
#iya-home #iyaHomePoll .ip-fill{inset:auto auto 0 0;height:5px;border-radius:0;background:#8cad86;z-index:1;transition:width .25s ease}
#iya-home #iyaHomePoll .ip-submit{border-radius:15px;background:#344b38;min-height:45px;margin-top:12px}
#iya-home #iyaHomePoll .ip-foot{font-size:11px;justify-content:space-between}
#iya-home #iyaHomePoll .ip-status{font-weight:600}
@media(max-width:350px){#iya-home #iyaHomePoll{padding:13px}#iya-home #iyaHomePoll .ip-head{grid-template-columns:minmax(0,1fr) 82px}#iya-home #iyaHomePoll .ip-title{font-size:21px}#iya-home #iyaHomePoll .ip-option{min-height:112px;padding-inline:5px}}
@media(prefers-reduced-motion:reduce){#iya-home #iyaHomePoll .ip-fill{transition:none}}
`;document.head.append(style);
let admin=false,adminRows=null;let root,poll=null,own=null,selected=null,member=false,loading=false,writing=false,stamp=0,errorText='',lastFetch=0;
const en=()=> (window.IYALanguage?.get()||document.documentElement.lang)==='en', t=(tr,enText)=>en()?enText:tr;
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n};
function mount(){const journey=document.getElementById('iyaJourney');if(!journey)return false;if(root?.isConnected)return true;root=el('section');root.id='iyaHomePoll';root.hidden=true;root.setAttribute('data-iya-no-translate','');root.setAttribute('aria-label',t('İYA Anket','IYA Poll'));journey.append(root);return true}
function tileIcon(label,i){const v=String(label).toLocaleLowerCase('tr'),icons=[
['#ede4f4','#9179a6','<path d="M12 18V5a3 3 0 0 0-5-2 3 3 0 0 0-2 4 4 4 0 0 0-1 7 4 4 0 0 0 5 5l3 2m0-3V5a3 3 0 0 1 5-2 3 3 0 0 1 2 4 4 4 0 0 1 1 7 4 4 0 0 1-5 5l-3 2M7 10l2 2m8-2-2 2"/>'],
['#e2ebdb','#6c946b','<path d="M12 21v-9m0 1C5 13 3 8 3 4c6 0 9 3 9 9Zm0-2c0-6 4-8 9-8 0 5-3 8-9 8Z"/>'],
['#f2e4cf','#ab8757','<path d="M12 7C9 4 5 4 2 5v14c4-1 7 0 10 2 3-2 6-3 10-2V5c-3-1-7-1-10 2Zm0 0v14"/>'],
['#e1e8f1','#7187a6','<path d="m2 8 10-5 10 5-10 5-10-5Zm4 2v6c3 3 9 3 12 0v-6m4-2v7"/>']];
const idx=/kişilik|personality/.test(v)?0:/gelişim|growth/.test(v)?1:/kitap|book/.test(v)?2:/eğitim|course/.test(v)?3:-1;
const money=/para kazanma|money.making|earn money/.test(v);const spec=money?['#e1e8f1','#7187a6','<rect x="3" y="6" width="18" height="12" rx="3"/><circle cx="12" cy="12" r="3"/><path d="M6 12h.01M18 12h.01"/>']:idx<0?[icons[i%4][0],icons[i%4][1],'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="m8 12 3 3 5-6"/>']:icons[idx];const n=el('span','ip-tile-icon');n.style.background=spec[0];n.style.color=spec[1];n.setAttribute('aria-hidden','true');n.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+spec[2]+'</svg>';return n}
function paint(){if(!mount())return;root.replaceChildren();root.hidden=!poll;if(!poll)return;
const closed=!poll.active||Date.parse(poll.ends_at)<=Date.now(),header=el('div','ip-head'),title=el('div','ip-hero-copy'),art=el('div','ip-illustration');
title.append(el('div','ip-kicker',closed?t('ANKET SONUÇLANDI','POLL CLOSED'):t('HAFTANIN ANKETİ','WEEKLY POLL')),el('div','ip-title',t('Sen seç, biz geliştirelim.','You choose, we improve.')));
art.setAttribute('aria-hidden','true');art.innerHTML='<svg viewBox="0 0 120 120" width="100%" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="53" fill="#e2e9da"/><g transform="rotate(-8 58 55)"><rect x="28" y="18" width="63" height="82" rx="11" fill="#b1c5aa"/><rect x="34" y="24" width="51" height="70" rx="7" fill="#fffdf7"/><rect x="44" y="15" width="30" height="16" rx="5" fill="#69856a"/><g fill="#e0e8d9"><rect x="42" y="43" width="10" height="10" rx="3"/><rect x="42" y="59" width="10" height="10" rx="3"/><rect x="42" y="75" width="10" height="10" rx="3"/></g><path d="M44 48l3 3 5-7m-8 20 3 3 5-7m-8 20 3 3 5-7" stroke="#638465" stroke-width="2" fill="none" stroke-linecap="round"/><g fill="#c2cabe"><rect x="58" y="46" width="19" height="4" rx="2"/><rect x="58" y="62" width="19" height="4" rx="2"/><rect x="58" y="78" width="19" height="4" rx="2"/></g></g><circle cx="91" cy="88" r="16" fill="#779879"/><path d="m83 88 5 5 10-12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
header.append(title,art);root.append(header,el('h3',null,en()&&poll.question_en?poll.question_en:poll.question));
const options=en()&&Array.isArray(poll.options_en)?poll.options_en:poll.options,counts=poll.counts||[],total=counts.reduce((a,b)=>a+Number(b||0),0),results=own!==null||closed,box=el('div','ip-options');
options.forEach((label,i)=>{const id=i+1,percent=total?Math.round(Number(counts[i]||0)*100/total):0;let b;if(results){b=el('div','ip-option'+(own===id?' ip-own':''));const bar=el('span','ip-fill');bar.style.width=percent+'%';b.append(bar,tileIcon(label,i),el('span','ip-label',label+(own===id?' ✓':'')),el('span','ip-percent',en()?percent+'%':'%'+percent));}else{b=el('button','ip-option');b.type='button';b.setAttribute('aria-pressed',String(selected===id));b.append(el('span','ip-dot'),tileIcon(label,i),el('span','ip-label',label));b.disabled=writing;b.onclick=()=>{selected=id;errorText='';paint()}}box.append(b)});root.append(box);
if(!results){root.append(el('p','ip-note',t('Oy verirsen adın ve seçimin yalnızca yönetici tarafından görülebilir.','If you vote, only the administrator can see your name and choice.')));const b=el('button','ip-submit',member?t('Oyunu kullan','Cast your vote'):t('Oy kullanmak için giriş yap','Sign in to vote'));b.type='button';b.disabled=writing||loading||(member&&!selected);b.onclick=()=>{if(!member){window.IYAPollAPI?.login();return}vote()};root.append(b)}
if(own!==null)root.append(el('p','ip-status',t('✓ Oyunu kullandığın için teşekkürler!','✓ Thank you for voting!')));
if(errorText){const p=el('p','ip-status ip-error',errorText);p.setAttribute('role','status');root.append(p)}
const foot=el('div','ip-foot');foot.append(el('span',null,closed?t('Anket sona erdi','Poll ended'):t('Yalnızca üyeler','Members only')));root.append(foot);if(admin){const b=el('button','ip-submit',t('Yönetici · Katılımcılar','Admin · Participants'));b.type='button';b.onclick=async()=>{const current=poll.id,seq=stamp;b.disabled=true;try{const rows=await window.IYAPollAPI.participants(current);if(seq!==stamp||!admin||poll?.id!==current)return;adminRows=rows;paint()}catch(e){if(seq===stamp){errorText=t('Listeye erişilemedi.','Unable to access list.');paint()}}};root.append(b);if(adminRows!==null){const list=el('div');list.append(el('p','ip-note',t('Yalnızca bilgilendirme sonrası kullanılan oylar gösterilir.','Only votes cast after disclosure are shown.')));for(const r of adminRows){list.append(el('p','ip-status',r.display_name+' · '+(options[r.choice-1]||'')+' · '+(r.voted_at?new Date(r.voted_at).toLocaleString(en()?'en-GB':'tr-TR'):'')))}if(!adminRows.length)list.append(el('p','ip-note',t('Henüz yeni katılımcı yok.','No new participants yet.')));root.append(list)}}
}
async function refresh(force=false){if(!mount()||document.getElementById('iya-home-host')?.hidden||document.hidden||writing)return;const api=window.IYAPollAPI;if(!api)return;if(!force&&(loading||Date.now()-lastFetch<30000))return;const seq=++stamp;loading=true;try{const r=await api.read();const allowed=await api.admin();if(seq!==stamp)return;admin=allowed;adminRows=null;const previous=poll?.id;poll=r.poll;member=r.member;own=r.choice;selected=previous===poll?.id?selected:null;errorText='';lastFetch=Date.now()}catch(e){if(seq!==stamp)return;errorText=t('Anket yüklenemedi. Tekrar giriş yaptığında yenilenecek.','Poll unavailable. Please try again later.')}finally{if(seq===stamp){loading=false;paint()}}}
async function vote(){if(writing||!member||!selected||!poll||own!==null)return;writing=true;errorText='';paint();try{await window.IYAPollAPI.vote(poll.id,selected);own=selected}catch(e){if(e?.code==='23505'){/* existing vote: refresh from server */}else errorText=t('Oyun kaydedilemedi. Lütfen tekrar dene.','Vote could not be saved. Please try again.')}finally{writing=false;const msg=errorText;await refresh(true);if(msg&&own===null){errorText=msg;paint()}}}
document.addEventListener('iya-home-route',()=>refresh());window.addEventListener('iya-poll-auth-change',()=>{stamp++;loading=false;admin=false;adminRows=null;own=null;member=false;selected=null;paint();refresh(true)});window.addEventListener('iya-language-change',paint);window.addEventListener('focus',()=>refresh());document.addEventListener('visibilitychange',()=>refresh());refresh(true);
})();