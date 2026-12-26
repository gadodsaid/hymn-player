"use strict";
/* مساعد عازف الترانيم — نسخة مستقلة قابلة للتثبيت */
const NOTES = ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];
const FLAT = {Db:"C#",Eb:"D#",Gb:"F#",Ab:"G#",Bb:"A#"};
const BANNED = ["العذراء","عذراء","القديسين","قديسين","القديسة","شفاعة القديس","أم النور","والدة الإله","مريم العذراء"];
const SOURCES = [
 {id:"zamar",name:"زامار",url:"https://zamarapp.com/",role:"الكوردات المضمونة ونقل المفتاح",grade:"موثّقة",cls:"verified",search:"https://zamarapp.com/ar/?s="},
 {id:"praisewithus",name:"سبّح معنا",url:"https://www.praisewithus.com/",role:"مقارنة وتحقق — كلمات وكوردات PDF بإذن أصحاب الترانيم",grade:"موثّقة",cls:"verified",search:"https://www.praisewithus.com/?s="},
 {id:"taranim",name:"ترانيم عربية",url:"https://taranimarabia.org/allsongschords",role:"مقارنة وتحقق — كوردات مراجعة بعناية",grade:"موثّقة",cls:"verified",search:"https://taranimarabia.org/?s="},
 {id:"chordat",name:"كوردات",url:"https://chordat.com/",role:"أرشيف احتياطي — يحتاج مراجعة سمعية",grade:"أرشيف",cls:"archive",search:"https://chordat.com/?s="},
 {id:"tasbe7na",name:"تسبيحنا",url:"https://tasbe7na.com/",role:"الكلمات والعرض والمقامات",grade:"كلمات وعرض",cls:"archive",search:"https://tasbe7na.com/web/"},
 {id:"annamu",name:"النمو في المسيح",url:"https://annamu-fi-almassih.com/",role:"اكتشاف وإحالة فقط",grade:"إحالة",cls:"archive",search:"https://annamu-fi-almassih.com/?s="},
 {id:"arabicbible",name:"صوتيات الخدمة العربية",url:"https://audio.arabicbible.com/songs.php",role:"اكتشاف واستماع وإحالة فقط",grade:"إحالة",cls:"archive",search:"https://audio.arabicbible.com/songs.php"},
 {id:"almsa",name:"اللمسة الشافية",url:"https://almsa-one.blogspot.com/",role:"اكتشاف عناوين وكلمات فقط مع فرز يدوي",grade:"إحالة",cls:"archive",search:"https://almsa-one.blogspot.com/search?q="}
];
const VERSES = {
 "تسبيح وعبادة":{text:"اعْبُدُوا الرَّبَّ بِفَرَحٍ. ادْخُلُوا إِلَى حَضْرَتِهِ بِتَرَنُّمٍ.",ref:"المزمور 100: 2"},
 "شكر وحمد":{text:"كُلُّ نَسَمَةٍ فَلْتُسَبِّحِ الرَّبَّ. هَلِّلُويَا.",ref:"المزمور 150: 6"},
 "صلاة وتكريس":{text:"هَلُمَّ نَسْجُدُ وَنَرْكَعُ وَنَجْثُو أَمَامَ الرَّبِّ خَالِقِنَا",ref:"المزمور 95: 6"},
 "خلاص ونعمة":{text:"الرَّبُّ رَاعِيَّ فَلاَ يُعْوِزُنِي شَيْءٌ.",ref:"المزمور 23: 1"},
 "ميلاد":{text:"فَقَالَ لَهُمُ الْمَلاَكُ: «لاَ تَخَافُوا! فَهَا أَنَا أُبَشِّرُكُمْ بِفَرَحٍ عَظِيمٍ يَكُونُ لِجَمِيعِ الشَّعْبِ: أَنَّهُ وُلِدَ لَكُمُ الْيَوْمَ فِي مَدِينَةِ دَاوُدَ مُخَلِّصٌ هُوَ الْمَسِيحُ الرَّبُّ.",ref:"لوقا 2: 10-11"},
 "قيامة":{text:"لَيْسَ هُوَ ههُنَا، لكِنَّهُ قَامَ! اُذْكُرْنَ كَيْفَ كَلَّمَكُنَّ وَهُوَ بَعْدُ فِي الْجَلِيلِ",ref:"لوقا 24: 6"},
 "أطفال":{text:"مِنْ أَفْوَاهِ الأَطْفَالِ وَالرُّضَّعِ أَسَّسْتَ حَمْدًا بِسَبَبِ أَضْدَادِكَ، لِتَسْكِيتِ عَدُوٍّ وَمُنْتَقِمٍ.",ref:"المزمور 8: 2"},
 "مناسبات":{text:"مَعُونَتِي مِنْ عِنْدِ الرَّبِّ، صَانِعِ السَّمَاوَاتِ وَالأَرْضِ.",ref:"المزمور 121: 2"},
 "أخرى":{text:"اَللهُ لَنَا مَلْجَأٌ وَقُوَّةٌ. عَوْنًا فِي الضِّيقَاتِ وُجِدَ شَدِيدًا.",ref:"المزمور 46: 1"}
};
function L(text,chords){return{text,chords:chords||[]};}
const STARTER = [
 {id:"ps100",title:"اعبدوا الرب بفرح",category:"تسبيح وعبادة",key:"G",tempo:96,source:"suggested",sourceUrl:"",youtube:"",origin:"نص المزمور 100 — فاندايك، مشاع عام",lines:[L("اعبدوا الرب بفرح",["G","C"]),L("ادخلوا إلى حضرته بترنم",["D","G"]),L("اعلموا أن الرب هو الله",["Em","C"]),L("هو صنعنا وله نحن",["D","G"])]},
 {id:"ps23",title:"الرب راعيّ",category:"خلاص ونعمة",key:"D",tempo:72,source:"suggested",sourceUrl:"",youtube:"",origin:"نص المزمور 23 — فاندايك، مشاع عام",lines:[L("الرب راعيّ فلا يعوزني شيء",["D","G"]),L("في مراعٍ خضر يربضني",["Bm","A"]),L("إلى مياه الراحة يوردني",["G","D"]),L("يرد نفسي يهديني إلى سبل البر",["Em","A","D"])]},
 {id:"ps150",title:"كل نسمة فلتسبح الرب",category:"شكر وحمد",key:"C",tempo:112,source:"suggested",sourceUrl:"",youtube:"",origin:"نص المزمور 150 — فاندايك، مشاع عام",lines:[L("سبحوا الله في قدسه",["C","F"]),L("سبحوه في فلك قوته",["G","C"]),L("سبحوه على قواته",["Am","F"]),L("كل نسمة فلتسبح الرب هللويا",["G","C"])]},
 {id:"ps121",title:"أرفع عيني إلى الجبال",category:"صلاة وتكريس",key:"Am",tempo:76,source:"suggested",sourceUrl:"",youtube:"",origin:"نص المزمور 121 — فاندايك، مشاع عام",lines:[L("أرفع عيني إلى الجبال",["Am","F"]),L("من حيث يأتي عوني",["C","G"]),L("معونتي من عند الرب",["Am","F"]),L("صانع السماوات والأرض",["E","Am"])]},
 {id:"ps95",title:"هلم نسجد ونركع",category:"تسبيح وعبادة",key:"E",tempo:84,source:"suggested",sourceUrl:"",youtube:"",origin:"نص المزمور 95 — فاندايك، مشاع عام",lines:[L("هلم نرنم للرب",["E","A"]),L("نهتف لصخرة خلاصنا",["B","E"]),L("هلم نسجد ونركع",["C#m","A"]),L("ونجثو أمام الرب خالقنا",["B","E"])]},
 {id:"ps46",title:"الله لنا ملجأ وقوة",category:"مناسبات",key:"A",tempo:80,source:"suggested",sourceUrl:"",youtube:"",origin:"نص المزمور 46 — فاندايك، مشاع عام",lines:[L("الله لنا ملجأ وقوة",["A","D"]),L("عونًا في الضيقات وجد شديدًا",["E","A"]),L("لذلك لا نخشى ولو تزحزحت الأرض",["F#m","D"]),L("الرب معنا ملجأنا إله يعقوب",["E","A"])]}
];

