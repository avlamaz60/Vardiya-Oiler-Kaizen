const APP_DATA = {"DG": {"equipment": ["DG1", "DG2", "DG3", "DG4", "DG5", "DG6", "DG7", "DG8", "DG9", "DG10", "DG11", "DG12", "DG13", "DG14", "DG15", "DG16", "DG17", "DG18", "DG19"], "frequent": ["HT suyu hidrofordan dolduruldu", "HT suyu Maintenance tanktan dolduruldu", "HT suyu çektirildi", "LT suyu hidrofordan dolduruldu", "LT suyu Maintenance tanktan dolduruldu", "LT suyu çektirildi", "Sump tanka yağ alındı", "Sump tank çektirildi", "Fine filtre değiştirildi", "Fine filtre yedeklendi", "Karter kapakları açıldı", "Karter kapakları kapatıldı", "Çakıldı / devreye alındı"], "all": ["HT suyu hidrofordan dolduruldu", "HT suyu Maintenance tanktan dolduruldu", "HT suyu çektirildi", "LT suyu hidrofordan dolduruldu", "LT suyu Maintenance tanktan dolduruldu", "LT suyu çektirildi", "Yakıt sıcaklığı artırıldı", "Yakıt sıcaklığı düşürüldü", "Sump tanka yağ alındı", "Sump tank çektirildi", "Fine filtre değiştirildi", "Fine filtre yedeklendi", "Fine filtre söküldü", "Filtre drain açıldı", "Karter kapakları açıldı", "Karter kapakları kapatıldı", "Karter kapağı yağ kaçağı", "Liner drain hortumu tamamlandı", "HT expansion tank hidrofor ile dolduruldu", "HT expansion tank Maintenance tanktan dolduruldu", "HT / kulerden hava alındı", "Start edildi", "Stop edildi", "Çakıldı / devreye alındı", "OMD High Shutdown", "Yağ basıncı alarmı", "EVA devreden çıkarıldı", "Indexe yol verildi", "SW devresi işi", "Ustaya yardım", "Diğer"]}, "Ambarlar": {"subsections": ["2 Ambar", "3 Ambar", "4 Ambar", "5 Ambar", "6 Ambar", "7 Ambar"], "frequent": ["Hotwell hidrofor ile dolduruldu", "Hotwell Maintenance tanktan dolduruldu", "Kaçak görüldü", "Temizlik yapıldı", "Sintine iskandili alındı", "Sludge devresi kontrol edildi"], "all": ["Hotwell hidrofor ile dolduruldu", "Hotwell Maintenance tanktan dolduruldu", "Hotwell su alındı", "Kaçak görüldü", "PVC devre kaçağı görüldü", "Valf açıldı / kapatıldı", "Devre test edildi", "Sintine iskandili alındı", "Temizlik yapıldı", "Ofis temizliği yapıldı", "Sludge devresi kontrol edildi", "Sludge hortumu / jak işi yapıldı", "Servis hava iştirakı açıldı", "Hava devresi gösterildi", "Ustaya yardım", "Diğer"]}, "Separatör / Sludge": {"frequent": ["Separatör alarm reset / devreye alma", "Separatör sludge tank basıldı", "Sludge Pump kontrol edildi", "Sludge barçına sludge verildi"], "all": ["Separatör dairesi kontrol edildi", "Separatör alarm reset / devreye alma", "Sludge Pump kontrol edildi", "Separatör sludge tank basıldı", "3/4 separatör sludge tankı basıldı", "3/4/5/6 separatör devrede", "Feed pump devrede", "Sludge tank basmıyor", "Sludge devresi kontrol edildi", "Sludge barçına sludge verildi", "Diğer"]}, "İskandiller / Tanklar": {"frequent": ["Ambar sintine iskandilleri", "Sump tank iskandilleri", "Leakage tank iskandilleri", "Maintenance tank iskandili"], "all": ["Ambar sintine iskandilleri", "Sump tank iskandilleri", "Leakage tank iskandilleri", "Sludge tank iskandilleri", "Güverte yağ iskandilleri", "Kıç L/O storage tank iskandili", "Maintenance tank iskandili", "Diğer"]}, "Yardımcı Makineler": {"frequent": ["Erensan alarm reset", "Erensan devreye alındı"], "all": ["Erensan alarm reset", "Erensan devreye alındı", "Alarm devam ediyor / devreye girmedi", "HFO separatör durumu kaydedildi", "Diğer"]}, "Sıvı Sistemleri": {"frequent": ["HFO separatör durumu kaydedildi", "Feed pump durumu kaydedildi", "Line çevrildi"], "all": ["HFO separatör durumu kaydedildi", "Feed pump durumu kaydedildi", "Line çevrildi", "Hidrofor işlemi yapıldı", "Storage tank transferi yapıldı", "Diğer"]}, "Elektrik / Alarm": {"frequent": ["Yağ basıncı alarmı", "OMD High Shutdown", "Alarm resetlendi"], "all": ["Yağ basıncı alarmı", "OMD High Shutdown", "Alarm resetlendi", "Devreye alındı", "Takip ediliyor", "Diğer"]}, "Genel / Plant": {"frequent": ["Plant kontrol", "Lokallere iş yönlendirme", "Bez / malzeme ayarlama", "Temizlik yapıldı"], "all": ["Plant kontrol", "Lokallere iş yönlendirme", "Bez / malzeme ayarlama", "Temizlik yapıldı", "Ustaya yardım", "Rıhtım / çevre kontrolü", "Deniz kirliliği kontrolü / cleaner", "Diğer"]}, "Kaçak": {"subsections": ["DG", "2 Ambar", "3 Ambar", "4 Ambar", "5 Ambar", "6 Ambar", "7 Ambar", "Separatör", "Diğer"], "frequent": ["Kaçak görüldü", "Kaçak takipte", "Kaçak müdahale edildi", "Kaçak giderildi"], "all": ["Kaçak görüldü", "Kaçak takipte", "Kaçak müdahale edildi", "Kaçak giderildi"]}};
const STORAGE_KEY = "vardiya_oiler_v2_logs"; // V2 kayıtlarını koru
const USAGE_KEY = "vardiya_oiler_v2_usage";
const state = { category:"DG", subSection:"", dg:"DG1", action:"", view:"current", logs:loadLogs(), usage:loadUsage() };

