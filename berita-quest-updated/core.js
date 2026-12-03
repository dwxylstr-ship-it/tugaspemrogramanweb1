(function () {
  const KEY = "beritaQuestDataV2";
  const MODULES = 6;
  function read() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || "{}");
      return {
        moduleScores: raw.moduleScores && typeof raw.moduleScores === "object" ? raw.moduleScores : {},
        gameScores: raw.gameScores && typeof raw.gameScores === "object" ? raw.gameScores : {},
        completedModules: Array.isArray(raw.completedModules) ? raw.completedModules : [],
        activity: Array.isArray(raw.activity) ? raw.activity : []
      };
    } catch (e) {
      return { moduleScores:{}, gameScores:{}, completedModules:[], activity:[] };
    }
  }
  function write(data) { localStorage.setItem(KEY, JSON.stringify(data)); }
  function validModule(n) { return Number.isInteger(Number(n)) && Number(n)>=1 && Number(n)<=MODULES; }
  function isUnlocked(n, data=read()) {
    n = Number(n);
    return n===1 || data.completedModules.includes(n-1);
  }
  function totalXP(data=read()) {
    const m = Object.values(data.moduleScores).reduce((s,v)=>s+(Number(v)||0),0);
    const g = Object.values(data.gameScores).reduce((s,v)=>s+(Number(v)||0),0);
    return m+g;
  }
  function recordActivity(label, score) {
    const d=read(); d.activity.unshift({label,score:Number(score)||0,date:new Date().toISOString()});
    d.activity=d.activity.slice(0,12); write(d);
  }
  function saveModuleResult(n, score, passed) {
    n=Number(n); if(!validModule(n) || !isUnlocked(n)) return false;
    const d=read(), k=String(n), old=Number(d.moduleScores[k])||0;
    d.moduleScores[k]=Math.max(old, Number(score)||0);
    if(passed && !d.completedModules.includes(n)) d.completedModules.push(n);
    d.completedModules=[...new Set(d.completedModules)].sort((a,b)=>a-b);
    d.activity.unshift({label:"Evaluasi Modul "+n,score:Number(score)||0,date:new Date().toISOString()});
    d.activity=d.activity.slice(0,12); write(d);
    // Maintain compatibility with the earlier progress key.
    localStorage.setItem("beritaQuestProgress",JSON.stringify(d.completedModules));
    return true;
  }
  function saveGameResult(id, score, label) {
    const d=read(), old=Number(d.gameScores[id])||0;
    d.gameScores[id]=Math.max(old,Number(score)||0);
    d.activity.unshift({label:label||id,score:Number(score)||0,date:new Date().toISOString()});
    d.activity=d.activity.slice(0,12); write(d);
    return d.gameScores[id];
  }
  function badges(d=read()) {
    const xp=totalXP(d), done=d.completedModules.length, games=Object.keys(d.gameScores).filter(k=>d.gameScores[k]>0).length;
    return [
      {name:"Detektif Pemula",icon:"🔎",earned:done>=1},
      {name:"Pemburu Fakta",icon:"📰",earned:done>=2},
      {name:"Jago Struktur",icon:"🧩",earned:done>=3},
      {name:"Analis Berita",icon:"🧠",earned:done>=5},
      {name:"Penulis Berita",icon:"✍️",earned:done>=6},
      {name:"Penjelajah Game",icon:"🎮",earned:games>=3},
      {name:"Kolektor XP",icon:"⭐",earned:xp>=300}
    ];
  }
  window.BQ = {read,write,isUnlocked,totalXP,saveModuleResult,saveGameResult,badges,recordActivity};
})();