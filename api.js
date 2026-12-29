// Everything the Python server used to do, now in the browser.
"use strict";
const api=(()=>{
 const RECITER=7; // Mishary Rashid Alafasy
 // [direct address, forwarding path defined in vercel.json]
 const QDC=["https://api.qurancdn.com/api/qdc","proxy/qdc"];
 const TEXT=["https://api.alquran.cloud/v1","proxy/text"];
 const PRAYER=["https://api.aladhan.com/v1","proxy/prayer"];
 const TTS=["https://translate.google.com/translate_tts","proxy/tts"];
 const TAFSIRS={en:"en-tafisr-ibn-kathir",bn:"bn-tafseer-ibn-e-kaseer"};
 const AZURE_VOICES={female:"bn-BD-NabanitaNeural",male:"bn-BD-PradeepNeural"};

 async function fetchJSON([direct,proxy],path){
  let error;
  for(const base of [direct,proxy]){
   try{
    const response=await fetch(base+path);
    if(response.ok)return await response.json();
    error??=new Error(`The online request failed (${response.status})`);
   }catch{error??=new Error("The online request failed. Check your internet connection.")}
  }
  throw error;
 }
 // Remember answers, but not failures, so that trying again works.
 const cache=new Map();
 function once(key,make){
  if(!cache.has(key))cache.set(key,make().catch(e=>{cache.delete(key);throw e}));
  return cache.get(key);
 }

 const translation=(number,edition)=>once(`tr:${number}:${edition}`,async()=>
  (await fetchJSON(TEXT,`/surah/${number}/${edition}`)).data.ayahs.map(a=>a.text));

 // {"ayah:position": [start_ms, end_ms]} from the reciter's timings.
 function wordTimes(audioFile){
  const times={};
  for(const verse of audioFile.verse_timings){
   const ayah=+verse.verse_key.split(":")[1];
   for(const s of verse.segments||[])
    // Keep the first time a word is recited.
    if(s.length>=3&&s[2]>s[1])times[`${ayah}:${+s[0]}`]??=[s[1],s[2]];
  }
  return times;
 }

 const recitation=number=>once("surah:"+number,async()=>{
  const audio=(await fetchJSON(QDC,`/audio/reciters/${RECITER}/audio_files?chapter=${number}&segments=true`)).audio_files[0];
  const times=wordTimes(audio),verses=[];
  for(let page=1;page;){
   const data=await fetchJSON(QDC,`/verses/by_chapter/${number}?words=true&language=en&word_fields=text_uthmani&per_page=50&page=${page}`);
   for(const verse of data.verses){
    const ayah=verse.verse_number;
    const words=verse.words.filter(w=>w.char_type_name==="word").map(w=>{ // skip the ayah-number symbol
     const [start,end]=times[`${ayah}:${w.position}`]||[null,null];
     return {text:w.text_uthmani||w.text||"",meaning:w.translation?.text||"",translit:w.transliteration?.text||"",start,end};
    });
    verses.push({ayah,words});
   }
   page=data.pagination?.next_page;
  }
  return {audio:audio.audio_url,intro_end:audio.verse_timings[0].timestamp_from,verses};
 });

 async function surah(number){
  const data=await recitation(number);
  const verses=data.verses.map(v=>({...v,words:v.words.map(w=>({...w})),english:"",bangla:""}));
  let translated=true;
  await Promise.all([["english","en.sahih"],["bangla","bn.bengali"]].map(async([key,edition])=>{
   try{(await translation(number,edition)).forEach((text,i)=>{if(verses[i])verses[i][key]=text})}
   catch(e){console.warn(`Could not load the ${key} translation:`,e);translated=false} // recitation still works
  }));
  return {...data,verses,translated};
 }

 // Turn tafsir HTML into plain text, keeping paragraph breaks.
 function plainText(markup){
  const stripped=markup.replace(/<\/(p|h\d|div|li)>|<br\s*\/?>/gi,"\n\n").replace(/<[^>]+>/g,"");
  const decoder=document.createElement("textarea");
  decoder.innerHTML=stripped;
  return decoder.value.replace(/\n\s*\n+/g,"\n\n").trim();
 }
 const tafsir=(key,lang)=>once(`tafsir:${key}:${lang}`,async()=>
  plainText((await fetchJSON(QDC,`/tafsirs/${TAFSIRS[lang]}/by_ayah/${key}`)).tafsir.text||""));

 async function prayer(city,country){
  const timings=(await fetchJSON(PRAYER,`/timingsByCity?${new URLSearchParams({city,country})}`)).data.timings;
  return Object.fromEntries(["Fajr","Dhuhr","Asr","Maghrib","Isha"].map(n=>[n,timings[n].slice(0,5)]));
 }

 // Google Translate's unofficial speech address: it may limit heavy use or stop working.
 const googleSpeech=(text,lang,viaProxy)=>`${TTS[viaProxy?1:0]}?${new URLSearchParams({ie:"UTF-8",client:"tw-ob",tl:lang,q:text})}`;

 function azureSettings(){
  try{
   const {region,key}=JSON.parse(localStorage.getItem("quran-azure"));
   // The region becomes part of the web address, so allow only plain names.
   return /^[a-z0-9]+$/.test(region)&&key?{region,key}:null;
  }catch{return null}
 }
 const escapeXML=s=>s.replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
 const azureSpeech=(text,voice)=>once(`azure:${voice}:${text}`,async()=>{
  const {region,key}=azureSettings();
  const response=await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`,{
   method:"POST",
   headers:{"Ocp-Apim-Subscription-Key":key,"Content-Type":"application/ssml+xml","X-Microsoft-OutputFormat":"audio-24khz-96kbitrate-mono-mp3"},
   body:`<speak version='1.0' xml:lang='bn-BD'><voice name='${AZURE_VOICES[voice]}'>${escapeXML(text)}</voice></speak>`});
  if(!response.ok)throw new Error("Azure "+response.status);
  return URL.createObjectURL(await response.blob());
 });

 return {surah,tafsir,prayer,googleSpeech,azureSettings,azureSpeech};
})();