function loadLogs(){ try{return JSON.parse(localStorage.getItem(STORAGE_KEY)||"[]")||[]}catch(e){return []} }
function saveLogs(){ localStorage.setItem(STORAGE_KEY,JSON.stringify(state.logs)); }
function loadUsage(){ try{return JSON.parse(localStorage.getItem(USAGE_KEY)||"{}")||{}}catch(e){return {}} }
function saveUsage(){ localStorage.setItem(USAGE_KEY,JSON.stringify(state.usage)); }

function shiftInfo(ts=new Date()){
  const d=new Date(ts),h=d.getHours(); let shift="16-24";
  if(h<8)shift="00-08"; else if(h<16)shift="08-16";
  return {date:d.toLocaleDateString("tr-TR"),time:d.toLocaleTimeString("tr-TR",{hour:"2-digit",minute:"2-digit"}),shift,key:d.toLocaleDateString("sv-SE")+"_"+shift};
}
function previousShiftKey(){ const d=new Date(); d.setHours(d.getHours()-8); return shiftInfo(d).key; }
function brand(dg){ return parseInt(dg.replace("DG",""),10)<=16?"Sulzer":"MAN"; }
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1250)}

function renderHeader(){
  const i=shiftInfo(),current=state.logs.filter(x=>x.shiftKey===i.key);
  document.getElementById("shiftInfo").innerHTML=`${i.date}<br><b>${i.shift}</b> vardiyası`;
  document.getElementById("metricCurrent").textContent=current.length;
  document.getElementById("metricDG").textContent=current.filter(x=>x.category==="DG").length;
  document.getElementById("metricOpen").textContent=state.logs.length;
}
function makeBtn(text,cls,active,onClick){const b=document.createElement("button");b.type="button";b.textContent=text;b.className=cls+(active?" active":"");b.onclick=onClick;return b}
function renderCategories(){
  const w=document.getElementById("categoryTabs");w.innerHTML="";
  Object.keys(APP_DATA).forEach(cat=>w.appendChild(makeBtn(cat,"categoryBtn",state.category===cat,()=>{state.category=cat;state.subSection="";state.action="";renderAll();})));
}
function renderSubSections(){
  const data=APP_DATA[state.category],block=document.getElementById("subSectionBlock"),w=document.getElementById("subSectionTabs");w.innerHTML="";
  if(data.subsections){block.classList.remove("hidden");if(!state.subSection)state.subSection=data.subsections[0];data.subsections.forEach(s=>w.appendChild(makeBtn(s,"subBtn",state.subSection===s,()=>{state.subSection=s;state.action="";renderSubSections();renderSelectedSummary();})))}
  else{block.classList.add("hidden");state.subSection="";}
}
function renderDG(){
  const block=document.getElementById("dgBlock"),w=document.getElementById("dgButtons");w.innerHTML="";
  if(state.category!=="DG"){block.classList.add("hidden");return}
  block.classList.remove("hidden");document.getElementById("dgBrandHint").textContent=`${state.dg} · ${brand(state.dg)}`;
  APP_DATA.DG.equipment.forEach(dg=>w.appendChild(makeBtn(dg,"dgBtn",state.dg===dg,()=>{state.dg=dg;renderDG();renderSelectedSummary();})));
}
function usageScore(action){return state.usage[state.category+"|"+action]||0}
function renderActions(){
  const data=APP_DATA[state.category],f=document.getElementById("frequentActions"),a=document.getElementById("allActions");f.innerHTML="";a.innerHTML="";
  const frequent=[...data.frequent].sort((x,y)=>usageScore(y)-usageScore(x)||data.frequent.indexOf(x)-data.frequent.indexOf(y));
  frequent.forEach(x=>f.appendChild(makeAction(x,true)));data.all.forEach(x=>a.appendChild(makeAction(x,false)));
}
function makeAction(text,isFrequent){
  const b=document.createElement("button");b.type="button";b.textContent=text;b.className="actionBtn"+(isFrequent?" frequent":"")+(state.action===text?" active":"");
  b.onclick=()=>{state.action=text;renderActions();applySmartLabels();renderSelectedSummary();document.getElementById("detailsCard").scrollIntoView({behavior:"smooth",block:"center"});};return b;
}
function renderSelectedSummary(){
  const box=document.getElementById("selectedSummary"); let where=state.category;
  if(state.category==="DG") where=`${state.dg} · ${brand(state.dg)}`; else if(state.subSection) where=`${state.category} · ${state.subSection}`;
  if(!state.action){box.innerHTML='<span class="selectedDot"></span><div><strong>Henüz işlem seçilmedi</strong><small>Üstten kategori ve işlem seç.</small></div>';return}
  box.innerHTML=`<span class="selectedDot"></span><div><strong>${escapeHtml(where)}</strong><small>${escapeHtml(state.action)}</small></div>`;
}
function applySmartLabels(){
  const act=(state.action||"").toLowerCase();
  const start=document.getElementById("startLabel"),end=document.getElementById("endLabel"),source=document.getElementById("sourceLabel"),count=document.getElementById("countLabel");
  start.textContent="Başlangıç";end.textContent="Bitiş / Son";source.textContent="Kaynak / Yer";count.textContent="Adet / Tekrar";
  if(act.includes("sump")||act.includes("iskandil")){start.textContent="Başlangıç Seviyesi";end.textContent="Son Seviye";source.textContent="Kaynak Tank / Yer";}
  if(act.includes("dolduruldu")||act.includes("su alındı")){source.textContent="Kaynak";count.textContent="Kaç kez";}
  if(act.includes("kaçak")){source.textContent="Kaçağın Yeri";}
  if(act.includes("fine filtre yedeklendi")){count.textContent="Hazırlanan Adet";}
}
function escapeHtml(s){return String(s??"").replace(/[&<>'"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[c]))}

function currentList(){if(state.view==="current")return state.logs.filter(x=>x.shiftKey===shiftInfo().key);if(state.view==="previous")return state.logs.filter(x=>x.shiftKey===previousShiftKey());return state.logs}
function renderViewTabs(){document.querySelectorAll("#viewTabs button").forEach(b=>{b.classList.toggle("active",b.dataset.view===state.view);b.onclick=()=>{state.view=b.dataset.view;renderViewTabs();renderLogs();}})}
function renderLogs(){
  const list=currentList(),w=document.getElementById("logs");document.getElementById("countBadge").textContent=`${list.length} kayıt`;
  document.getElementById("listTitle").textContent=state.view==="current"?"Bu Vardiya":state.view==="previous"?"Önceki Vardiya":"Tüm Geçmiş";
  if(!list.length){w.innerHTML='<div class="empty">Bu görünümde kayıt yok.</div>';return}
  w.innerHTML=list.map(i=>{
    const vals=(i.startValue||i.endValue)?`${i.startValue||""}${i.startValue&&i.endValue?" → ":""}${i.endValue||""}`:"";
    const detail=[i.action,vals,i.sourceValue?`Kaynak/Yer: ${i.sourceValue}`:"",i.countValue?`Adet: ${i.countValue}`:"",i.note||""].filter(Boolean).map(escapeHtml).join(" • ");
    return `<div class="log"><div class="logTop"><span class="pill">${escapeHtml(i.categoryLabel)}</span><span class="logTime">${escapeHtml(i.date)} · ${escapeHtml(i.time)}</span></div><div class="logText">${detail}</div></div>`;
  }).join("");
}
function categoryLabel(){if(state.category==="DG")return `${state.dg} (${brand(state.dg)})`;if(state.subSection)return `${state.category} / ${state.subSection}`;return state.category}
function saveRecord(){
  if(!state.action){toast("Önce işlem seç");return}
  const info=shiftInfo();const get=id=>document.getElementById(id).value.trim();
  const item={id:Date.now(),createdAt:new Date().toISOString(),shiftKey:info.key,date:info.date,shift:info.shift,time:get("manualTime")||info.time,category:state.category,categoryLabel:categoryLabel(),subSection:state.subSection,dg:state.category==="DG"?state.dg:"",action:state.action,startValue:get("startValue"),endValue:get("endValue"),sourceValue:get("sourceValue"),countValue:get("countValue"),note:get("note")};
  state.logs.unshift(item);saveLogs();state.usage[state.category+"|"+state.action]=(state.usage[state.category+"|"+state.action]||0)+1;saveUsage();clearForm(false);renderAll();toast("Kaydedildi");
}
function clearForm(resetAction=true){["startValue","endValue","sourceValue","countValue","manualTime","note"].forEach(id=>document.getElementById(id).value="");if(resetAction)state.action="";applySmartLabels();renderSelectedSummary();renderActions();}
function exportList(){return currentList().slice().reverse()}
function exportText(){
  const list=exportList();if(!list.length){toast("Kayıt yok");return}
  const txt=list.map(i=>{const vals=(i.startValue||i.endValue)?`${i.startValue||""}${i.startValue&&i.endValue?" → ":""}${i.endValue||""}`:"";return `- ${i.date} ${i.time} | ${i.categoryLabel} | ${[i.action,vals,i.sourceValue?"Kaynak/Yer: "+i.sourceValue:"",i.countValue?"Adet: "+i.countValue:"",i.note||""].filter(Boolean).join(" - ")}`}).join("\n");
  if(navigator.share)navigator.share({title:"Vardiya Kayıtları",text:txt}).catch(()=>copyText(txt));else copyText(txt);
}
async function copyText(txt){try{await navigator.clipboard.writeText(txt);toast("Panoya kopyalandı")}catch(e){prompt("Kopyala:",txt)}}
function exportCSV(){
  const list=exportList();if(!list.length){toast("Kayıt yok");return}
  const rows=[["Tarih","Vardiya","Saat","Kategori","Alt Bölüm","DG","İşlem","Başlangıç","Bitiş","Kaynak/Yer","Adet","Not"]];
  list.forEach(i=>rows.push([i.date,i.shift,i.time,i.category,i.subSection||"",i.dg||"",i.action,i.startValue||"",i.endValue||"",i.sourceValue||"",i.countValue||"",i.note||""]));
  const esc=v=>`"${String(v??"").replaceAll('"','""')}"`,csv="﻿"+rows.map(r=>r.map(esc).join(";")).join("\n"),blob=new Blob([csv],{type:"text/csv;charset=utf-8"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=`vardiya-oiler-${shiftInfo().date.replaceAll('.','-')}.csv`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
function clearActiveList(){if(!confirm("Seçili görünümdeki kayıtlar silinsin mi?"))return;if(state.view==="current"){const k=shiftInfo().key;state.logs=state.logs.filter(x=>x.shiftKey!==k)}else if(state.view==="previous"){const k=previousShiftKey();state.logs=state.logs.filter(x=>x.shiftKey!==k)}else state.logs=[];saveLogs();renderAll();toast("Temizlendi")}
function renderAll(){renderHeader();renderCategories();renderSubSections();renderDG();renderActions();renderSelectedSummary();applySmartLabels();renderViewTabs();renderLogs();}

document.getElementById("saveBtn").onclick=saveRecord;
document.getElementById("formClearBtn").onclick=()=>clearForm(true);
document.getElementById("shareBtn").onclick=exportText;
document.getElementById("csvBtn").onclick=exportCSV;
document.getElementById("clearBtn").onclick=clearActiveList;
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
renderAll();