/* ===== منطق قابل للاختبار ===== */
function normRoot(r){return FLAT[r]||r;}
function transposeChord(chord,semi){
  const m=String(chord).trim().match(/^([A-G](?:#|b)?)(.*)$/);
  if(!m)return chord;
  let root=normRoot(m[1]);let rest=m[2]||"";
  let bass="";
  const slash=rest.indexOf("/");
  if(slash>=0){bass=rest.slice(slash+1);rest=rest.slice(0,slash);}
  const idx=NOTES.indexOf(root);if(idx<0)return chord;
  let out=NOTES[(idx+semi%12+12)%12]+rest;
  if(bass){const bm=bass.match(/^([A-G](?:#|b)?)(.*)$/);if(bm){const bi=NOTES.indexOf(normRoot(bm[1]));if(bi>=0)out+="/"+NOTES[(bi+semi%12+12)%12]+bm[2];}}
  return out;
}
function transposeKey(key,semi){return transposeChord(key,semi);}
function isExcluded(text){
  const t=String(text||"");
  return BANNED.some(w=>t.includes(w));
}
const FLOW={"تسبيح وعبادة":1,"شكر وحمد":2,"ميلاد":2,"قيامة":2,"أطفال":3,"خلاص ونعمة":4,"مناسبات":4,"أخرى":5,"صلاة وتكريس":6};
function keyDistance(a,b){
  const pa=String(a).match(/^([A-G](?:#|b)?)(m?)/),pb=String(b).match(/^([A-G](?:#|b)?)(m?)/);
  if(!pa||!pb)return 6;
  let d=Math.abs(NOTES.indexOf(normRoot(pa[1]))-NOTES.indexOf(normRoot(pb[1])));
  d=Math.min(d,12-d);
  if((pa[2]==="m")!==(pb[2]==="m"))d+=1;
  return d;
}
function suggestOrder(hymns){
  const arr=[...hymns];
  arr.sort((a,b)=>{
    const fa=FLOW[a.category]||5,fb=FLOW[b.category]||5;
    if(fa!==fb)return fa-fb;
    return (b.tempo||80)-(a.tempo||80);
  });
  return arr.map((h,i)=>{
    let reason;
    if(i===0)reason="افتتاحية ترفع القلب بالتسبيح";
    else if(i===arr.length-1)reason="ختام يرسل الجماعة بسلام وتكريس";
    else if((FLOW[h.category]||5)>=(FLOW[arr[i-1].category]||5))reason="تدرّج طبيعي في العبادة من التسبيح إلى التأمل";
    else reason="انتقال موضوعي مناسب";
    if(i>0&&keyDistance(arr[i-1].key,h.key)<=2)reason+="، ومفتاحها قريب من السابقة";
    return{hymn:h,reason};
  });
}
function medleyPairs(ordered){
  const out=[];
  for(let i=0;i<ordered.length-1;i++){
    const a=ordered[i].hymn||ordered[i],b=ordered[i+1].hymn||ordered[i+1];
    const kd=keyDistance(a.key,b.key),td=Math.abs((a.tempo||80)-(b.tempo||80));
    const sameCat=a.category===b.category;
    if(kd<=2&&td<=18){
      out.push({from:a,to:b,score:(sameCat?2:0)+(2-kd)+(td<=8?1:0),
        how:kd===0?"نفس المفتاح تقريبًا: ادخل مباشرة من آخر كورد في الأولى إلى أول كورد في التالية دون توقف":
            "المفتاحان متقاربان: اعزف كوردًا وسيطًا أو انقل مفتاح التالية "+kd+" نصف درجة لتتصل بسلاسة",
        tempo:td<=8?"الإيقاعان متقاربان جدًا":"قرّب الإيقاع تدريجيًا في آخر سطر من الأولى"});
    }
  }
  return out;
}
function parseLyrics(raw){
  const rows=String(raw||"").split(/\r?\n/);
  const lines=[];const chordRe=/^[A-G](?:#|b)?(?:m|maj|min|dim|aug|sus|add)?\d*(?:\/[A-G](?:#|b)?)?$/;
  for(let i=0;i<rows.length;i++){
    const row=rows[i].trim();if(!row)continue;
    if(row.includes("[")){
      const chords=[...row.matchAll(/\[([^\]]+)\]/g)].map(m=>m[1].trim());
      lines.push(L(row.replace(/\[[^\]]+\]/g,"").trim(),chords));
    }else{
      const toks=row.split(/\s+/);
      if(toks.length&&toks.every(t=>chordRe.test(t))&&i+1<rows.length&&rows[i+1].trim()){
        lines.push(L(rows[i+1].trim(),toks));i++;
      }else lines.push(L(row,[]));
    }
  }
  return lines;
}
function normAr(t){
  return String(t||"")
    .replace(/[\u064B-\u0652\u0640]/g,"")
    .replace(/[إأآا]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه")
    .replace(/ؤ/g,"و").replace(/ئ/g,"ي").trim().toLowerCase();
}
function searchHymns(list,q,cat,favIds){
  const nq=normAr(q);
  return (list||[]).filter(h=>
    (!cat||cat==="الكل"||h.category===cat)&&
    (!favIds||favIds.has(h.id))&&
    !isExcluded(h.title)&&
    (!nq||normAr(h.title).includes(nq)||normAr(h.category).includes(nq)||
     h.lines.some(l=>normAr(l.text).includes(nq))));
}
const SCREENS=["home","library","hymn","singer","verses","sources","add","backup"];
function hymnPlainText(h,semi,withChords){
  semi=semi||0;
  let out=h.title+"\nالمفتاح: "+transposeKey(h.key,semi)+"\n\n";
  h.lines.forEach(l=>{
    if(withChords&&l.chords.length)out+=l.chords.map(c=>transposeChord(c,semi)).join("   ")+"\n";
    out+=l.text+"\n";
  });
  return out.trim();
}
if(typeof module!=="undefined"&&module.exports){
  module.exports={transposeChord,transposeKey,isExcluded,suggestOrder,medleyPairs,parseLyrics,hymnPlainText,keyDistance,normAr,searchHymns,SCREENS,STARTER,SOURCES,VERSES};
}

/* ===== واجهة ===== */
if(typeof document!=="undefined"){
const $=s=>document.querySelector(s);
const store={
  get(k,d){try{const v=localStorage.getItem("hymnapp:"+k);return v?JSON.parse(v):d;}catch(e){return d;}},
  set(k,v){try{localStorage.setItem("hymnapp:"+k,JSON.stringify(v));}catch(e){}}
};
let hymns=store.get("hymns",null);
if(!hymns){hymns=STARTER;store.set("hymns",hymns);}
hymns=hymns.filter(h=>!isExcluded(h.title)&&!h.lines.some(l=>isExcluded(l.text)));
let favorites=new Set(store.get("favorites",[]));
let setlist=store.get("setlist",[]).filter(id=>hymns.some(h=>h.id===id));
let preferred=store.get("preferred",{});
let current=null,currentSemi=0,scrollTimer=null,metroTimer=null,audioCtx=null;
function save(){store.set("hymns",hymns);store.set("favorites",[...favorites]);store.set("setlist",setlist);store.set("preferred",preferred);}
function esc(s){return String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.remove("hidden");setTimeout(()=>t.classList.add("hidden"),2200);}
async function copyText(text,msg){
  try{await navigator.clipboard.writeText(text);}
  catch(e){const ta=document.createElement("textarea");ta.value=text;document.body.appendChild(ta);ta.select();document.execCommand("copy");ta.remove();}
  toast(msg||"تم النسخ ✓");
}
function sourceOf(h){return SOURCES.find(s=>s.id===h.source)||SOURCES[7];}
function badge(h){const s=sourceOf(h);const label=h.source==="suggested"?"كوردات مقترحة — غير مضمونة":"كوردات "+s.grade+" من "+s.name;return '<span class="badge '+s.cls+'">'+esc(label)+"</span>";}
let lastOrdered=null;
function showTab(name,skipHash){
  if(!SCREENS.includes(name))name="home";
  document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t.dataset.tab===name));
  document.querySelectorAll(".panel").forEach(p=>p.classList.toggle("active",p.id==="tab-"+name));
  stopScroll();stopMetro();
  if(name==="singer"){renderSingerPicker();renderSetlist(lastOrdered);renderMedley();}
  if(name==="verses")renderVerses();
  if(name==="library")renderLibrary();
  if(!skipHash&&location.hash!=="#/"+name)history.pushState(null,"","#/"+name);
  window.scrollTo(0,0);
}
document.querySelectorAll(".tab").forEach(t=>t.addEventListener("click",()=>showTab(t.dataset.tab)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showTab(b.dataset.go)));
window.addEventListener("hashchange",()=>{
  const m=location.hash.match(/^#\/([a-z]+)(?:\/(.+))?$/);
  if(m&&m[1]==="hymn"&&m[2]&&hymns.some(h=>h.id===m[2])){openHymn(m[2],true);return;}
  showTab(m?m[1]:"home",true);
});
$("#homeSearchForm").addEventListener("submit",e=>{
  e.preventDefault();
  $("#searchInput").value=$("#homeSearchInput").value.trim();
  showTab("library");
});

function renderCategories(){
  const cats=["الكل",...new Set(hymns.map(h=>h.category))];
  $("#categoryFilter").innerHTML=cats.map(c=>'<option>'+esc(c)+"</option>").join("");
}
function renderLibrary(){
  renderCategories();
  const q=$("#searchInput").value.trim(),cat=$("#categoryFilter").value,fav=$("#favOnly").checked;
  const list=searchHymns(hymns,q,cat,fav?favorites:null);
  $("#libraryCount").textContent=q?("نتائج البحث عن «"+q+"»: "+list.length+" ترنيمة"):(list.length+" ترنيمة");
  $("#hymnList").innerHTML=list.map(h=>
    '<article class="card"><h3>'+esc(h.title)+"</h3>"+
    '<p class="meta"><span class="badge cat">'+esc(h.category)+'</span> المفتاح '+esc(preferred[h.id]?transposeKey(h.key,preferred[h.id]):h.key)+" • الإيقاع "+(h.tempo||80)+"</p>"+
    "<p>"+badge(h)+"</p>"+
    '<p class="meta">'+esc(h.lines[0]?h.lines[0].text:"")+"…</p>"+
    '<div class="row"><button class="btn primary small" data-open="'+h.id+'">افتح</button>'+
    '<button class="btn small" data-add="'+h.id+'">'+(setlist.includes(h.id)?"✓ في مكان المرنّم":"أضف لمكان المرنّم")+"</button>"+
    '<button class="btn small" data-fav="'+h.id+'">'+(favorites.has(h.id)?"★ مفضلة":"☆ مفضلة")+"</button></div></article>"
  ).join("")||'<p class="muted">لا نتائج. جرّب كلمة أخرى أو أضف ترنيمة.</p>';
  document.querySelectorAll("[data-open]").forEach(b=>b.onclick=()=>openHymn(b.dataset.open));
  document.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>{toggleChosen(b.dataset.add);renderLibrary();});
  document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{favorites.has(b.dataset.fav)?favorites.delete(b.dataset.fav):favorites.add(b.dataset.fav);save();renderLibrary();});
}
["searchInput","categoryFilter","favOnly"].forEach(id=>$("#"+id).addEventListener("input",renderLibrary));

const GUITAR={C:"x32010",D:"xx0232",E:"022100",F:"133211",G:"320003",A:"x02220",B:"x24442",Am:"x02210",Dm:"xx0231",Em:"022000",Bm:"x24432","F#m":"244222","C#m":"x46654","G#m":"466444"};
const PIANO={C:["C","E","G"],D:["D","F#","A"],E:["E","G#","B"],F:["F","A","C"],G:["G","B","D"],A:["A","C#","E"],B:["B","D#","F#"],Am:["A","C","E"],Dm:["D","F","A"],Em:["E","G","B"],Bm:["B","D","F#"],"F#m":["F#","A","C#"],"C#m":["C#","E","G#"]};
function diagrams(chords){
  const uniq=[...new Set(chords)];
  return '<div class="diagrams">'+uniq.map(c=>{
    const g=GUITAR[c],p=PIANO[c];
    return '<div class="diagram"><b dir="ltr">'+esc(c)+"</b>"+
      (g?'<div dir="ltr">غيتار: '+g+"</div>":"<div>غيتار: —</div>")+
      (p?'<div dir="ltr">بيانو: '+p.join(" – ")+"</div>":"<div>بيانو: —</div>")+"</div>";
  }).join("")+"</div>";
}
function openHymn(id,skipHash){
  current=hymns.find(h=>h.id===id);if(!current)return;
  currentSemi=preferred[id]||0;
  renderHymn();showTab("hymn",true);
  if(!skipHash)history.pushState(null,"","#/hymn/"+id);
}
$("#backBtn").onclick=()=>{showTab("library");renderLibrary();};
function renderHymn(){
  const h=current,semi=currentSemi,s=sourceOf(h),v=VERSES[h.category]||VERSES["أخرى"];
  const allChords=h.lines.flatMap(l=>l.chords.map(c=>transposeChord(c,semi)));
  const yt=h.youtube||("https://www.youtube.com/results?search_query="+encodeURIComponent("ترنيمة "+h.title));
  $("#hymnDetail").innerHTML=
   "<h2>"+esc(h.title)+"</h2>"+
   '<p class="meta"><span class="badge cat">'+esc(h.category)+"</span> "+badge(h)+
   (h.origin?' <span class="meta">'+esc(h.origin)+"</span>":"")+"</p>"+
   '<div class="verse">«'+esc(v.text)+'» <span class="ref">('+esc(v.ref)+" — فاندايك)</span> "+
   '<button class="btn small" id="readVerse">اقرأ بصوت</button></div>'+
   '<div class="row">'+
   '<a class="btn" target="_blank" rel="noopener" href="'+esc(yt)+'">استمع وشاهد على يوتيوب</a>'+
   '<button class="btn" id="copyLyrics">انسخ الكلمات</button>'+
   '<button class="btn" id="copyChords">انسخ مع الكوردات</button>'+
   '<button class="btn" id="copyLink">انسخ رابط الترنيمة</button>'+
   '<button class="btn" id="addCurrent">أضف لمكان المرنّم</button></div>'+
   "<h3>مخططات الكوردات</h3>"+diagrams(allChords)+
   '<div class="lyrics">'+h.lines.map(l=>
     '<div class="lyric-line"><div class="chord-row">'+l.chords.map(c=>"<span>"+esc(transposeChord(c,semi))+"</span>").join("")+"</div>"+esc(l.text)+"</div>"
   ).join("")+"</div>"+
   "<h3>التحقق من الكوردات في المصادر</h3>"+
   '<div class="row">'+SOURCES.filter(x=>["zamar","praisewithus","taranim","chordat"].includes(x.id)).map(x=>
     '<a class="btn small" target="_blank" rel="noopener" href="'+esc(x.search+encodeURIComponent(h.title))+'">تحقق في '+esc(x.name)+"</a>").join("")+
   (h.sourceUrl?'<a class="btn small" target="_blank" rel="noopener" href="'+esc(h.sourceUrl)+'">رابط المصدر المعتمد</a>':"")+"</div>"+
   '<div class="toolbar"><span class="key" dir="ltr">'+esc(transposeKey(h.key,semi))+"</span>"+
   '<button class="btn small" id="downSemi">− نصف درجة</button>'+
   '<button class="btn small" id="upSemi">+ نصف درجة</button>'+
   '<button class="btn small" id="saveKey">احفظ المفتاح المفضّل</button>'+
   '<button class="btn small" id="scrollBtn">تمرين تلقائي</button>'+
   '<label>سرعة التمرير <input id="scrollSpeed" type="range" min="1" max="10" value="3" style="width:110px"></label>'+
   '<button class="btn small" id="metroBtn">ميترونوم '+(h.tempo||80)+"</button></div>";
  $("#downSemi").onclick=()=>{currentSemi--;renderHymn();};
  $("#upSemi").onclick=()=>{currentSemi++;renderHymn();};
  $("#saveKey").onclick=()=>{preferred[h.id]=currentSemi;save();toast("حُفظ المفتاح المفضّل ✓");};
  $("#copyLyrics").onclick=()=>copyText(hymnPlainText(h,semi,false),"نُسخت الكلمات ✓");
  $("#copyChords").onclick=()=>copyText(hymnPlainText(h,semi,true),"نُسخت مع الكوردات ✓");
  $("#copyLink").onclick=()=>copyText(location.href.split("#")[0]+"#/hymn/"+h.id,"نُسخ الرابط ✓");
  $("#addCurrent").onclick=()=>{toggleChosen(h.id);};
  $("#readVerse").onclick=()=>{
    if(!("speechSynthesis" in window)){toast("القراءة الصوتية غير متاحة على هذا الجهاز");return;}
    const u=new SpeechSynthesisUtterance(v.text+" "+v.ref);u.lang="ar-SA";speechSynthesis.cancel();speechSynthesis.speak(u);
  };
  $("#scrollBtn").onclick=e=>{
    if(scrollTimer){stopScroll();e.target.textContent="تمرين تلقائي";}
    else{e.target.textContent="أوقف التمرير";scrollTimer=setInterval(()=>window.scrollBy(0,+$("#scrollSpeed").value),60);}
  };
  $("#metroBtn").onclick=e=>{
    if(metroTimer){stopMetro();e.target.textContent="ميترونوم "+(h.tempo||80);}
    else{e.target.textContent="أوقف الميترونوم";startMetro(h.tempo||80);}
  };
}
function stopScroll(){if(scrollTimer){clearInterval(scrollTimer);scrollTimer=null;}}
function stopMetro(){if(metroTimer){clearInterval(metroTimer);metroTimer=null;}}
function startMetro(bpm){
  audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
  const tick=()=>{const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.frequency.value=880;g.gain.setValueAtTime(.25,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+.09);o.connect(g).connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+.1);};
  tick();metroTimer=setInterval(tick,60000/bpm);
}

function toggleChosen(id){
  if(setlist.includes(id)){setlist=setlist.filter(x=>x!==id);toast("أُزيلت من مكان المرنّم");}
  else{setlist.push(id);toast("أُضيفت إلى مكان المرنّم ✓");}
  lastOrdered=null;save();
}
function renderSingerPicker(){
  const q=$("#singerSearchInput").value.trim();
  const list=searchHymns(hymns,q,"الكل",null);
  $("#singerPicker").innerHTML=list.map(h=>{
    const chosen=setlist.includes(h.id),pos=setlist.indexOf(h.id);
    return '<article class="card'+(chosen?" chosen":"")+'"><h3>'+esc(h.title)+"</h3>"+
    '<p class="meta"><span class="badge cat">'+esc(h.category)+'</span> المفتاح '+esc(transposeKey(h.key,preferred[h.id]||0))+" • الإيقاع "+(h.tempo||80)+"</p>"+
    (chosen?'<p class="chosen-mark">✓ مختارة — موضعها الحالي '+(pos+1)+" من "+setlist.length+"</p>":"")+
    '<div class="row"><button class="btn small '+(chosen?"danger":"primary")+'" data-pick="'+h.id+'">'+(chosen?"أزل من المختارة":"اخترها")+"</button>"+
    '<button class="btn small" data-open2="'+h.id+'">افتحها</button></div></article>';
  }).join("")||'<p class="muted">لا نتائج لهذا البحث.</p>';
  document.querySelectorAll("[data-pick]").forEach(b=>b.onclick=()=>{toggleChosen(b.dataset.pick);renderSingerPicker();renderSetlist();renderMedley();});
  document.querySelectorAll("[data-open2]").forEach(b=>b.onclick=()=>openHymn(b.dataset.open2));
}
$("#singerSearchInput").addEventListener("input",renderSingerPicker);
function chosenHymns(){return setlist.map(id=>hymns.find(h=>h.id===id)).filter(Boolean);}
function renderMedley(){
  const chosen=chosenHymns();
  if(chosen.length<2){
    $("#medleyBox").innerHTML='<p class="muted">اختر ترنيمتين على الأقل، وستظهر هنا اقتراحات الميدلي إن وُجد اتصال سلس بين المتتاليات.</p>';
    return;
  }
  const pairs=medleyPairs(chosen);
  $("#medleyBox").innerHTML=pairs.length?
    '<div class="medley"><p><b>يمكن ترنيم هذه بالتتالي دون توقف (ميدلي):</b></p><ul>'+
    pairs.map(p=>"<li><b>"+esc(p.from.title)+" ← "+esc(p.to.title)+"</b> (مفتاح "+esc(p.from.key)+" ← "+esc(p.to.key)+"، إيقاع "+(p.from.tempo||80)+" ← "+(p.to.tempo||80)+"): "+esc(p.how)+". "+esc(p.tempo)+".</li>").join("")+
    "</ul></div>":
    '<div class="medley"><p>لا ميدلي سلس واضح بين المتتاليات بالمفاتيح والإيقاعات الحالية. جرّب «رتّبها لي الترتيب الأفضل» أو انقل مفتاح إحداها من صفحتها.</p></div>';
}
function renderSetlist(ordered){
  const items=(ordered||setlist.map(id=>({hymn:hymns.find(h=>h.id===id),reason:""})).filter(x=>x.hymn));
  $("#setlistBox").innerHTML=items.length?items.map((x,i)=>
    '<div class="setitem"><span class="num">'+(i+1)+'</span><div class="grow"><b>'+esc(x.hymn.title)+"</b>"+
    ' <span class="meta">'+esc(x.hymn.category)+" • مفتاح "+esc(transposeKey(x.hymn.key,preferred[x.hymn.id]||0))+" • "+(x.hymn.tempo||80)+" BPM</span>"+
    (x.reason?'<div class="reason">'+esc(x.reason)+"</div>":"")+"</div>"+
    '<button class="btn small" data-up="'+i+'">↑</button><button class="btn small" data-down="'+i+'">↓</button>'+
    '<button class="btn small danger" data-del="'+x.hymn.id+'">احذف</button></div>'
  ).join(""):'<p class="muted">لم تختر ترانيم بعد. اختر من الخطوة الأولى أعلاه.</p>';
  const move=(i,d)=>{const j=i+d;if(j<0||j>=setlist.length)return;[setlist[i],setlist[j]]=[setlist[j],setlist[i]];lastOrdered=null;save();renderSingerPicker();renderSetlist();renderMedley();};
  document.querySelectorAll("[data-up]").forEach(b=>b.onclick=()=>move(+b.dataset.up,-1));
  document.querySelectorAll("[data-down]").forEach(b=>b.onclick=()=>move(+b.dataset.down,1));
  document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{toggleChosen(b.dataset.del);renderSingerPicker();renderSetlist();renderMedley();});
  return items;
}
$("#suggestBtn").onclick=()=>{
  const chosen=chosenHymns();
  if(chosen.length<2){toast("اختر ترنيمتين على الأقل أولًا من الخطوة الأولى");return;}
  lastOrdered=suggestOrder(chosen);
  setlist=lastOrdered.map(x=>x.hymn.id);save();
  renderSingerPicker();renderSetlist(lastOrdered);renderMedley();
  toast("هذا الترتيب الأفضل من 1 إلى "+lastOrdered.length+" ✓");
};
$("#copySetlistBtn").onclick=()=>{
  const chosen=setlist.map(id=>hymns.find(h=>h.id===id)).filter(Boolean);
  if(!chosen.length){toast("القائمة فارغة");return;}
  const v=VERSES[chosen[0].category]||VERSES["أخرى"];
  copyText("ترانيم المرنّم مرتبة\n«"+v.text+"» ("+v.ref+" — فاندايك)\n\n"+
    chosen.map((h,i)=>(i+1)+". "+h.title+" — مفتاح "+transposeKey(h.key,preferred[h.id]||0)).join("\n"),
    "نُسخت ترانيم المرنّم مرتبة ✓");
};
$("#clearSetlistBtn").onclick=()=>{setlist=[];lastOrdered=null;save();renderSingerPicker();renderSetlist();renderMedley();};

$("#addForm").addEventListener("submit",e=>{
  e.preventDefault();
  const title=$("#fTitle").value.trim(),lyrics=$("#fLyrics").value;
  const err=$("#addError");
  if(isExcluded(title)||isExcluded(lyrics)){
    err.textContent="هذه الترنيمة خارج نطاق الموسوعة الإنجيلية، فلم تُحفظ.";
    err.classList.remove("hidden");return;
  }
  err.classList.add("hidden");
  const h={id:"h"+Date.now(),title,category:$("#fCategory").value,key:$("#fKey").value.trim(),
    tempo:+$("#fTempo").value||80,youtube:$("#fYoutube").value.trim(),
    source:$("#fSource").value,sourceUrl:$("#fSourceUrl").value.trim(),
    origin:"أضافها العازف",lines:parseLyrics(lyrics)};
  hymns.unshift(h);save();e.target.reset();$("#fTempo").value=80;
  toast("حُفظت الترنيمة ✓");renderLibrary();openHymn(h.id);
});

function renderVerses(){
  $("#versesBox").innerHTML=Object.entries(VERSES).map(([cat,v],i)=>
    '<div class="verse-card"><h3>'+esc(cat)+'</h3><div class="verse">«'+esc(v.text)+'» <span class="ref">('+esc(v.ref)+' — فاندايك)</span></div>'+
    '<div class="row"><button class="btn small" data-vread="'+i+'">اقرأ بصوت</button>'+
    '<button class="btn small" data-vcopy="'+i+'">انسخ الآية</button></div></div>'
  ).join("");
  const vals=Object.values(VERSES);
  document.querySelectorAll("[data-vread]").forEach(b=>b.onclick=()=>{
    if(!("speechSynthesis" in window)){toast("القراءة الصوتية غير متاحة على هذا الجهاز");return;}
    const v=vals[+b.dataset.vread],u=new SpeechSynthesisUtterance(v.text+" "+v.ref);
    u.lang="ar-SA";speechSynthesis.cancel();speechSynthesis.speak(u);
  });
  document.querySelectorAll("[data-vcopy]").forEach(b=>b.onclick=()=>{
    const v=vals[+b.dataset.vcopy];
    copyText("«"+v.text+"» ("+v.ref+" — فاندايك)","نُسخت الآية ✓");
  });
}
function renderSources(){
  $("#sourcesBox").innerHTML=SOURCES.map(s=>
    '<article class="card"><h3>'+esc(s.name)+'</h3><p><span class="badge '+s.cls+'">'+esc(s.grade)+"</span></p>"+
    "<p>"+esc(s.role)+'</p><a class="btn small" target="_blank" rel="noopener" href="'+esc(s.url)+'">افتح المصدر</a></article>'
  ).join("");
}
function exportData(){
  return JSON.stringify({app:"hymn-player",version:1,hymns,favorites:[...favorites],setlist,preferred},null,2);
}
$("#exportBtn").onclick=()=>{
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([exportData()],{type:"application/json"}));
  a.download="hymn-player-backup.json";a.click();URL.revokeObjectURL(a.href);
  $("#backupMsg").textContent="نُزّلت النسخة الشاملة ✓";
};
$("#shareBtn").onclick=async()=>{
  const file=new File([exportData()],"hymn-player-backup.json",{type:"application/json"});
  if(navigator.canShare&&navigator.canShare({files:[file]}))await navigator.share({files:[file],title:"نسخة مساعد عازف الترانيم"});
  else toast("المشاركة المباشرة غير متاحة، استخدم التنزيل");
};
$("#importFile").addEventListener("change",async e=>{
  const f=e.target.files[0];if(!f)return;
  try{
    const data=JSON.parse(await f.text());
    let added=0;
    (data.hymns||[]).forEach(h=>{
      if(isExcluded(h.title))return;
      if(!hymns.some(x=>x.id===h.id)){hymns.push(h);added++;}
    });
    (data.favorites||[]).forEach(id=>favorites.add(id));
    (data.setlist||[]).forEach(id=>{if(!setlist.includes(id)&&hymns.some(h=>h.id===id))setlist.push(id);});
    Object.assign(preferred,data.preferred||{});
    save();renderLibrary();renderSetlist();
    $("#backupMsg").textContent="اكتمل الدمج دون حذف: أُضيفت "+added+" ترنيمة جديدة ✓";
  }catch(err){$("#backupMsg").textContent="تعذّرت قراءة الملف، تأكد أنه نسخة من هذا التطبيق.";}
});

let deferredInstall=null;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstall=e;$("#installBtn").classList.remove("hidden");});
$("#installBtn").onclick=async()=>{if(!deferredInstall)return;deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null;$("#installBtn").classList.add("hidden");};
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});

renderLibrary();renderSources();renderVerses();
(function(){
  const m=location.hash.match(/^#\/([a-z]+)(?:\/(.+))?$/);
  if(m&&m[1]==="hymn"&&m[2]&&hymns.some(h=>h.id===m[2]))openHymn(m[2],true);
  else showTab(m?m[1]:"home",true);
})();
}
