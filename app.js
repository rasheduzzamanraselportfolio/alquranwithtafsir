const surahs = [
["Al-Fatihah","الفاتحة",7,"Meccan"],["Al-Baqarah","البقرة",286,"Medinan"],["Ali 'Imran","آل عمران",200,"Medinan"],["An-Nisa","النساء",176,"Medinan"],["Al-Ma'idah","المائدة",120,"Medinan"],["Al-An'am","الأنعام",165,"Meccan"],["Al-A'raf","الأعراف",206,"Meccan"],["Al-Anfal","الأنفال",75,"Medinan"],["At-Tawbah","التوبة",129,"Medinan"],["Yunus","يونس",109,"Meccan"],["Hud","هود",123,"Meccan"],["Yusuf","يوسف",111,"Meccan"],["Ar-Ra'd","الرعد",43,"Medinan"],["Ibrahim","إبراهيم",52,"Meccan"],["Al-Hijr","الحجر",99,"Meccan"],["An-Nahl","النحل",128,"Meccan"],["Al-Isra","الإسراء",111,"Meccan"],["Al-Kahf","الكهف",110,"Meccan"],["Maryam","مريم",98,"Meccan"],["Ta-Ha","طه",135,"Meccan"],["Al-Anbiya","الأنبياء",112,"Meccan"],["Al-Hajj","الحج",78,"Medinan"],["Al-Mu'minun","المؤمنون",118,"Meccan"],["An-Nur","النور",64,"Medinan"],["Al-Furqan","الفرقان",77,"Meccan"],["Ash-Shu'ara","الشعراء",227,"Meccan"],["An-Naml","النمل",93,"Meccan"],["Al-Qasas","القصص",88,"Meccan"],["Al-Ankabut","العنكبوت",69,"Meccan"],["Ar-Rum","الروم",60,"Meccan"],["Luqman","لقمان",34,"Meccan"],["As-Sajdah","السجدة",30,"Meccan"],["Al-Ahzab","الأحزاب",73,"Medinan"],["Saba","سبأ",54,"Meccan"],["Fatir","فاطر",45,"Meccan"],["Ya-Sin","يس",83,"Meccan"],["As-Saffat","الصافات",182,"Meccan"],["Sad","ص",88,"Meccan"],["Az-Zumar","الزمر",75,"Meccan"],["Ghafir","غافر",85,"Meccan"],["Fussilat","فصلت",54,"Meccan"],["Ash-Shura","الشورى",53,"Meccan"],["Az-Zukhruf","الزخرف",89,"Meccan"],["Ad-Dukhan","الدخان",59,"Meccan"],["Al-Jathiyah","الجاثية",37,"Meccan"],["Al-Ahqaf","الأحقاف",35,"Meccan"],["Muhammad","محمد",38,"Medinan"],["Al-Fath","الفتح",29,"Medinan"],["Al-Hujurat","الحجرات",18,"Medinan"],["Qaf","ق",45,"Meccan"],["Adh-Dhariyat","الذاريات",60,"Meccan"],["At-Tur","الطور",49,"Meccan"],["An-Najm","النجم",62,"Meccan"],["Al-Qamar","القمر",55,"Meccan"],["Ar-Rahman","الرحمن",78,"Medinan"],["Al-Waqi'ah","الواقعة",96,"Meccan"],["Al-Hadid","الحديد",29,"Medinan"],["Al-Mujadilah","المجادلة",22,"Medinan"],["Al-Hashr","الحشر",24,"Medinan"],["Al-Mumtahanah","الممتحنة",13,"Medinan"],["As-Saff","الصف",14,"Medinan"],["Al-Jumu'ah","الجمعة",11,"Medinan"],["Al-Munafiqun","المنافقون",11,"Medinan"],["At-Taghabun","التغابن",18,"Medinan"],["At-Talaq","الطلاق",12,"Medinan"],["At-Tahrim","التحريم",12,"Medinan"],["Al-Mulk","الملك",30,"Meccan"],["Al-Qalam","القلم",52,"Meccan"],["Al-Haqqah","الحاقة",52,"Meccan"],["Al-Ma'arij","المعارج",44,"Meccan"],["Nuh","نوح",28,"Meccan"],["Al-Jinn","الجن",28,"Meccan"],["Al-Muzzammil","المزمل",20,"Meccan"],["Al-Muddaththir","المدثر",56,"Meccan"],["Al-Qiyamah","القيامة",40,"Meccan"],["Al-Insan","الإنسان",31,"Medinan"],["Al-Mursalat","المرسلات",50,"Meccan"],["An-Naba","النبأ",40,"Meccan"],["An-Nazi'at","النازعات",46,"Meccan"],["Abasa","عبس",42,"Meccan"],["At-Takwir","التكوير",29,"Meccan"],["Al-Infitar","الإنفطار",19,"Meccan"],["Al-Mutaffifin","المطففين",36,"Meccan"],["Al-Inshiqaq","الإنشقاق",25,"Meccan"],["Al-Buruj","البروج",22,"Meccan"],["At-Tariq","الطارق",17,"Meccan"],["Al-A'la","الأعلى",19,"Meccan"],["Al-Ghashiyah","الغاشية",26,"Meccan"],["Al-Fajr","الفجر",30,"Meccan"],["Al-Balad","البلد",20,"Meccan"],["Ash-Shams","الشمس",15,"Meccan"],["Al-Layl","الليل",21,"Meccan"],["Ad-Duha","الضحى",11,"Meccan"],["Ash-Sharh","الشرح",8,"Meccan"],["At-Tin","التين",8,"Meccan"],["Al-Alaq","العلق",19,"Meccan"],["Al-Qadr","القدر",5,"Meccan"],["Al-Bayyinah","البينة",8,"Medinan"],["Az-Zalzalah","الزلزلة",8,"Medinan"],["Al-Adiyat","العاديات",11,"Meccan"],["Al-Qari'ah","القارعة",11,"Meccan"],["At-Takathur","التكاثر",8,"Meccan"],["Al-Asr","العصر",3,"Meccan"],["Al-Humazah","الهمزة",9,"Meccan"],["Al-Fil","الفيل",5,"Meccan"],["Quraysh","قريش",4,"Meccan"],["Al-Ma'un","الماعون",7,"Meccan"],["Al-Kawthar","الكوثر",3,"Meccan"],["Al-Kafirun","الكافرون",6,"Meccan"],["An-Nasr","النصر",3,"Medinan"],["Al-Masad","المسد",5,"Meccan"],["Al-Ikhlas","الإخلاص",4,"Meccan"],["Al-Falaq","الفلق",5,"Meccan"],["An-Nas","الناس",6,"Meccan"]
];
const $=id=>document.getElementById(id), audio=$("audio");
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem("quran-"+k))??d}catch{return d}};
const write=(k,v)=>{try{localStorage.setItem("quran-"+k,JSON.stringify(v))}catch{}};
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
// items: every timed word. pos: the current one.
let items=[],verses=[],pos=0,running=false,waiting=false,count=0,timer=0,request=0,selected=0,shownAyah=null,tafsirLang="en",toastTimer=0;
let bookmarks=read("bookmarks",[]), memorized=read("memorized",{});

