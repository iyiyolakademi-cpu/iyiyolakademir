(()=>{'use strict';
if(window.IYACelebrate)return;
const style=document.createElement('style');style.textContent=`
.iya-reward-effects{position:fixed;inset:0;z-index:2147483646;pointer-events:none!important;overflow:hidden;contain:layout style}
.iya-reward-float{position:absolute;left:50%;top:38%;padding:10px 19px;border-radius:999px;background:#e7f6e9;color:#247345;border:1px solid #cce8d2;box-shadow:0 8px 30px #22543225;font:800 24px/1.2 system-ui,sans-serif;white-space:nowrap;animation:iyaXpRise 1.85s cubic-bezier(.15,.75,.28,1) both}
.iya-reward-float.is-gold{background:#fff1cd;color:#9a641d;border-color:#ecd095}
.iya-reward-particle{position:absolute;left:var(--sx);top:var(--sy);width:var(--w);height:var(--h);border-radius:var(--r);background:var(--c);opacity:0;animation:iyaRewardBurst var(--duration) var(--delay) cubic-bezier(.12,.65,.25,1) both}
@keyframes iyaXpRise{0%{opacity:0;transform:translate(-50%,18px) scale(.75)}15%{opacity:1;transform:translate(-50%,0) scale(1.06)}65%{opacity:1;transform:translate(-50%,-50px) scale(1)}100%{opacity:0;transform:translate(-50%,-105px) scale(.94)}}
@keyframes iyaRewardBurst{0%{opacity:0;transform:translate(0,0) rotate(0)}12%{opacity:1}70%{opacity:.95}100%{opacity:0;transform:translate(var(--dx),var(--dy)) rotate(var(--rot))}}
@media(prefers-reduced-motion:reduce){.iya-reward-particle{display:none}.iya-reward-float{animation:none;transform:translateX(-50%)}}
`;document.head.append(style);
const palettes={step:['#6ea886','#95c3a0','#d3e9d4'],day:['#68a77d','#d7a64f','#e7c875','#83a8c7','#bc9ecb'],focus:['#81b5cc','#a8c8df','#e0eaf3','#dabf84'],milestone:['#d7a64f','#f4d686','#e7ede2','#82af88','#a3b5df']};
let layer=null,timeout=0;
function show({kind='step',xp=0,host=null}={}){if(document.hidden)return;layer?.remove();clearTimeout(timeout);const el=document.createElement('div');el.className='iya-reward-effects';el.setAttribute('aria-hidden','true');const opened=[...document.querySelectorAll('dialog[open]')].pop();(host||opened||document.body).append(el);layer=el;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(xp>0){const label=document.createElement('span');label.className='iya-reward-float'+(['day','milestone'].includes(kind)?' is-gold':'');label.textContent='+'+xp+' XP';el.append(label)}
if(!reduced){const count={step:16,focus:26,day:56,milestone:76}[kind]||16,colors=palettes[kind]||palettes.step;for(let i=0;i<count;i++){const p=document.createElement('i'),angle=(i/count)*Math.PI*2,dist=kind==='step'?45+Math.random()*90:90+Math.random()*170;const big=kind==='day'||kind==='milestone';p.className='iya-reward-particle';p.style.setProperty('--sx',big?(i%2?'25%':'75%'):'50%');p.style.setProperty('--sy',big?'42%':'42%');p.style.setProperty('--dx',Math.cos(angle)*dist+'px');p.style.setProperty('--dy',(Math.sin(angle)*dist+(big?95:35))+'px');p.style.setProperty('--rot',(i%2?-1:1)*(180+Math.random()*500)+'deg');p.style.setProperty('--w',(big?5+Math.random()*5:4+Math.random()*3)+'px');p.style.setProperty('--h',(big?8+Math.random()*6:5+Math.random()*3)+'px');p.style.setProperty('--r',i%3===0?'50%':'2px');p.style.setProperty('--c',colors[i%colors.length]);p.style.setProperty('--duration',(big?1.45+Math.random()*.8:1+Math.random()*.45)+'s');p.style.setProperty('--delay',Math.random()*.24+'s');el.append(p)}}
timeout=setTimeout(()=>{el.remove();if(layer===el)layer=null},reduced?1600:2700)
}
window.IYACelebrate={show};
})();