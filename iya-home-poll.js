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
`;document.head.append(style);
let root,poll=null,own=null,selected=null,member=false,loading=false,writing=false,stamp=0,errorText='',lastFetch=0;
const en=()=> (window.IYALanguage?.get()||document.documentElement.lang)==='en', t=(tr,enText)=>en()?enText:tr;
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n};
function mount(){const journey=document.getElementById('iyaJourney');if(!journey)return false;if(root?.isConnected)return true;root=el('section');root.id='iyaHomePoll';root.hidden=true;root.setAttribute('data-iya-no-translate','');root.setAttribute('aria-label',t('İYA Anket','IYA Poll'));journey.append(root);return true}
function paint(){if(!mount())return;root.replaceChildren();root.hidden=!poll;if(!poll)return;
const header=el('div','ip-head'),icon=el('span','ip-icon');icon.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 19h16M7 15v-4m5 4V5m5 10V8"/></svg>';icon.setAttribute('aria-hidden','true');const title=el('div');title.append(el('div','ip-kicker','İYİ YOL AKADEMİ'),el('div','ip-title',t('İYA Anket','IYA Poll')));const closed=!poll.active||Date.parse(poll.ends_at)<=Date.now();header.append(icon,title,el('span','ip-new',closed?t('Sonuçlandı','Closed'):t('Aktif','Active')));root.append(header,el('h3',null,en()&&poll.question_en?poll.question_en:poll.question),el('p','ip-note',t('Fikrin bizim için değerli. Birlikte geliştirelim.','Your opinion matters. Let’s build together.')));
const options=en()&&Array.isArray(poll.options_en)?poll.options_en:poll.options,counts=poll.counts||[],total=counts.reduce((a,b)=>a+Number(b||0),0),results=own!==null||closed,box=el('div','ip-options');
options.forEach((label,i)=>{const id=i+1,percent=total?Math.round(Number(counts[i]||0)*100/total):0;let b;if(results){b=el('div','ip-option'+(own===id?' ip-own':''));const bar=el('span','ip-fill');bar.style.width=percent+'%';b.append(bar,el('span','ip-label',label+(own===id?' ✓':'')),el('span','ip-percent',en()?percent+'%':'%'+percent));}else{b=el('button','ip-option');b.type='button';b.setAttribute('aria-pressed',String(selected===id));b.append(el('span','ip-dot'),el('span','ip-label',label));b.disabled=writing;b.onclick=()=>{selected=id;errorText='';paint()}}box.append(b)});root.append(box);
if(!results){const b=el('button','ip-submit',member?t('Oyunu kullan','Cast your vote'):t('Oy kullanmak için giriş yap','Sign in to vote'));b.type='button';b.disabled=writing||loading||(member&&!selected);b.onclick=()=>{if(!member){window.IYAPollAPI?.login();return}vote()};root.append(b)}
if(own!==null)root.append(el('p','ip-status',t('✓ Oyunu kullandığın için teşekkürler!','✓ Thank you for voting!')));
if(errorText){const p=el('p','ip-status ip-error',errorText);p.setAttribute('role','status');root.append(p)}
const foot=el('div','ip-foot');foot.append(el('span',null,total+' '+t('katılımcı','participants')),el('span',null,closed?t('Anket sona erdi','Poll ended'):t('Yalnızca üyeler · Tek oy','Members only · One vote')));root.append(foot)
}
async function refresh(force=false){if(!mount()||document.getElementById('iya-home-host')?.hidden||document.hidden||writing)return;const api=window.IYAPollAPI;if(!api)return;if(!force&&(loading||Date.now()-lastFetch<30000))return;const seq=++stamp;loading=true;try{const r=await api.read();if(seq!==stamp)return;const previous=poll?.id;poll=r.poll;member=r.member;own=r.choice;selected=previous===poll?.id?selected:null;errorText='';lastFetch=Date.now()}catch(e){if(seq!==stamp)return;errorText=t('Anket yüklenemedi. Tekrar giriş yaptığında yenilenecek.','Poll unavailable. Please try again later.')}finally{if(seq===stamp){loading=false;paint()}}}
async function vote(){if(writing||!member||!selected||!poll||own!==null)return;writing=true;errorText='';paint();try{await window.IYAPollAPI.vote(poll.id,selected);own=selected}catch(e){if(e?.code==='23505'){/* existing vote: refresh from server */}else errorText=t('Oyun kaydedilemedi. Lütfen tekrar dene.','Vote could not be saved. Please try again.')}finally{writing=false;const msg=errorText;await refresh(true);if(msg&&own===null){errorText=msg;paint()}}}
document.addEventListener('iya-home-route',()=>refresh());window.addEventListener('iya-poll-auth-change',()=>{stamp++;loading=false;own=null;member=false;selected=null;paint();refresh(true)});window.addEventListener('iya-language-change',paint);window.addEventListener('focus',()=>refresh());document.addEventListener('visibilitychange',()=>refresh());refresh(true);
})();