function toast(text){$("toast").textContent=text;$("toast").hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").hidden=true,4500)}
const clock=s=>Number.isFinite(s)?`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`:"0:00";
const currentAyah=()=>items[pos]?.ayah||1;
const dayKey=d=>`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
function streak(listenedNow){
 const days=read("days",[]),today=dayKey(new Date());
 if(listenedNow&&!days.includes(today)){days.push(today);write("days",days.slice(-400))}
 const d=new Date();let n=0;
 if(!days.includes(today))d.setDate(d.getDate()-1);
 while(days.includes(dayKey(d))){n++;d.setDate(d.getDate()-1)}
 $("streak").textContent=`${n} day${n===1?"":"s"}`;
}

// ---- display ----
function medal(n){return el("span","medal",n)}
function showAyah(ayah){
 const verse=verses[ayah-1];if(!verse||shownAyah===ayah)return;
 shownAyah=ayah;
 $("stageAr").replaceChildren();
 verse.words.forEach(w=>{const s=el("span","word",w.text);s.title=w.meaning;s.onclick=()=>w.index!==undefined&&go(w.index);w.stage=s;$("stageAr").append(s," ")});
 $("stageAr").append(medal(ayah));
 $("stageEn").textContent=verse.english;$("stageBn").textContent=verse.bangla;
 document.querySelectorAll(".verse").forEach((v,i)=>v.classList.toggle("now",i===ayah-1));
 $("tafsirRef").textContent=`${selected+1}:${ayah}`;
 queueTafsir();
 refreshMarks();
}
function show(i){
 document.querySelectorAll(".word.active,#bismillah.active").forEach(e=>e.classList.remove("active"));
 const item=items[i];if(!item)return;
 showAyah(item.ayah||1);
 item.el.classList.add("active");item.stage?.classList.add("active");
 $("miniWord").textContent=item.text;$("miniMeaning").textContent=item.meaning;$("miniTranslit").textContent=item.translit;
 if(running){
  const box=(item.stage||item.el).getBoundingClientRect();
  if(box.bottom<0||box.top>innerHeight-180)(item.stage||item.el).scrollIntoView({block:"center",behavior:"smooth"});
 }
}
function refreshMarks(){
 const done=memorized[selected+1]||[],total=surahs[selected][2],ayah=currentAyah();
 const percent=Math.round(done.length/total*100);
 $("ring").style.setProperty("--p",percent+"%");$("percent").textContent=percent+"%";
 $("hifzText").textContent=`${done.length} of ${total} ayat of ${surahs[selected][0]} memorized`;
 $("memorize").textContent=done.includes(ayah)?`✕ Unmark ayah ${ayah}`:`✓ Mark ayah ${ayah}`;
 $("bookmarks").replaceChildren();
 if(!bookmarks.length)$("bookmarks").append(el("span","muted","No bookmarks yet."));
 for(const ref of bookmarks.slice(-6).reverse()){
  const [s,a]=ref.split(":").map(Number),b=el("button","",`${surahs[s-1][0]} ${ref}`);
  b.onclick=()=>openRef(s,a);$("bookmarks").append(b);
 }
 $("bookmark").textContent=bookmarks.includes(`${selected+1}:${ayah}`)?"🔖 Saved":"🔖 Bookmark";
}
function renderVerses(){
 $("verses").replaceChildren();
 for(const verse of verses){
  const card=el("article","verse"),head=el("div","verse-head"),line=el("div","ar");
  card.id="ayah"+verse.ayah;line.lang="ar";
  const play=el("button","","▶ Play ayah");
  const first=items.length;
  for(const w of verse.words){
   const s=el("span","word",w.text);s.title=w.meaning;
   if(w.start!==null){
    w.index=items.length;const i=w.index;
    items.push({...w,ayah:verse.ayah,el:s,source:w,get stage(){return w.stage}});
    s.onclick=()=>go(i);
   }
   line.append(s," ");
  }
  line.append(medal(verse.ayah));
  play.onclick=()=>{tafsirHeard.clear();go(first)};
  const say=el("button","","🔊 Read");say.title="Read this ayah's translation aloud";say.onclick=()=>readNow(verse.ayah);
  head.append(el("span","",`Ayah ${verse.ayah}`),el("span","spacer"),say,play);
  const en=el("div","tr en",verse.english),bn=el("div","tr bn t",verse.bangla);
  en.prepend(el("b","","EN"));bn.prepend(el("b","","বাংলা"));en.lang="en";bn.lang="bn";
  card.append(head,line,en,bn);$("verses").append(card);
 }
}
function renderCloud(){
 const seen=new Map();
 items.forEach((w,i)=>{
  if(!w.ayah)return;
  const bare=w.text.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,"");
  if(bare.length<3)return;
  const hit=seen.get(bare)||{count:0,i};hit.count++;seen.set(bare,hit);
 });
 $("cloud").replaceChildren();
 for(const [,hit] of [...seen].sort((a,b)=>b[1].count-a[1].count).slice(0,6)){
  const w=items[hit.i],b=el("button");b.title=w.meaning;
  b.append(el("span","ar",w.text),el("small","",`${hit.count}× · ${w.meaning}`));
  b.onclick=()=>hearOne(hit.i);$("cloud").append(b);
 }
}

// ---- playback ----
function setRunning(value){
 running=value;document.body.classList.toggle("playing",value);
 $("play").textContent=value?"⏸":"▶";$("play").setAttribute("aria-label",value?"Pause":"Play");
 $("state").textContent=value?"Playing":"Paused";
}
let single=false;
// Pausing keeps the place in a reading that belongs to the recitation.
function stop(){setRunning(false);waiting=false;single=false;clearTimeout(timer);audio.pause();if(job?.done)pauseReading();else discardReading()}
function playAudio(){
 audio.playbackRate=+$("speed").value;audio.volume=+$("volume").value;
 audio.play().then(()=>{$("start").hidden=true;streak(true)}).catch(e=>{
  stop();
  // Browsers may not allow sound until the page has been clicked once.
  if(e.name==="NotAllowedError"){$("start").hidden=false;$("startButton").focus()}
  else toast("Could not play the audio. Press Play again.");
 });
}
function seekItem(i){discardReading();pos=i;audio.currentTime=items[i].start/1000;show(i)}
function go(i){
 if(!items[i])return;
 clearTimeout(timer);count=0;waiting=false;single=false;setRunning(true);seekItem(i);playAudio();
}
function hearOne(i){go(i);single=true}
const firstOfAyah=i=>{while(i>0&&items[i-1].ayah===items[i].ayah)i--;return i};
const lastOfAyah=i=>{while(i+1<items.length&&items[i+1].ayah===items[i].ayah)i++;return i};
function itemAt(ms){let found=0;for(let i=0;i<items.length&&items[i].start<=ms+5;i++)found=i;return found}
// A unit (word or ayah) has ended: pause, repeat it, or read aloud and move on.
function finishUnit(first,next){
 waiting=true;audio.pause();
 timer=setTimeout(()=>{
  if(!running)return;
  if(single)return stop();
  // Continuous mode stops at each ayah only for reading, so it does not use "Each".
  const times=$("mode").value==="flow"?1:+$("times").value;
  if(++count<times){waiting=false;seekItem(first);playAudio();return}
  const ayah=items[first].ayah;
  const ayahEnded=next>=items.length||items[next].ayah!==ayah;
  if(ayahEnded&&ayah>0&&readingOn())startReading(()=>ayahParts(ayah,chosen()),()=>{if(running)advance(first,next)});
  else advance(first,next);
 },+$("gap").value);
}
function advance(first,next){
 waiting=false;
 const repeatAyah=$("repeat").classList.contains("on");
 // Repeat ayah: once past its last word, start the same ayah again.
 if(repeatAyah&&(next>=items.length||items[next].ayah!==items[first].ayah))go(firstOfAyah(first));
 else if(next<items.length)go(next);
 else finishSurah();
}
function finishSurah(){
 stop();pos=0;
 if($("autoNext").checked&&selected<113)loadSurah(selected+1,1,true);
 else show(0);
}
setInterval(()=>{
 if(!running||waiting||audio.paused||audio.seeking||!items.length)return;
 const ms=audio.currentTime*1000,mode=$("mode").value;
 if(single||mode==="word"){if(ms>=items[pos].end)finishUnit(pos,pos+1);return}
 if(mode==="ayah"||(mode==="flow"&&readingOn())){
  const last=lastOfAyah(pos);
  if(ms>=items[last].end){finishUnit(firstOfAyah(pos),last+1);return}
 }
 else if($("repeat").classList.contains("on")){
  const last=lastOfAyah(pos);
  if(ms>=items[last].end-20){seekItem(firstOfAyah(pos));return}
 }
 const now=itemAt(ms);if(now!==pos){pos=now;show(now)}
},20);
audio.onended=()=>{
 if(!running||waiting)return;
 const mode=$("mode").value;
 if(single||mode==="word")finishUnit(pos,pos+1);
 else if(mode==="ayah"||readingOn())finishUnit(firstOfAyah(pos),items.length);
 else if($("repeat").classList.contains("on")){seekItem(firstOfAyah(pos));playAudio()}
 else finishSurah();
};
audio.onpause=()=>{if(running&&!waiting&&!audio.ended&&audio.paused)stop()};
audio.onerror=()=>{stop();toast("Could not load the audio. Check your internet connection.")};
audio.ontimeupdate=audio.onloadedmetadata=()=>{
 $("clock").textContent=`${clock(audio.currentTime)} / ${clock(audio.duration)}`;
 const f=audio.duration?audio.currentTime/audio.duration:0;
 $("seek").value=f*1000;$("progress").style.left=f*100+"%";
};

// ---- loading ----
async function loadSurah(index,ayah=1,autoplay=false){
 const id=++request;stop();discardReading();tafsirHeard.clear();selected=index;items=[];verses=[];pos=0;shownAyah=null;
 audio.removeAttribute("src");audio.load();
 const [name,arabic,total,place]=surahs[index];
 $("title").textContent=`SURAH ${name.toUpperCase()} • سورة ${arabic}`;
 $("info").textContent=`${place} • ${total} Verses • Surah ${index+1} of 114`;
 $("state").textContent="Loading";$("notes").value=read("note-"+(index+1),"");
 $("bismillah").hidden=true;
 for(const i of ["stageAr","stageEn","stageBn","miniWord","miniMeaning","miniTranslit","cloud"])$(i).replaceChildren();
 $("verses").textContent="Loading Arabic, English and Bangla…";
 try{
  const data=await api.surah(index+1);
  if(id!==request)return;
  verses=data.verses;audio.src=data.audio;
  // Surahs other than 1 and 9 open with the basmalah, which has no word timings.
  const opening=index!==0&&index!==8;
  $("bismillah").hidden=!opening;
  if(opening&&data.intro_end>1500)items.push({start:0,end:data.intro_end,ayah:0,text:$("bismillah").textContent,meaning:"In the name of Allah",translit:"Bismillah",el:$("bismillah")});
  renderVerses();renderCloud();
  if(!data.translated)toast("A translation could not be loaded. Choose the surah again to retry.");
  $("state").textContent="Ready";
  let start=ayah>1?items.findIndex(i=>i.ayah===ayah):0;
  pos=Math.max(0,start);showAyah(items[pos]?.ayah||1);refreshMarks();
  if(autoplay)go(pos);else if(ayah>1)$("ayah"+ayah)?.scrollIntoView({block:"center"});
 }catch(e){if(id===request){$("verses").textContent=`Could not load this surah: ${e.message}`;$("state").textContent="Not loaded"}}
}
function openRef(s,a){
 if(!(s>=1&&s<=114&&a>=1&&a<=surahs[s-1][2]))return toast("That reference does not exist.");
 if(s-1!==selected||!verses.length)return loadSurah(s-1,a);
 const i=items.findIndex(x=>x.ayah===a);
 if(i>=0){stop();seekItem(i);$("ayah"+a).scrollIntoView({block:"center",behavior:"smooth"})}
}

// ---- controls ----
const simple=s=>s.toLowerCase().replace(/[^a-z0-9]/g,"");
$("searchForm").onsubmit=e=>{
 e.preventDefault();
 const q=$("search").value.trim();if(!q)return;
 const ref=q.match(/^(\d+)\s*:\s*(\d+)$/);
 if(ref)return openRef(+ref[1],+ref[2]);
 const byName=surahs.findIndex((s,i)=>simple(s[0])===simple(q)||s[1]===q||String(i+1)===q||simple(s[0].replace(/^A.{1,2}-/,""))===simple(q));
 if(byName>=0)return loadSurah(byName);
 const found=verses.filter(v=>(v.english+" "+v.bangla).toLowerCase().includes(q.toLowerCase()));
 if(!found.length)return toast("No surah name or ayah in this surah matches.");
 // Searching the same word again moves to the next match.
 const next=found.find(v=>v.ayah>currentAyah())||found[0];
 openRef(selected+1,next.ayah);toast(`${found.length} ayah(s) match in this surah. Showing ${selected+1}:${next.ayah}.`);
};
$("play").onclick=()=>{
 if(running)return stop();
 if(job?.done&&job.paused){setRunning(true);waiting=true;return resumeReading()}
 go(pos);
};
$("prevSurah").onclick=()=>loadSurah((selected+113)%114,1,true);
$("nextSurah").onclick=()=>loadSurah((selected+1)%114,1,true);
$("seek").oninput=e=>{if(!audio.duration||!items.length)return;
 const wasWaiting=waiting;clearTimeout(timer);waiting=false;discardReading();if(wasWaiting&&running)playAudio();audio.currentTime=e.target.value/1000*audio.duration;pos=itemAt(audio.currentTime*1000);count=0;show(pos)};
$("repeat").onclick=()=>$("repeat").setAttribute("aria-pressed",$("repeat").classList.toggle("on"));
$("mode").onchange=()=>{$("wbw").checked=$("mode").value==="word";if(running)go(pos)};
$("wbw").onchange=e=>{$("mode").value=e.target.checked?"word":"flow";$("mode").onchange()};
$("speed").onchange=()=>audio.playbackRate=+$("speed").value;
$("volume").onchange=()=>audio.volume=+$("volume").value;
for(const l of ["en","bn"])$(l+"Toggle").onchange=e=>document.body.classList.toggle("no"+l,!e.target.checked);
$("bookmark").onclick=()=>{
 const ref=`${selected+1}:${currentAyah()}`;
 bookmarks=bookmarks.includes(ref)?bookmarks.filter(r=>r!==ref):[...bookmarks,ref];
 write("bookmarks",bookmarks);refreshMarks();
};
$("memorize").onclick=()=>{
 const n=selected+1,a=currentAyah(),done=memorized[n]||[];
 memorized[n]=done.includes(a)?done.filter(x=>x!==a):[...done,a];
 write("memorized",memorized);refreshMarks();
};
$("notes").oninput=()=>write("note-"+(selected+1),$("notes").value);
document.querySelectorAll(".tags button").forEach(b=>b.onclick=()=>{$("notes").value+=($("notes").value?" ":"")+b.textContent+" ";$("notes").oninput();$("notes").focus()});

// ---- tafsir ----
let tafsirTimer=0;
// Wait briefly, so skipping quickly through ayahs does not request every one.
function queueTafsir(){
 clearTimeout(tafsirTimer);
 $("tafsirText").textContent="Loading tafsir…";$("tafsirText").className="muted";
 tafsirTimer=setTimeout(loadTafsir,350);
}
// Ibn Kathir often explains several ayat together, under the first of them.
async function fetchTafsir(surah,ayah,lang){
 for(let from=ayah;from>0&&from>ayah-12;from--){
  const text=await api.tafsir(`${surah}:${from}`,lang);
  if(text)return {from,text};
 }
 return {from:ayah,text:""};
}
async function loadTafsir(){
 if($("tafsirCard").hidden||!verses.length)return;
 const surah=selected+1,ayah=currentAyah(),lang=tafsirLang;
 const still=()=>surah===selected+1&&ayah===currentAyah()&&lang===tafsirLang;
 try{
  const {from,text}=await fetchTafsir(surah,ayah,lang);
  if(!still())return;
  $("tafsirRef").textContent=from!==ayah?`${surah}:${from}–${ayah}`:`${surah}:${ayah}`;
  // Leave the box alone if it already shows this commentary, so a reading keeps its place.
  if(text&&shown(`${surah}:${from}:${lang}`))return;
  renderTafsir(text||"No commentary was found for this ayah.",lang,text?`${surah}:${from}:${lang}`:"");
 }catch(e){if(still())$("tafsirText").textContent="Could not load the tafsir: "+e.message}
}
document.querySelectorAll(".tabs button[data-lang]").forEach(b=>b.onclick=()=>{
 if(job)job.tab=b.dataset.lang;
 tafsirLang=b.dataset.lang;document.querySelectorAll(".tabs button[data-lang]").forEach(x=>x.classList.toggle("on",x===b));loadTafsir();
});

// ---- read aloud ----
const voiceAudio=$("voiceAudio"),synth=window.speechSynthesis;
// job: the reading in progress. done is set when the recitation is waiting for it.
let job=null,utterance=null;
const tafsirHeard=new Set();
const readSettings=["readEn","readBn","readTafsirEn","readTafsirBn"];
const chosen=()=>Object.fromEntries(readSettings.map(id=>[id,$(id).checked]));
const readingOn=()=>readSettings.some(id=>$(id).checked);
// Say Bangla honorific abbreviations such as (রাঃ) in full. The screen keeps the short form.
const SALLALLAHU="সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম";
// Single letters need a mark after them, so that a list item like (আ) is left alone.
const HONORIFIC=/\(\s*(?:(সাঃ?|সা[:.]|স[ঃ:.]|দঃ|সাল্লাঃ)|(রা[ঃ:.]?|রাযি[ঃ:.]?|রাদি[ঃ:.]?|রাজি[ঃ:.]?|রাযিঃ)|(রহ[ঃ:.]?|রঃ|র[:.])|(আঃ|আ[:.]))\s*\.?\s*\)|(?<![\p{L}\p{M}])(?:(সাঃ)|(রাঃ)|(রহঃ))(?![\p{L}\p{M}])/gu;
const nfc=list=>new RegExp(list.normalize("NFC"));
const WOMAN=nfc("আয়িশা|আয়েশা|আইশা|খাদীজা|খাদিজা|ফাতিমা|ফাতেমা|হাফসা|যয়নব|যায়নাব|আসমা|সাফিয়্যা|সাফিয়া|মায়মূনা|মাইমূনা|সাওদা|জুয়াইরিয়া|রুকাইয়া|মারিয়াম|মারইয়াম|(?:^| )(?:উম্মে|উম্মু) ");
function honorifics(text){
 return text.normalize("NFC").replace(HONORIFIC,(match,s1,r1,h1,a1,s2,r2,h2,at,all)=>{
  // The few words before the mark show whom it follows.
  const before=all.slice(Math.max(0,at-60),at).trim().split(/\s+/);
  const near=before.slice(-2).join(" "),name=before.slice(-4).join(" ");
  const woman=/বিনতে|বিন্ত/.test(name)||(WOMAN.test(near)&&!/ইবনে|ইবনু|বিন /.test(name));
  let full;
  if(s1||s2)full=SALLALLAHU;
  else if(a1)full=woman?"আলাইহাস সালাম":"আলাইহিস সালাম";
  else if(h1||h2)full=woman?"রাহিমাহাল্লাহ":"রাহিমাহুল্লাহ";
  else if(/সাহাবী(গণ|দের)|সাহাবা/.test(near))full="রাদিয়াল্লাহু আনহুম";
  else if(nfc("(?:ইবনে|ইবনু) (?:আব্বাস|উমার|ওমর|উমর)$").test(near))full="রাদিয়াল্লাহু আনহুমা";
  else full=woman?"রাদিয়াল্লাহু আনহা":"রাদিয়াল্লাহু আনহু";
  // No space before an ending joined with a hyphen, as in (সাঃ)-এর.
  return " "+full+(all[at+match.length]==="-"?"":" ");
 });
}
// Voices skip or spell out Arabic quotations, so leave them out of the reading.
function speakable(text,lang){
 if(lang==="bn")text=honorifics(text);
 return text.replace(/\uFDFA/g,lang==="bn"?" সাল্লাল্লাহু আলাইহি ওয়া সাল্লাম ":" peace be upon him ")
  .replace(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+/g," ")
  .replace(/\(\s*\)|\[\s*\]|\{\s*\}|«\s*»|"\s*"/g," ").replace(/\s+/g," ").trim();
}
// Short pieces: browsers cut off long speech, and the online voice takes 200 characters.
function pieces(text,max=180){
 const out=[];let piece="";
 for(let word of text.split(" ")){
  while(word.length>max){if(piece){out.push(piece);piece=""}out.push(word.slice(0,max));word=word.slice(max)}
  if(piece&&piece.length+word.length+1>max){out.push(piece);piece=""}
  piece+=(piece?" ":"")+word;
  if(piece.length>60&&/[.!?।:;]["'”’)]*$/.test(word)){out.push(piece);piece=""}
 }
 if(piece)out.push(piece);
 return out.filter(p=>/[\p{L}\p{N}]/u.test(p));
}
// ---- following the tafsir: highlight and scroll ----
let view={key:"",words:[]},followTimer=0,litWord=null;
// A short bracket such as (সাঃ) counts as one word.
const tokens=text=>[...text.matchAll(/\(\s*[^()\s]{1,10}\s*\)|[^\s]+?(?=\(\s*[^()\s]{1,10}\s*\)|\s|$)/g)];
const shown=key=>view.key===key&&view.words[0]?.isConnected;
function renderTafsir(text,lang,key){
 const box=$("tafsirText"),nodes=[],words=[],all=tokens(text);let at=0,group=null,current;
 // Which sentence each word belongs to. Arabic is not spoken, so it joins the sentence after it.
 const spoken=tafsirPieces(text,lang).flatMap(p=>p.marks.map(m=>[m.t,p.sentence]));
 let next=0;
 all.forEach((m,t)=>{
  while(next<spoken.length&&spoken[next][0]<t)next++;
  const sentence=spoken[next]?.[1],gap=text.slice(at,m.index),span=el("span","",m[0]);
  if(group&&sentence===current)group.append(gap,span);
  else{
   nodes.push(gap);current=sentence;
   group=sentence===undefined?null:el("span","sent");
   if(group){group.dataset.first=t;group.append(span);nodes.push(group)}
   else nodes.push(span);
  }
  words.push(span);at=m.index+m[0].length;
 });
 nodes.push(text.slice(at));
 box.replaceChildren(...nodes);box.className="";box.lang=lang;box.scrollTop=0;
 view={key,words,text,lang};
}
// The tafsir in short pieces to speak, each noting which words on screen it says.
function tafsirPieces(text,lang,max=180){
 const all=tokens(text),out=[];
 let piece="",marks=[],end=0,sentence=0;
 const flush=()=>{if(/[\p{L}\p{N}]/u.test(piece))out.push({text:piece,marks,sentence});piece="";marks=[]};
 all.forEach((m,t)=>{
  const gap=text.slice(end,m.index);end=m.index+m[0].length;
  if(gap.includes("\n")){flush();sentence++}
  let said=speakable(m[0],lang);
  // An honorific depends on the name before it.
  if(lang==="bn"&&/[(ঃ]/.test(m[0])){
   const before=all.slice(Math.max(0,t-5),t).map(x=>x[0]).join(" ");
   const full=speakable(before+" "+m[0],lang).split(" "),skip=speakable(before,lang).split(" ").filter(Boolean).length;
   said=full.slice(skip).join(" ");
  }
  if(!/[\p{L}\p{N}]/u.test(said))return;
  for(const word of said.split(" ")){
   const joined=!gap&&word.startsWith("-");
   for(let i=0;i<word.length;i+=max){
    const bit=word.slice(i,i+max);
    if(piece&&piece.length+bit.length+1>max)flush();
    if(piece&&!joined)piece+=" ";
    marks.push({t,start:piece.length,size:bit.length+1+(/[.!?।]["'”’)]*$/.test(bit)?8:/[,;:]$/.test(bit)?4:0)});
    piece+=bit;
   }
   if(/[.!?।]["'”’)]*$/.test(word)){flush();sentence++}
   else if(piece.length>60&&/[:;]["'”’)]*$/.test(word))flush();
  }
 });
 flush();
 return out;
}
function unlight(){litWord?.classList.remove("said");litWord?.closest(".sent")?.classList.remove("reading");litWord=null}
// Scroll only the box that holds the text, not the whole page.
function keepInView(word){
 for(let box=word.parentElement;box&&box!==document.body;box=box.parentElement){
  if(box.scrollHeight<=box.clientHeight+2||!/auto|scroll/.test(getComputedStyle(box).overflowY))continue;
  const a=word.getBoundingClientRect(),b=box.getBoundingClientRect();
  if(a.top<b.top+30||a.bottom>b.bottom-40)box.scrollBy({top:a.top-b.top-box.clientHeight*.3,behavior:"smooth"});
  return;
 }
}
function light(part,mark){
 const v=part.view;
 // Stay on the other language if the reader has switched to it.
 if(!v||!mark||(job?.tab&&job.tab!==v.lang))return;
 let fresh=false;
 if(!shown(v.key)){
  clearTimeout(tafsirTimer);
  tafsirLang=v.lang;
  document.querySelectorAll(".tabs button[data-lang]").forEach(x=>x.classList.toggle("on",x.dataset.lang===v.lang));
  renderTafsir(v.text,v.lang,v.key);$("tafsirRef").textContent=v.ref;fresh=true;
 }
 const word=view.words[mark.t];
 if(!word||word===litWord&&!fresh)return;
 unlight();litWord=word;word.classList.add("said");word.closest(".sent")?.classList.add("reading");
 if(!$("tafsirScroll").checked||$("tafsirCard").hidden)return;
 // Bring the Tafsir box on screen when its reading starts.
 if(fresh){
  const r=$("tafsirText").getBoundingClientRect();
  if(r.bottom<80||r.top>innerHeight-120)$("tafsirCard").scrollIntoView({block:"start",behavior:"smooth"});
 }
 keepInView(word);
}
// Where a voice does not report its words, estimate them from how far the sound has got.
function follow(part,fraction){
 clearInterval(followTimer);
 if(!part.marks)return;
 const total=part.marks.reduce((n,m)=>n+m.size,0);
 const step=()=>{
  let left=Math.max(0,Math.min(1,fraction()||0))*total;
  light(part,part.marks.find(m=>(left-=m.size)<0)||part.marks.at(-1));
 };
 step();followTimer=setInterval(step,80);
}
const toParts=(text,lang,label)=>pieces(speakable(text,lang)).map(t=>({text:t,lang,label}));
const readingParts=v=>tafsirPieces(v.text,v.lang).map(p=>({...p,lang:v.lang,label:(v.lang==="bn"?"Bangla":"English")+" tafsir",key:v.key,view:v}));
async function tafsirParts(surah,ayah,lang){
 const name=lang==="bn"?"Bangla":"English";
 try{
  const {from,text}=await fetchTafsir(surah,ayah,lang);
  const key=`${surah}:${from}:${lang}`;
  // One commentary can cover several ayat: do not repeat it for each of them.
  if(!text||tafsirHeard.has(key))return [];
  const shownAs={key,lang,text,ref:from!==ayah?`${surah}:${from}–${ayah}`:`${surah}:${ayah}`};
  return readingParts(shownAs);
 }catch(e){toast(`Could not load the ${name} tafsir: ${e.message}`);return []}
}
async function ayahParts(ayah,want){
 const surah=selected+1,verse=verses[ayah-1];
 const parts=[];
 if(want.readEn)parts.push(...toParts(verse.english,"en","English translation"));
 if(want.readBn)parts.push(...toParts(verse.bangla,"bn","Bangla translation"));
 if(want.readTafsirEn)parts.push(...await tafsirParts(surah,ayah,"en"));
 if(want.readTafsirBn)parts.push(...await tafsirParts(surah,ayah,"bn"));
 return parts;
}
function silence(){
 clearInterval(followTimer);
 if(utterance){utterance.onend=utterance.onerror=utterance.onstart=utterance.onboundary=null;utterance=null}
 synth?.cancel();voiceAudio.onended=voiceAudio.onerror=voiceAudio.onplaying=null;voiceAudio.pause();
}
// Where each tafsir sentence starts in the list of pieces being read.
const sentenceStarts=parts=>parts.flatMap((p,i)=>p.view&&(!i||parts[i-1].key!==p.key||parts[i-1].sentence!==p.sentence)?[i]:[]);
function tafsirControls(){
 const has=!!job?.parts?.some(p=>p.view);
 for(const id of ["prevSentence","pauseTafsir","nextSentence"])$(id).disabled=!has;
 $("pauseTafsir").textContent=has&&job.paused?"▶ Resume":"⏸ Pause";
}
function showReading(on){
 if(!on)unlight();
 $("skipRead").hidden=!on;tafsirControls();
 if(!on)$("state").textContent=running?"Playing":"Paused";
}
function discardReading(){
 if(!job)return;
 job=null;silence();showReading(false);
}
function pauseReading(){
 if(!job)return;
 job.paused=true;job.run++;silence();$("state").textContent="Paused";tafsirControls();
}
function resumeReading(){
 job.paused=false;tafsirControls();
 if(job.parts)speakNext(job);
}
function endReading(j){
 if(job!==j)return;
 job=null;silence();showReading(false);j.done?.();
}
function startReading(build,done,from=0){
 discardReading();
 const j=job={parts:null,i:from,run:0,paused:false,done};
 showReading(true);$("state").textContent="Reading";
 build().then(parts=>{
  if(job!==j)return;
  j.parts=parts;tafsirControls();if(!j.paused)speakNext(j);
 }).catch(e=>{toast("Could not read aloud: "+e.message);endReading(j)});
}
function voiceFor(lang){
 let voices=(synth?.getVoices()||[]).filter(v=>v.lang.toLowerCase().split(/[-_]/)[0]===lang);
 if(lang==="bn"){
  // Bangladeshi voices first, then the chosen female or male one where its name is known.
  const name=$("bnVoice").value==="male"?/pradeep|bashkar/i:/nabanita|tanishaa/i;
  const score=v=>(/natural|neural|premium|enhanced/i.test(v.name)?4:0)+(/bd$/i.test(v.lang)?2:0)+(name.test(v.name)?1:0);
  return voices.sort((a,b)=>score(b)-score(a))[0];
 }
 return voices.find(v=>/natural|neural|premium|enhanced|google/i.test(v.name))||voices.find(v=>v.default)||voices[0];
}
// The tafsir has its own reading speed.
const speedOf=part=>+$(part.view?"tafsirSpeed":"voiceSpeed").value;
function speakNext(j){
 if(job!==j||j.paused)return;
 const part=j.parts[j.i];
 if(!part)return endReading(j);
 silence();
 const run=++j.run,current=()=>job===j&&j.run===run&&!j.paused;
 const show=voiceName=>$("state").textContent=`Reading ${part.label} · ${voiceName}`;
 const next=()=>{
  if(!current())return;
  // A tafsir counts as heard only after its last piece.
  if(part.key&&j.parts[j.i+1]?.key!==part.key)tafsirHeard.add(part.key);
  j.i++;speakNext(j);
 };
 const fail=()=>{
  if(!current())return;
  toast(`No ${part.lang==="bn"?"Bangla":"English"} voice is available. Check your internet connection or install a voice.`);
  // Skip that language and keep going, so the recitation is not stuck.
  j.parts=j.parts.filter((p,i)=>i<j.i||p.lang!==part.lang);speakNext(j);
 };
 // Play sound from an online voice. otherwise: what to try if that fails.
 const online=async(engine,voiceName,otherwise)=>{
  if(!current())return;
  show(voiceName);
  let url;
  try{url=engine==="azure"?await api.azureSpeech(part.text,$("bnVoice").value):api.googleSpeech(part.text,part.lang,engine==="proxy")}
  catch{if(current())otherwise();return}
  if(!current())return;
  let failed=false;
  const giveUp=()=>{if(!failed&&current()){failed=true;otherwise()}};
  voiceAudio.src=url;
  voiceAudio.defaultPlaybackRate=voiceAudio.playbackRate=speedOf(part);voiceAudio.volume=+$("volume").value;
  voiceAudio.onended=next;voiceAudio.onerror=giveUp;
  // The end of each clip is usually a short silence.
  voiceAudio.onplaying=()=>{if(current())follow(part,()=>voiceAudio.currentTime/Math.max(.5,voiceAudio.duration-.4))};
  voiceAudio.play().then(()=>{
   // Fetch the following Azure piece now, to shorten the gap before it.
   const after=j.parts[j.i+1];
   if(engine==="azure"&&after?.lang===part.lang)api.azureSpeech(after.text,$("bnVoice").value).catch(()=>{});
  }).catch(e=>{
   if(!current())return;
   if(e.name==="NotAllowedError"){stop();toast("The browser blocked the sound. Press Play again.")}
   else giveUp();
  });
 };
 // Straight to Google first, then through the Vercel forwarding rule.
 const google=()=>online("google","Google",()=>online("proxy","Google",fail));
 const local=()=>{
  if(!current())return;
  const voice=voiceFor(part.lang);
  if(!voice)return google();
  show(voice.name.replace(/^Microsoft | Online.*| - .*/g,""));
  utterance=new SpeechSynthesisUtterance(part.text);
  utterance.voice=voice;utterance.lang=voice.lang;
  utterance.rate=speedOf(part);utterance.volume=+$("volume").value;
  utterance.onend=next;utterance.onerror=google;
  utterance.onstart=()=>{
   const begun=performance.now(),seconds=part.text.length/(13*utterance.rate);
   if(current())follow(part,()=>(performance.now()-begun)/1000/seconds);
  };
  // Exact word positions, from the voices that send them.
  utterance.onboundary=e=>{
   if(!current()||!part.marks||e.name==="sentence")return;
   clearInterval(followTimer);
   light(part,part.marks.findLast(m=>m.start<=e.charIndex)||part.marks[0]);
  };
  synth.speak(utterance);
 };
 if(part.lang!=="bn")return local();
 if(!api.azureSettings())return local();
 online("azure","Azure",()=>{toast("The Azure voice did not answer, so another voice is reading.");local()});
}
// On demand, from the buttons: the recitation pauses and does not restart by itself.
function readNow(ayah){
 stop();discardReading();tafsirHeard.clear();
 let want=chosen();
 if(!readingOn())want={readEn:$("enToggle").checked,readBn:$("bnToggle").checked};
 if(!Object.values(want).some(Boolean))return toast("Tick a translation or tafsir to read.");
 startReading(()=>ayahParts(ayah,want));
}
$("readTafsirNow").onclick=()=>{
 if(!verses.length)return;
 stop();discardReading();tafsirHeard.clear();
 const surah=selected+1,ayah=currentAyah(),lang=tafsirLang;
 startReading(()=>tafsirParts(surah,ayah,lang));
};
function moveSentence(step){
 if(!job?.parts)return;
 const starts=sentenceStarts(job.parts);
 let target;
 if(step>0){
  target=starts.find(i=>i>job.i);
  if(target===undefined){
   // Past the last sentence: go on to whatever follows this tafsir.
   target=job.parts.findIndex((p,i)=>i>job.i&&!p.view);
   if(target<0){if(job.paused)discardReading();else endReading(job);return}
  }
 }else{
  const here=starts.findLastIndex(i=>i<=job.i);
  if(here<0)return;
  target=starts[Math.max(0,here-1)];
 }
 job.i=target;job.run++;silence();
 if(!job.paused)return speakNext(job);
 const part=job.parts[target];
 if(part.marks)light(part,part.marks[0]);
}
$("prevSentence").onclick=()=>moveSentence(-1);
$("nextSentence").onclick=()=>moveSentence(1);
$("pauseTafsir").onclick=()=>{
 if(!job)return;
 // A reading that the recitation waits for pauses and resumes along with it.
 if(!job.paused)return job.done?stop():pauseReading();
 if(job.done){setRunning(true);waiting=true}
 resumeReading();
};
// A new speed applies at once. Browser voices have to start the piece again.
function changeSpeed(){
 const part=job?.parts?.[job.i];
 if(!part||job.paused)return;
 if(!voiceAudio.paused)voiceAudio.playbackRate=speedOf(part);
 else if(utterance){job.run++;speakNext(job)}
}
$("voiceSpeed").onchange=changeSpeed;
$("tafsirSpeed").value=read("tafsirSpeed","1");
$("tafsirSpeed").onchange=()=>{write("tafsirSpeed",$("tafsirSpeed").value);changeSpeed()};
// Tap a sentence in the Tafsir box to read from its beginning.
$("tafsirText").onclick=e=>{
 const group=e.target.closest(".sent"),word=view.words.indexOf(e.target);
 // A tap on the space between two words still counts for their sentence.
 const t=group?+group.dataset.first:word;
 // Selecting text to copy it is not a tap.
 if(t<0||String(getSelection()))return;
 // The first piece of the sentence holding this word, or of the next one after Arabic.
 const startIn=(parts,mine)=>{
  const hit=parts.find(p=>mine(p)&&p.marks.some(m=>m.t>=t));
  return hit?parts.findIndex(p=>mine(p)&&p.sentence===hit.sentence):-1;
 };
 const at=job?.parts?startIn(job.parts,p=>p.key===view.key&&p.view):-1;
 if(at>=0){
  // Already being read: move there, keeping the recitation waiting as before.
  job.i=at;job.tab=undefined;job.run++;silence();
  if(!job.paused)return speakNext(job);
  if(job.done){setRunning(true);waiting=true}
  return resumeReading();
 }
 const shownAs={key:view.key,lang:view.lang,text:view.text,ref:$("tafsirRef").textContent};
 const parts=readingParts(shownAs),from=startIn(parts,()=>true);
 if(from<0)return toast("Arabic is not read aloud. Tap a translated sentence.");
 stop();discardReading();
 startReading(async()=>parts,undefined,from);
};
$("skipRead").onclick=()=>{
 if(!job)return;
 if(job.paused)discardReading();else endReading(job);
};
const savedRead=read("read",{});
for(const id of readSettings){
 $(id).checked=!!savedRead[id];
 $(id).onchange=()=>{tafsirHeard.clear();write("read",chosen())};
}
$("tafsirScroll").checked=read("tafsirScroll",true);
$("tafsirScroll").onchange=()=>write("tafsirScroll",$("tafsirScroll").checked);
$("bnVoice").value=read("bnVoice","female");
$("bnVoice").onchange=()=>write("bnVoice",$("bnVoice").value);
synth?.getVoices(); // ask early: some browsers load the voice list late
addEventListener("pagehide",silence);

// ---- Azure key: kept only in this browser ----
const savedAzure=read("azure",{});
for(const [id,name] of [["azureRegion","region"],["azureKey","key"]]){
 $(id).value=savedAzure[name]||"";
 $(id).onchange=()=>write("azure",{region:$("azureRegion").value.trim().toLowerCase(),key:$("azureKey").value.trim()});
}

// ---- surah index and sidebar ----
function renderIndex(){
 const q=$("filter").value.trim().toLowerCase();$("surahList").replaceChildren();
 surahs.forEach(([name,arabic],i)=>{
  if(q&&!name.toLowerCase().includes(q)&&!arabic.includes(q)&&!String(i+1).startsWith(q))return;
  const b=el("button");b.append(el("span","",`${i+1}. ${name}`),el("span","ar",arabic));
  b.onclick=()=>{$("indexDialog").close();loadSurah(i)};$("surahList").append(b);
 });
}
$("filter").oninput=renderIndex;
document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>b.closest("dialog").close());
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>{
 document.querySelectorAll("nav button").forEach(x=>x.classList.toggle("on",x===b));
 const to=b.dataset.go;
 if(to==="index"){renderIndex();$("indexDialog").showModal()}
 else if(to==="prayer")$("prayerDialog").showModal();
 else if(to==="top")scrollTo({top:0,behavior:"smooth"});
 else if(to==="player")$("play").focus();
 else{$(to).scrollIntoView({behavior:"smooth",block:"start"});if(to==="notes")$("notes").focus({preventScroll:true})}
});

// ---- prayer times and Qibla ----
let prayer=read("prayer",null),timings=null,timingsDay="";
async function loadPrayer(){
 if(!prayer)return;
 try{
  timings=await api.prayer(prayer.city,prayer.country);
  timingsDay=dayKey(new Date());
  $("prayerTimes").replaceChildren(...Object.entries(timings).map(([n,t])=>el("p","",`${n}: ${t}`)));
  nextPrayer();
 }catch(e){$("prayerTimes").textContent="Could not load prayer times: "+e.message}
}
function nextPrayer(){
 if(!timings)return;
 if(timingsDay!==dayKey(new Date())){timings=null;return loadPrayer()}
 const d=new Date(),now=d.getHours()*60+d.getMinutes();
 const list=Object.entries(timings),minutes=t=>+t.slice(0,2)*60+ +t.slice(3,5);
 const [name,time]=list.find(([,t])=>minutes(t)>now)||list[0];
 $("nextPrayer").textContent=`${name} ${time}`;
}
setInterval(nextPrayer,30000);
$("prayerChip").onclick=()=>$("prayerDialog").showModal();
$("cityForm").onsubmit=e=>{e.preventDefault();prayer={city:$("city").value.trim(),country:$("country").value.trim()};write("prayer",prayer);$("prayerTimes").textContent="Loading…";loadPrayer()};
$("qibla").onclick=()=>{
 $("qiblaText").textContent="Finding your location…";
 if(!navigator.geolocation)return $("qiblaText").textContent="This browser cannot share a location.";
 navigator.geolocation.getCurrentPosition(p=>{
  const r=Math.PI/180,lat=p.coords.latitude*r,d=(39.8262-p.coords.longitude)*r,k=21.4225*r;
  const bearing=(Math.atan2(Math.sin(d),Math.cos(lat)*Math.tan(k)-Math.sin(lat)*Math.cos(d))/r+360)%360;
  $("qiblaText").textContent=`${bearing.toFixed(1)}° clockwise from true north`;
 },()=>$("qiblaText").textContent="Location permission was not given.");
};

// ---- layout ----
let layout=read("layout",{});
const boxes=[...document.querySelectorAll(".box")];
const zones=[...document.querySelectorAll(".zone")];
const boxById=id=>boxes.find(b=>b.dataset.box===id);
const defaultOrder=Object.fromEntries(zones.map(z=>[z.id,[...z.children].map(b=>b.dataset.box)]));
function saveOrder(){
 layout.order=Object.fromEntries(zones.map(z=>[z.id,[...z.children].map(b=>b.dataset.box)]));
 write("layout",layout);
}
const sliders=[...document.querySelectorAll("#layout input[data-var]")];
const defaults=sliders.map(i=>i.value);
function applyLayout(){
 sliders.forEach((input,i)=>{
  const name=input.dataset.var,value=layout.vars?.[name];
  input.value=value??defaults[i];
  if(value===undefined)document.documentElement.style.removeProperty(name);
  else document.documentElement.style.setProperty(name,value+input.dataset.unit);
 });
 for(const zone of zones)for(const id of (layout.order||defaultOrder)[zone.id]||[]){
  const box=boxById(id);if(box)zone.append(box);
 }
 for(const box of boxes){
  const size=layout.sizes?.[box.dataset.box];
  box.style.width=size?.w||"";box.style.height=size?.h||"";
  box.classList.toggle("sized",!!size);
  box.hidden=!!layout.hidden?.includes(box.dataset.box);
  $("show-"+box.dataset.box).checked=!box.hidden;
 }
}
for(const box of boxes){
 const label=el("label"),check=el("input");
 check.type="checkbox";check.id="show-"+box.dataset.box;
 check.onchange=()=>{
  const hidden=new Set(layout.hidden||[]);
  check.checked?hidden.delete(box.dataset.box):hidden.add(box.dataset.box);
  layout.hidden=[...hidden];write("layout",layout);applyLayout();
  if(box.id==="tafsirCard"&&check.checked)queueTafsir();
 };
 label.append(check,box.dataset.name);$("shown").append(label);
}
let drag=null;
function moveBox(x,y){
 const under=document.elementFromPoint(x,y),box=drag.box;
 const target=under?.closest(".zone>.box");
 if(target&&target!==box){
  const r=target.getBoundingClientRect();
  // Side by side boxes swap by left or right half, full-width ones by top or bottom.
  const narrow=r.width<target.parentElement.clientWidth*.75;
  const after=narrow?x>r.left+r.width/2:y>r.top+r.height/2;
  const next=after?target.nextElementSibling:target;
  if(next!==box)target.parentElement.insertBefore(box,next);
 }else if(!target){
  const zone=under?.closest(".zone");
  if(zone&&zone!==box.parentElement)zone.append(box);
 }
}
function onDrag(e){
 if(!drag)return;
 const {box,kind,rect,x,y}=drag;
 if(kind==="size"){
  box.style.width=Math.max(160,Math.min(box.parentElement.clientWidth,rect.width+e.clientX-x))+"px";
  box.style.height=Math.max(90,rect.height+e.clientY-y)+"px";
  box.classList.add("sized");
 }else moveBox(e.clientX,e.clientY);
 if(e.clientY<60)scrollBy(0,-18);else if(e.clientY>innerHeight-60)scrollBy(0,18);
}
function endDrag(){
 if(!drag)return;
 const {box,kind}=drag;drag=null;
 box.classList.remove("moving");document.body.classList.remove("dragging");
 if(kind==="size"){
  layout.sizes={...layout.sizes,[box.dataset.box]:{w:box.style.width,h:box.style.height}};
  write("layout",layout);
 }else saveOrder();
}
addEventListener("pointermove",onDrag);
addEventListener("pointerup",endDrag);
addEventListener("pointercancel",endDrag);
for(const box of boxes){
 for(const [kind,cls,text,title] of [["move","move-grip","⠿ Move","Drag to move this box"],["size","size-grip","◢","Drag to resize this box"]]){
  const grip=el("div",cls,text);grip.title=title;
  grip.onpointerdown=e=>{
   if(e.button)return;
   e.preventDefault();
   drag={box,kind,x:e.clientX,y:e.clientY,rect:box.getBoundingClientRect()};
   document.body.classList.add("dragging");
   if(kind==="move")box.classList.add("moving");
  };
  kind==="move"?box.prepend(grip):box.append(grip);
 }
}
for(const input of sliders)input.oninput=()=>{
 layout.vars={...layout.vars,[input.dataset.var]:input.value};write("layout",layout);applyLayout();
};
function arrange(on){$("layout").hidden=!on;document.body.classList.toggle("arranging",on)}
$("customize").onclick=()=>arrange($("layout").hidden);
$("layoutDone").onclick=()=>arrange(false);
$("layoutReset").onclick=()=>{layout={};write("layout",layout);applyLayout()};
applyLayout();

// ---- start ----
for(const [id,n] of [["miniWave",22],["cardWave",60],["trackWave",90]])
 for(let i=0;i<n;i++){const bar=el("i");bar.style.setProperty("--h",`${15+Math.abs(Math.sin(i*.7)*Math.cos(i*.23))*80}%`);bar.style.setProperty("--d",`-${(i%9)/9}s`);if(i>n/2)bar.style.setProperty("--c","var(--gold)");$(id).append(bar)}
if(prayer){$("city").value=prayer.city;$("country").value=prayer.country;loadPrayer()}
streak(false);
$("startButton").onclick=()=>{$("start").hidden=true;go(pos)};
loadSurah(54,1,true);
