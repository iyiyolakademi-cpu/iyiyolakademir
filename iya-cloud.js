/* IYA account-scoped storage and cloud synchronization. No auth tokens or guest data are uploaded. */
(()=>{
'use strict';
if(window.IYACloud)return;
const KEYS=new Set(['iyaCustomWheel','odak-pomodoro-v1','iya-pomodoro-session-v1','kisilikArsiviResultsV3','iya-reader-premium-v1','iyt-favorites-2027','iya-active-days-v1','iya-activity-v1','iya-profile-v1','iya-streak-celebrated-v1','iya-todo-weekdays-v1','iya-todo-sounds-v1','iya-weight-welcome-v1','iya-weight-v1','iya-weight-goal-v1','iya-water-v1','iya-journal-v1','iya-breath-v1','iya-language','iya-book-favorites-v1','iya-challenge-progress-v1','iya-programs-v1','iya-mood-v1','iya-content-read-v1']);
const authKey='sb-jcnokkpduzdgymwvxuoh-auth-token',prefix='iya-cloud-v1:';
const storage=window.localStorage,proto=Storage.prototype,nativeGet=proto.getItem,nativeSet=proto.setItem,nativeRemove=proto.removeItem;
const get=k=>nativeGet.call(storage,k),set=(k,v)=>nativeSet.call(storage,k,v),remove=k=>nativeRemove.call(storage,k);
const valid=id=>typeof id==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
let scope=null;
try{if(window.parent!==window&&window.parent.IYACloud)scope=window.parent.IYACloud.scope;else{const s=JSON.parse(get(authKey)||'null');if(valid(s?.user?.id))scope=s.user.id}}catch{}
const dataKey=(id,k)=>prefix+id+':data:'+k,baseKey=(id,k)=>prefix+id+':base:'+k,dirtyKey=(id,k)=>prefix+id+':dirty:'+k;
let client=null,active=null,timer=0,running=null,ready=false,problem='',conflicts=0,pulling=false,lastPull=0;
const statusEN={
'Bulut verileri alınamadı. Yerel kayıtlar korundu.':'Could not retrieve cloud data. Local records are preserved.',
'Bulut verileri güncellendi.':'Cloud data updated.',
'Bazı veriler başka cihazda değişti. Yerel kopya korundu; otomatik üzerine yazılmadı.':'Some data changed on another device. Your local copy is preserved and was not overwritten.',
'Bulut kaydı bekliyor. Veriler bu cihazda korundu.':'Cloud save pending. Data is preserved on this device.',
'Bulut kaydı güncel.':'Cloud save is up to date.',
'Misafir modu: veriler yalnızca bu cihazda.':'Guest mode: data is stored on this device only.',
'Bulut verileri yükleniyor…':'Loading cloud data…',
'Bulut bağlantısı aktif.':'Cloud connection active.',
'Bulut bağlantısı kurulamadı. Yerel veriler korundu.':'Could not connect to the cloud. Local data is preserved.'};
let statusSource='';
function status(message){statusSource=message;let lang='tr';try{lang=window.IYALanguage?.get()||storage.getItem('iya-language')||document.documentElement.lang}catch{}problem=lang==='en'?(statusEN[message]||message):message;const el=document.getElementById('iya-cloud-status');if(el)el.textContent=problem;window.dispatchEvent(new CustomEvent('iya-cloud-status',{detail:problem}));}
window.addEventListener('iya-language-change',()=>{if(statusSource)status(statusSource)});
function mark(k){const id=scope;if(!id)return;const prior=pending(id,k);set(dirtyKey(id,k),JSON.stringify({stamp:Date.now()+'-'+Math.random(),base:prior?prior.base:get(baseKey(id,k)),before:prior?prior.before:get(prefix+id+':snapshot:'+k)}));try{if(parent!==window)parent.IYACloud?.schedule();else schedule()}catch{}}
proto.getItem=function(k){k=String(k);return this===storage&&scope&&KEYS.has(k)?get(dataKey(scope,k)):nativeGet.call(this,k)};
proto.setItem=function(k,v){k=String(k);v=String(v);if(this!==storage||!scope||!KEYS.has(k))return nativeSet.call(this,k,v);if(get(dataKey(scope,k))===v)return;set(dataKey(scope,k),v);mark(k)};
proto.removeItem=function(k){k=String(k);if(this!==storage||!scope||!KEYS.has(k))return nativeRemove.call(this,k);remove(dataKey(scope,k));mark(k)};
function mergeRaw(k,before,local,remote){
 if(local===remote)return local;
 if(k==='iya-pomodoro-session-v1'){try{const l=JSON.parse(local||'null'),r=JSON.parse(remote||'null');return !r||(l&&Number(l.stamp)>=Number(r.stamp))?local:remote}catch{return undefined}}
 if(k==='iya-activity-v1'){try{const l=JSON.parse(local||'[]'),r=JSON.parse(remote||'[]');const b=JSON.parse(JSON.parse(before||'null')||'[]');if(![l,r,b].every(Array.isArray))return undefined;const out=[...r];const seen=new Set(r.filter(x=>x.type==='focus'&&x.id).map(x=>x.id));const counts=new Map();for(const x of b){const k=JSON.stringify(x);counts.set(k,(counts.get(k)||0)+1)}for(const x of l){const k=JSON.stringify(x),n=counts.get(k)||0;if(n){counts.set(k,n-1);continue}if(x.type==='focus'&&x.id){if(seen.has(x.id))continue;seen.add(x.id)}out.push(x)}return JSON.stringify(out)}catch{return undefined}}
 if(k==='iya-content-read-v1'){try{const l=JSON.parse(local||'{}'),r=JSON.parse(remote||'{}');if(!l||!r||Array.isArray(l)||Array.isArray(r)||typeof l!=='object'||typeof r!=='object')return undefined;const out=Object.create(null);for(const source of [l,r])for(const [id,stamp] of Object.entries(source))if(/^(blog|book|story):/.test(id)&&Number.isFinite(stamp)&&stamp>0)out[id]=Math.max(out[id]||0,stamp);return JSON.stringify(out)}catch{return undefined}}

 let base;try{base=JSON.parse(before)}catch{}
 if(before!==null&&remote===base)return local;
 if(before!==null&&local===base)return remote;
 if(k==='iya-active-days-v1'){try{return JSON.stringify([...new Set([...JSON.parse(remote||'[]'),...JSON.parse(local||'[]')])].sort())}catch{}}
 if(['iya-weight-v1','iya-profile-v1','iya-mood-v1','iya-programs-v1','iya-challenge-progress-v1','iya-water-v1'].includes(k)){
 try{const l=JSON.parse(local),r=JSON.parse(remote),b=before!==null?JSON.parse(base||'{}'):{};if(!l||!r||Array.isArray(l)||Array.isArray(r)||typeof l!=='object'||typeof r!=='object')return undefined;
 const out={...r};for(const key of new Set([...Object.keys(l),...Object.keys(b)])){if(JSON.stringify(l[key])===JSON.stringify(b[key]))continue;if(JSON.stringify(r[key])!==JSON.stringify(b[key])&&JSON.stringify(r[key])!==JSON.stringify(l[key]))return undefined;if(Object.hasOwn(l,key))out[key]=l[key];else delete out[key]}return JSON.stringify(out)}catch{}
 }
 return undefined;
}
async function pull(){
 if(pulling||running||!ready||!active||scope!==active||document.hidden)return;
 pulling=true;const id=active;try{
 const result=await client.from('iya_account_state').select('feature_key,value,updated_at').eq('user_id',id);
 if(result.error||active!==id){if(result.error&&active===id)status('Bulut verileri alınamadı. Yerel kayıtlar korundu.');return;}
 const changed=[];for(const row of result.data||[]){const k=row.feature_key;if(!KEYS.has(k)||pending(id,k)||!row.value||!Object.hasOwn(row.value,'raw'))continue;
 const raw=row.value.raw;if(raw!==null&&typeof raw!=='string')continue;
 if(get(dataKey(id,k))!==raw){if(raw===null)remove(dataKey(id,k));else set(dataKey(id,k),raw);changed.push(k)}
 set(baseKey(id,k),row.updated_at);set(prefix+id+':snapshot:'+k,JSON.stringify(raw));
 }
 if(changed.length){if(changed.includes('iya-content-read-v1'))window.dispatchEvent(new Event('iya-content-read-sync'));for(const frame of document.querySelectorAll('iframe')){try{if(changed.includes('iya-content-read-v1'))frame.contentWindow.dispatchEvent(new frame.contentWindow.Event('iya-content-read-sync'));if(changed.includes('iya-pomodoro-session-v1'))frame.contentWindow.dispatchEvent(new frame.contentWindow.Event('iya-pomodoro-sync'));if(changed.includes('iya-mood-v1'))frame.contentWindow.dispatchEvent(new frame.contentWindow.Event('iya-mood-refresh'));if(changed.includes('iya-programs-v1'))frame.contentWindow.dispatchEvent(new frame.contentWindow.Event('iya-program-refresh'));if(changed.includes('iya-profile-v1')||changed.includes('iya-active-days-v1'))frame.contentWindow.dispatchEvent(new frame.contentWindow.Event('iya-profile-refresh'));if(changed.some(k=>['iya-weight-v1','iya-water-v1','iya-breath-v1','iya-journal-v1'].includes(k)))frame.contentWindow.dispatchEvent(new frame.contentWindow.Event('iya-page-refresh'));}catch{}}window.dispatchEvent(new CustomEvent('iya-cloud-updated',{detail:changed}));status('Bulut verileri güncellendi.');}
 }catch{}finally{pulling=false;lastPull=Date.now()}
}
function pending(id,k){try{return JSON.parse(get(dirtyKey(id,k))||'null')}catch{return null}}
function schedule(){if(window.parent!==window)return;if(!active||!ready)return;clearTimeout(timer);timer=setTimeout(()=>flush(),1500)}
async function flush(){
 if(running)return running;
 if(pulling)return;
 if(!client||!active||!ready||scope!==active)return;
 const id=active;
 running=(async()=>{let failed=false;conflicts=0;
 for(const k of KEYS){if(active!==id)break;const d=pending(id,k);if(!d)continue;
 let raw=get(dataKey(id,k));const value={raw};if(raw!==null&&new TextEncoder().encode(raw).length>950000){failed=true;continue}
 const updated_at=new Date().toISOString();let result;
 try{if(d.base){result=await client.from('iya_account_state').update({value,updated_at}).eq('user_id',id).eq('feature_key',k).eq('updated_at',d.base).select('updated_at').maybeSingle()}
 else{result=await client.from('iya_account_state').insert({user_id:id,feature_key:k,value,updated_at}).select('updated_at').single()}
 if((result.error?.code==='23505')||(!result.error&&!result.data)){
 const remote=await client.from('iya_account_state').select('value,updated_at').eq('user_id',id).eq('feature_key',k).maybeSingle();
 if(remote.error||!remote.data){failed=true;continue}
 const current=pending(id,k);if(current?.stamp!==d.stamp){failed=true;continue}
 const merged=mergeRaw(k,d.before,raw,remote.data.value?.raw);
 if(merged===undefined){conflicts++;continue}
 raw=merged;if(raw===null)remove(dataKey(id,k));else set(dataKey(id,k),raw);if(k==='iya-pomodoro-session-v1')for(const frame of document.querySelectorAll('iframe')){try{frame.contentWindow.dispatchEvent(new frame.contentWindow.Event('iya-pomodoro-sync'))}catch{}}
 result=await client.from('iya_account_state').update({value:{raw},updated_at:new Date().toISOString()}).eq('user_id',id).eq('feature_key',k).eq('updated_at',remote.data.updated_at).select('updated_at').maybeSingle();
 }
 if(result.error){failed=true;continue}if(!result.data){conflicts++;continue}
 const latest=pending(id,k),base=result.data.updated_at;set(baseKey(id,k),base);set(prefix+id+':snapshot:'+k,JSON.stringify(raw));
 if(latest?.stamp===d.stamp)remove(dirtyKey(id,k));else if(latest&&latest.base===d.base)set(dirtyKey(id,k),JSON.stringify({...latest,base,before:JSON.stringify(raw)}));
 }catch{failed=true}
 }
 if(active===id)status(conflicts?'Bazı veriler başka cihazda değişti. Yerel kopya korundu; otomatik üzerine yazılmadı.':failed?'Bulut kaydı bekliyor. Veriler bu cihazda korundu.':'Bulut kaydı güncel.');
 })().finally(()=>{running=null});return running;
}
async function connect(c,session,event){
 if(window.parent!==window)return;
 client=c;const id=valid(session?.user?.id)?session.user.id:null;
 if(active===id&&ready)return;
 active=id;ready=false;clearTimeout(timer);
 if(!id){if(scope){location.reload()}else status('Misafir modu: veriler yalnızca bu cihazda.');return}
 status('Bulut verileri yükleniyor…');
 let changed=false;
 try{
 const result=await c.from('iya_account_state').select('feature_key,value,updated_at').eq('user_id',id);
 if(active!==id)return;
 if(result.error)throw result.error;
 for(const row of result.data||[]){const k=row.feature_key;if(!KEYS.has(k)||!row.value||!Object.prototype.hasOwnProperty.call(row.value,'raw'))continue;
 const dirty=pending(id,k),raw=row.value.raw;
 if(dirty){if(get(dataKey(id,k))===raw){set(baseKey(id,k),row.updated_at);set(prefix+id+':snapshot:'+k,JSON.stringify(raw));remove(dirtyKey(id,k))}
 else if(!dirty.base){if(k==='iya-content-read-v1'||k==='iya-pomodoro-session-v1'||k==='iya-activity-v1'){const union=mergeRaw(k,null,get(dataKey(id,k)),raw);if(union!==undefined){set(dataKey(id,k),union);set(baseKey(id,k),row.updated_at);set(dirtyKey(id,k),JSON.stringify({...dirty,base:row.updated_at}));changed=true}}else if(k==='iya-active-days-v1'){try{const union=[...new Set([...JSON.parse(raw||'[]'),...JSON.parse(get(dataKey(id,k))||'[]')])].sort();set(dataKey(id,k),JSON.stringify(union));set(baseKey(id,k),row.updated_at);set(dirtyKey(id,k),JSON.stringify({...dirty,base:row.updated_at}));changed=true}catch{}}}continue}
 if(get(dataKey(id,k))!==raw){if(raw===null)remove(dataKey(id,k));else if(typeof raw==='string')set(dataKey(id,k),raw);changed=true}
 set(baseKey(id,k),row.updated_at);set(prefix+id+':snapshot:'+k,JSON.stringify(raw));
 }
 ready=true;status('Bulut bağlantısı aktif.');
 if(scope!==id||changed){if(event==='PASSWORD_RECOVERY')return;location.reload();return}
 await flush();
 }catch{status('Bulut bağlantısı kurulamadı. Yerel veriler korundu.');if(scope!==id&&event!=='PASSWORD_RECOVERY')location.reload()}
}
window.IYACloud={scope,connect,flush,pull,schedule,getStatus:()=>problem,keys:[...KEYS]};
if(window.parent===window){
 window.addEventListener('storage',e=>{if(active&&e.key?.startsWith(prefix+active+':dirty:'))schedule()});
 window.addEventListener('online',()=>{if(ready){schedule();pull()}else if(client)client.auth.getSession().then(r=>connect(client,r.data?.session,'ONLINE')).catch(()=>{})});window.addEventListener('focus',()=>{if(ready&&Date.now()-lastPull>2000)pull()});
 setInterval(async()=>{if(active&&ready){if([...KEYS].some(k=>pending(active,k)))await flush();await pull()}},12000);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)flush();else pull()});
}
})();