/* İyi Yol Akademi — central localization, books, to-do list, Pomodoro, challenges and calculators completed. Source content remains Turkish. */
(function(){
"use strict";
const KEY="iya-language";
const dictionary=Object.freeze({
  "Ana Sayfa": "Home",
  "Profilim": "My Profile",
  "Kilo Takibi": "Weight Tracker",
  "İstatistikler": "Statistics",
  "Su Takipçisi": "Water Tracker",
  "Dijital Günlük": "Digital Journal",
  "Ruh Hali Takibi": "Mood Tracker",
  "Nefes Egzersizleri": "Breathing Exercises",
  "Yeni": "New",
  "Yapılacaklar": "To-Do List",
  "Odak Müzikleri": "Focus Music",
  "Blog Yazıları": "Blog Articles",
  "Kitap Özetleri": "Book Summaries",
  "Pomodoro": "Pomodoro",
  "Kişilik Testleri": "Personality Tests",
  "İlham Veren Hikâyeler": "Inspirational Stories",
  "Challenge’lar": "Challenges",
  "Yemek Tarifleri": "Recipes",
  "Hesaplama Araçları": "Calculators",
  "MENÜ": "MENU",
  "Menüyü aç": "Open menu",
  "Menüyü kapat": "Close menu",
  "Site menüsü": "Site menu",
  "Bölümler": "Sections",
  "Sayfa içeriği": "Page content",
  "4 ARALIK": "4 DECEMBER",
  "4 Aralık 2026 Cuma": "Friday, 4 December 2026",
  "YILBAŞI ÖZEL": "NEW YEAR SPECIAL",
  "Yeni yıl, yeni başlangıçlar.": "New year, new beginnings.",
  "2027’ye umutla, ilhamla ve yeni hedeflerle.": "Welcome 2027 with hope, inspiration and new goals.",
  "GÜNÜN SÖZÜ": "QUOTE OF THE DAY",
  "Günün sözü": "Quote of the day",
  "Kitaplar dünyanın saklı servetidir.": "Books are the world's hidden treasure.",
  "Bugünün küçük bir çabası, yarının büyük bir değişimine dönüşebilir.": "A small effort today can grow into a great change tomorrow.",
  "İnsanları rahatsız eden şeyler değil, o şeyler hakkındaki düşünceleridir.": "Men are disturbed not by things, but by the views which they take of things.",
  "Epiktetos": "Epictetus",
  "Günün Tavsiyesi ↗": "Daily Advice ↗",
  "Günün ilginç bilgisi": "Interesting Fact of the Day",
  "Ahtapotların üç kalbi vardır; ikisi solungaçlara, biri vücudun geri kalanına kan pompalar.": "Octopuses have three hearts: two pump blood to the gills, and one pumps it to the rest of the body.",
  "Venüs'ün kendi ekseni etrafındaki bir dönüşü, Güneş çevresindeki bir turundan daha uzun sürer.": "Venus takes longer to rotate once on its axis than to orbit the Sun.",
  "Günün yaşam dersi": "Life Lesson of the Day",
  "Hayatını değiştirmek için her şeyi aynı anda düzeltmen gerekmez. Bugün sürdürebileceğin tek bir adımla başla.": "You don't have to fix everything at once to change your life. Start today with one step you can sustain.",
  "İlerlemeni başkalarının hızıyla ölçme. Dünkü halinden daha iyi olmak, bugün için yeterli bir hedeftir.": "Don't measure your progress by someone else's pace. Being better than you were yesterday is enough of a goal for today.",
  "Günün düşündürücü sorusu": "Reflection Question of the Day",
  "Kimsenin seni yargılamayacağını bilseydin bugün neyi farklı yapardın?": "What would you do differently today if you knew no one would judge you?",
  "Bir yıl sonraki halin, bugün hangi kararı verdiğin için sana teşekkür ederdi?": "What decision would your future self thank you for making today, one year from now?",
  "Bugün Ne Yapacaksın?": "What Will You Do Today?",
  "GÜNLÜK": "DAILY",
  "Kararsız kaldıysan çark senin için küçük bir görev seçsin.": "Not sure what to do? Let the wheel choose a small task for you.",
  "Çarkı çevir, bugüne bir hedef belirle": "Spin the wheel and set a goal for today",
  "ÇEVİR": "SPIN",
  "DÖNÜYOR": "SPINNING",
  "TEKRAR": "AGAIN",
  "＋ Kendi Çarkını Oluştur": "+ Create Your Own Wheel",
  "Hazır Çarka Dön": "Back to Default Wheel",
  "Hazır 10 görev • İstersen kendi seçeneklerini ekle": "10 ready-made tasks • Add your own options",
  "Bizi Yakından Tanı": "Get to Know Us",
  "RESMÎ INSTAGRAM HESABI": "OFFICIAL INSTAGRAM ACCOUNT",
  "GİT ↗": "VISIT ↗",
  "İYİ YOL AKADEMİ KURUCUSU": "FOUNDER OF İYİ YOL AKADEMİ",
  "ÇARK SENİN İÇİN SEÇTİ": "THE WHEEL CHOSE FOR YOU",
  "GÜNÜN TAVSİYESİ": "DAILY ADVICE",
  "Kendine adil davran": "Be fair to yourself",
  "Önceliğini belirle": "Set your priority",
  "Bugün kendin hakkında kullandığın sert bir cümleyi yakala. Aynı hatayı yakın bir arkadaşın yapsaydı ona nasıl konuşacağını düşün.": "Notice a harsh thing you say about yourself today. Think about how you would speak to a close friend who made the same mistake.",
  "Bugün tamamlamak istediğin en önemli işi belirle. Telefonunu bir kenara bırak ve bu işe 25 dakika boyunca kesintisiz odaklan.": "Choose the most important task you want to finish today. Put your phone aside and focus on that task without interruptions for 25 minutes.",
  "Kendine de benzer bir üslupla hitap et. Yanlışını kabul eden ama çözüm ihtimalini açık bırakan bir cümle kur.": "Speak to yourself in the same way. Acknowledge your mistake while leaving room for a solution.",
  "Her şeyi bitirmek zorunda değilsin. Önceliğine ayırdığın bu kısa süre bile gününü daha anlamlı kılabilir.": "You don't have to finish everything. Even this short period devoted to your priority can make your day more meaningful.",
  "KENDİ ÇARKIN": "YOUR OWN WHEEL",
  "Seçeneklerini sıfırdan oluştur": "Create your options from scratch",
  "En az 2, en fazla 10 seçenek ekle. Kutular tamamen boş başlar; ne çıkmasını istiyorsan kendin yaz.": "Add between 2 and 10 options. The fields start empty; enter whatever you want the wheel to choose.",
  "＋ YENİ SEÇENEK EKLE": "+ ADD NEW OPTION",
  "ÇARKI OLUŞTUR": "CREATE WHEEL",
  "İyi Yol Akademi’yi değerlendirirsen çok seviniriz. Desteğin bizim için çok değerli!": "We would love your review of İyi Yol Akademi. Your support means a lot to us!",
  "İyi Yol Akademi 2027 yılbaşı logosu": "İyi Yol Akademi 2027 New Year logo",
  "Jingle Bells müziğini başlat": "Play Jingle Bells",
  "Jingle Bells müziğini kapat": "Pause Jingle Bells",
  "Jingle Bells müziğini aç": "Play Jingle Bells",
  "Müziği başlat": "Play music",
  "Müziği kapat": "Pause music",
  "Müziği aç": "Play music",
  "Günlük keşif": "Daily discovery",
  "Günün görev çarkı": "Daily task wheel",
  "Çarkı çevir ve bugünün görevini seç": "Spin the wheel to choose today's task",
  "İyi Yol Akademi ve kurucusunu Instagram’da takip et": "Follow İyi Yol Akademi and its founder on Instagram",
  "İyi Yol Akademi Instagram profilini aç": "Open İyi Yol Akademi's Instagram profile",
  "Instagram'a git": "Visit Instagram",
  "Berke Deniz Yüksekdağ Instagram profilini aç": "Open Berke Deniz Yüksekdağ's Instagram profile",
  "Sonucu kapat": "Close result",
  "Tavsiyeyi kapat": "Close advice",
  "Kapat": "Close",
  "En fazla 10 seçenek ekleyebilirsin.": "You can add up to 10 options.",
  "Bir seçenek yaz...": "Enter an option...",
  "Seçeneği sil": "Remove option",
  "Çarkta en az 2 seçenek olmalı.": "The wheel needs at least 2 options.",
  "Lütfen en az 2 seçeneği doldur.": "Please enter at least 2 options.",
  "Çarkta en az 2 farklı seçenek olmalı.": "The wheel needs at least 2 different options.",
  "💧 Su İç": "💧 Drink Water",
  "💧 Bir Bardak Su İç": "💧 Drink a Glass of Water",
  "Şimdi bir bardak su iç ve günün geri kalanında su tüketimini biraz daha önemse.": "Drink a glass of water now and pay attention to your hydration for the rest of the day.",
  "📖 Kitap Oku": "📖 Read",
  "📖 10 Dakika Kitap Oku": "📖 Read for 10 Minutes",
  "Bugün sadece 10 dakika boyunca bir kitap aç ve oku. Başlamak yeterli.": "Open a book and read for just 10 minutes today. Starting is enough.",
  "🚶 Yürüyüş": "🚶 Walk",
  "🚶 15 Dakika Yürü": "🚶 Walk for 15 Minutes",
  "Kısa bir yürüyüşe çık. Mümkünse telefonunu cebinde bırak ve etrafına bak.": "Take a short walk. If possible, keep your phone in your pocket and notice your surroundings.",
  "🏃 Egzersiz": "🏃 Exercise",
  "🏃 10 Dakika Egzersiz Yap": "🏃 Exercise for 10 Minutes",
  "Kısa bir egzersiz yap. Mükemmel olmak zorunda değil; önemli olan bugün hareket etmek.": "Do a short workout. It doesn't have to be perfect; what matters is moving today.",
  "🧘 Nefes Al": "🧘 Breathe",
  "🧘 5 Dakika Nefes Egzersizi": "🧘 5-Minute Breathing Exercise",
  "Sessiz bir yerde otur, gözlerini kapat ve birkaç dakika sadece nefesine odaklan.": "Sit somewhere quiet, close your eyes and focus on your breathing for a few minutes.",
  "✍️ Not Al": "✍️ Write",
  "✍️ Bir Şey Not Al": "✍️ Write Something Down",
  "Aklından geçen bir düşünceyi ya da bugüne dair bir hedefi kısaca yaz.": "Briefly write down a thought or a goal for today.",
  "🧹 Toparla": "🧹 Tidy Up",
  "🧹 Küçük Bir Alanı Toparla": "🧹 Tidy a Small Space",
  "Masanı, çekmeceni ya da telefonundaki bir klasörü birkaç dakika içinde düzenle.": "Spend a few minutes organizing your desk, a drawer or a folder on your phone.",
  "☕ Mola Ver": "☕ Take a Break",
  "☕ Kendine Kısa Bir Mola Ver": "☕ Give Yourself a Short Break",
  "Ekrandan uzaklaş, bir şeyler iç ve birkaç dakika hiçbir şey yapmadan otur.": "Step away from the screen, have a drink and sit for a few minutes without doing anything.",
  "🎧 Müzik Dinle": "🎧 Listen to Music",
  "🎧 Sevdiğin Bir Şarkıyı Dinle": "🎧 Listen to a Favorite Song",
  "Sevdiğin bir parçayı baştan sona, dikkatini başka yere vermeden dinle.": "Listen to a song you love from beginning to end without getting distracted.",
  "🙏 Şükret": "🙏 Be Grateful",
  "🙏 Üç Şey İçin Şükret": "🙏 Be Grateful for Three Things",
  "Bugün minnettar olduğun üç küçük şeyi zihninden ya da yazarak say.": "Think of or write down three small things you're grateful for today."
});
let language="tr";
try{const saved=localStorage.getItem(KEY);language=saved==="en"||saved==="tr"?saved:(/^en(?:-|$)/i.test(navigator.language||"")?"en":"tr");}catch(e){}
const state=new WeakMap(),attrState=new WeakMap();
const attrs=["aria-label","title","placeholder","alt"];
const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function translated(value){
 if(language!=="en")return value;
 const key=value.trim();
 if(has(dictionary,key))return value.replace(key,()=>dictionary[key]);
 const custom=key.match(/^Çark senin için “([\s\S]*)” seçeneğini seçti\.$/);
 if(custom)return value.replace(key,()=> "The wheel chose “"+custom[1]+"” for you.");
 return value;
}
function translate(value){return translated(String(value));}
function syncText(node){
 const current=node.nodeValue;if(!current||!current.trim())return;
 const old=state.get(node),source=old&&old.output===current?old.source:current;
 const next=translated(source);
 if(next!==current)node.nodeValue=next;
 if(source!==next||old)state.set(node,{source,output:next});
}
function syncAttrs(el){
 let known=attrState.get(el);
 for(const attr of attrs){
  if(!el.hasAttribute(attr))continue;
  const current=el.getAttribute(attr),old=known&&known[attr],source=old&&old.output===current?old.source:current,next=translated(source);
  if(next!==current)el.setAttribute(attr,next);
  if(source!==next||old){if(!known){known={};attrState.set(el,known)}known[attr]={source,output:next};}
 }
}
function excluded(el){return !el||!!el.closest("script,style,svg,textarea,[contenteditable], [data-iya-no-translate]");}
function localize(root){
 if(!root)return;
 if(root.nodeType===3){if(!excluded(root.parentElement))syncText(root);return;}
 if(root.nodeType!==1||excluded(root))return;
 syncAttrs(root);
 root.querySelectorAll("[aria-label],[title],[placeholder],[alt]").forEach(el=>{if(!excluded(el))syncAttrs(el)});
 const walker=root.ownerDocument.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 let node;while((node=walker.nextNode()))if(!excluded(node.parentElement))syncText(node);
}
const style=document.createElement("style");
style.textContent=".iya-language-switch{display:inline-flex;align-items:center;flex:none;gap:2px;padding:3px;border:1px solid #333;border-radius:9px;background:#151515;color:#ccc}.top .iya-language-switch{margin-left:auto}.iya-language-switch button{font:700 11px/1 system-ui,sans-serif;border:0;border-radius:6px;padding:9px 8px;color:inherit;background:transparent;cursor:pointer}.iya-language-switch button[aria-pressed=true]{background:#fff;color:#111}.iya-language-switch button:focus-visible{outline:2px solid #d8b45a;outline-offset:1px}.iya-language-note{font:12px/1.45 system-ui,sans-serif;color:#b9b9b9;padding:9px 10px 0;margin:0}.iya-language-note[hidden]{display:none!important}.iya-language-row{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:12px 3px 0}.iya-language-row>span{font:600 12px system-ui;color:#ccc}.iya-language-status{position:absolute;top:0;left:0;right:0;z-index:2;display:none;padding:7px 10px;color:#222;background:#f1f1f1;font:12px/1.4 system-ui;text-align:center}.iya-language-status:not([hidden]){display:block}.stage.iya-partial-language iframe:not([hidden]){top:31px;height:calc(100% - 31px)}@media(max-width:380px){.iya-language-switch button{padding:8px 6px}.top{gap:8px}.iya-language-status{font-size:11px}}";
style.textContent+=".iya-language-switch button{display:grid;place-items:center;padding:7px;min-width:38px;min-height:32px}.iya-language-switch button svg{display:block;width:24px;height:16px;border-radius:3px;box-shadow:0 0 0 1px #0002;pointer-events:none}.iya-language-switch button[aria-pressed=false] svg{opacity:.72}.iya-language-switch button[aria-pressed=true] svg{opacity:1}";
document.head.appendChild(style);
const switches=[];
function makeSwitch(){
 const box=document.createElement("div");box.className="iya-language-switch";box.setAttribute("role","group");box.setAttribute("data-iya-no-translate","");
 for(const code of ["tr","en"]){
  const b=document.createElement("button");b.type="button";b.innerHTML=code==="tr"?'<svg viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="40" fill="#E30A17"/><circle cx="24" cy="20" r="10" fill="#fff"/><circle cx="27" cy="20" r="8" fill="#E30A17"/><path fill="#fff" d="M39 20l-9.05 2.94 5.59-7.69v9.5l-5.59-7.69z"/></svg>':'<svg viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="40" fill="#012169"/><path d="M0 0L60 40M60 0L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" stroke-width="3"/><path d="M30 0V40M0 20H60" stroke="#fff" stroke-width="13"/><path d="M30 0V40M0 20H60" stroke="#C8102E" stroke-width="8"/></svg>';b.title=code==="tr"?"Türkçe":"English";b.lang=code;b.dataset.language=code;b.setAttribute("aria-label",code==="tr"?"Türkçe":"English");b.addEventListener("click",()=>setLanguage(code));box.append(b);
 }
 switches.push(box);return box;
}
const top=document.querySelector(".top"),drawer=document.getElementById("drawer"),stage=document.getElementById("stage");
if(!top||!drawer||!stage)return;

const row=document.createElement("div");row.className="iya-language-row";row.setAttribute("data-iya-no-translate","");
const label=document.createElement("span");row.append(label,makeSwitch());
const note=document.createElement("p");note.className="iya-language-note";note.setAttribute("data-iya-no-translate","");note.textContent="";note.hidden=true;
const languageAnchor=drawer.querySelector(".editorial-language-anchor");if(languageAnchor)languageAnchor.append(row,note);else drawer.querySelector(".drawer-head").after(row,note);
const status=document.createElement("div");status.className="iya-language-status";status.hidden=true;status.setAttribute("data-iya-no-translate","");status.lang="en";status.textContent="Some content in this section may be available only in Turkish.";stage.append(status);
const observer=new MutationObserver(records=>{
 if(language!=="en")return;
 let updateShell=false;
 for(const record of records){
  const target=record.target.nodeType===3?record.target.parentElement:record.target;
  if(!target||excluded(target))continue;
  if(target===stage||target.closest(".top,.drawer"))updateShell=true;
  if(target.closest("#iya-home-host")){
   if(record.type==="characterData")localize(record.target);
   else if(record.type==="attributes")syncAttrs(target);
   else record.addedNodes.forEach(localize);
  }
 }
 if(updateShell)refreshShell();
});
const options={subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:[...attrs,"aria-current","hidden"]};
function activePage(){
 return drawer.querySelector("[data-page][aria-current=page]")?.dataset.page||"ana-sayfa";
}
function refreshShell(){
 observer.disconnect();
 localize(top);localize(drawer);syncAttrs(stage);stage.querySelectorAll("iframe").forEach(syncAttrs);
 const active=activePage(),activeLink=drawer.querySelector("[data-page][aria-current=page] span");
 if(activeLink)document.title=activeLink.textContent.trim()+" | İyi Yol Akademi";
 const partial=language==="en"&&active!=="blog"&&active!=="kesfet"&&active!=="ana-sayfa"&&active!=="istatistikler"&&active!=="kilo-takibi"&&active!=="profil"&&active!=="su-takipcisi"&&active!=="dijital-gunluk"&&active!=="nefes-egzersizleri"&&active!=="kitap-ozetleri"&&active!=="yapilacaklar"&&active!=="pomodoro"&&active!=="challengelar"&&active!=="hesaplama"&&active!=="hikayeler"&&active!=="kisilik-testleri"&&active!=="odak-muzikleri"&&active!=="yemek-tarifleri";
 status.hidden=!partial;stage.classList.toggle("iya-partial-language",partial);
 switches.forEach(box=>{box.setAttribute("aria-label",language==="en"?"Language":"Dil");box.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.language===language)))});
 label.textContent=language==="en"?"Language":"Dil";note.hidden=true;
 observer.observe(top,options);observer.observe(drawer,options);observer.observe(stage,options);
}
function refreshAll(){
 observer.disconnect();
 document.documentElement.lang=language;
 localize(document.getElementById("iya-home-host"));
 refreshShell();
}
function setLanguage(code){
 if(code!=="tr"&&code!=="en")return;
 language=code;try{localStorage.setItem(KEY,code)}catch(e){}
 refreshAll();
 window.dispatchEvent(new CustomEvent("iya-language-change",{detail:{language}}));
 for(const frame of stage.querySelectorAll("iframe")){try{const url=frame.getAttribute("src");if(url&&url.includes("kitap-ozetleri.html")){const next=new URL(url,document.baseURI);next.searchParams.set("lang",language);if(frame.src!==next.href)frame.src=next.href;}else{frame.contentWindow.dispatchEvent(new frame.contentWindow.CustomEvent("iya-language-change",{detail:{language}}));}}catch(e){}}
}
window.IYALanguage=Object.freeze({get:()=>language,set:setLanguage,t:translate,storageKey:KEY});
window.addEventListener("hashchange",refreshAll);
window.addEventListener("storage",e=>{if(e.key===KEY&&(e.newValue==="tr"||e.newValue==="en")){language=e.newValue;refreshAll();}});
refreshAll();
})();