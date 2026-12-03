document.addEventListener("DOMContentLoaded",()=>{
 const names=["Mengenal Teks Berita","Unsur-Unsur Berita","Struktur Teks Berita","Kaidah Kebahasaan","Menganalisis Berita","Menulis Teks Berita"];
 const desc=["Memahami pengertian, tujuan, fungsi, dan ciri teks berita.","Mengidentifikasi enam unsur berita dengan 5W+1H.","Mengenali judul, teras, tubuh, dan ekor berita.","Memahami bahasa baku, kalimat langsung, konjungsi, dan verba pewarta.","Menilai kelengkapan, ketepatan, dan objektivitas berita.","Menyusun teks berita yang faktual, jelas, dan sistematis."];
 const d=BQ.read(), done=d.completedModules.length, pct=Math.round(done/6*100);
 document.getElementById("materi-count").textContent=done+" dari 6 Modul";
 document.getElementById("materi-progress-fill").style.width=pct+"%";
 document.getElementById("module-list").innerHTML=names.map((name,i)=>{
  const n=i+1, unlocked=BQ.isUnlocked(n,d), complete=d.completedModules.includes(n), score=d.moduleScores[n]??0;
  return `<article class="bq-module-card ${unlocked?"":"locked"}"><div class="bq-module-top"><span class="bq-module-number">MODUL ${String(n).padStart(2,"0")}</span><span>${complete?"✅ Selesai":unlocked?"🟡 Terbuka":"🔒 Terkunci"}</span></div><h3>${name}</h3><p>${desc[i]}</p><div class="bq-module-foot"><small>${complete?"Nilai terbaik: "+score+"/100":unlocked?"Materi + evaluasi":"Selesaikan modul sebelumnya"}</small>${unlocked?`<a class="bq-module-link" href="modul.html?id=${n}">${complete?"Pelajari Lagi":"Mulai Modul"} →</a>`:`<span class="bq-disabled">Belum terbuka</span>`}</div></article>`;
 }).join("");
});