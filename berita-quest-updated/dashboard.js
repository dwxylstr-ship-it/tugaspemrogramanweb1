document.addEventListener("DOMContentLoaded",()=>{
 const d=BQ.read(), xp=BQ.totalXP(d), done=d.completedModules.length, games=Object.keys(d.gameScores).filter(k=>d.gameScores[k]>0).length;
 const level=Math.floor(xp/100)+1, pct=Math.round(done/6*100);
 const set=(id,v)=>{const e=document.getElementById(id);if(e)e.textContent=v;};
 set("bq-total-xp",xp);set("bq-level",level);set("bq-modules",done+"/6");set("bq-games",games);set("bq-percent",pct+"%");
 const fill=document.getElementById("bq-progress-fill");if(fill)fill.style.width=pct+"%";
 const next=document.getElementById("bq-next-mission");if(next)next.textContent=done===6?"🎉 Semua modul selesai! Kamu telah menjadi Detektif Berita!":"Misi berikutnya: Modul "+(done+1)+".";
 const wrap=document.getElementById("bq-badges");if(wrap)wrap.innerHTML=BQ.badges(d).map(b=>`<span class="bq-badge ${b.earned?"earned":"locked"}" title="${b.earned?"Berhasil diperoleh":"Belum terbuka"}">${b.icon} ${b.name} ${b.earned?"✓":"🔒"}</span>`).join("");
});