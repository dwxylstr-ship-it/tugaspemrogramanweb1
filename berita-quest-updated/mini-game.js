const games={
 susun:{title:"Susun Struktur Berita",desc:"Pilih bagian struktur berita yang sesuai dengan penjelasannya.",emoji:"🧩",questions:[
 ["Bagian yang menjadi kepala atau nama utama sebuah berita disebut…",["Judul","Tubuh","Ekor","Kutipan"],0,"Judul memperkenalkan pokok peristiwa."],
 ["Paragraf pembuka yang memuat inti berita adalah…",["Ekor","Teras berita","Tubuh","Keterangan"],1,"Teras berita atau lead memuat inti informasi."],
 ["Kronologi, data, dan kutipan narasumber terdapat pada…",["Judul","Ekor","Tubuh berita","Logo"],2,"Tubuh berita mengembangkan informasi."],
 ["Informasi pendukung dengan tingkat kepentingan lebih rendah berada di…",["Teras","Judul","Tubuh awal","Ekor berita"],3,"Ekor berita berisi detail tambahan."],
 ["Urutan struktur berita yang tepat adalah…",["Judul-teras-tubuh-ekor","Tubuh-judul-ekor-teras","Ekor-tubuh-judul-teras","Teras-ekor-judul-tubuh"],0,"Struktur umum bergerak dari judul ke teras, tubuh, lalu ekor."]
 ]},
 "5w1h":{title:"Tebak Unsur 5W+1H",desc:"Tentukan unsur berita yang cocok dengan informasi dalam pertanyaan.",emoji:"📰",questions:[
 ["Informasi 'para siswa kelas XI' menjawab unsur…",["When","Who","Where","Why"],1,"Who menunjukkan siapa yang terlibat."],
 ["Informasi 'pada Rabu pagi' termasuk…",["What","How","When","Where"],2,"When menunjukkan waktu."],
 ["Informasi 'di aula sekolah' termasuk…",["Where","Why","Who","What"],0,"Where menunjukkan tempat kejadian."],
 ["Pertanyaan 'apa penyebab banjir?' merupakan unsur…",["How","When","Why","Who"],2,"Why menjelaskan alasan atau penyebab."],
 ["Informasi 'dilakukan dengan kerja bakti' menjelaskan…",["Who","Where","How","When"],2,"How menjelaskan bagaimana proses berlangsung."]
 ]},
 fakta:{title:"Fakta atau Opini",desc:"Kenali pernyataan yang dapat dibuktikan dan pendapat pribadi.",emoji:"⚖️",questions:[
 ["'Upacara dimulai pukul 07.00 WIB' termasuk…",["Fakta","Opini","Dugaan","Harapan"],0,"Waktu kegiatan dapat diperiksa melalui bukti."],
 ["'Sekolah itu paling nyaman di kota ini' termasuk…",["Fakta pasti","Opini","Data statistik","Kronologi"],1,"Kata paling nyaman merupakan penilaian subjektif."],
 ["'Sebanyak 120 siswa mengikuti kegiatan' termasuk…",["Opini","Perasaan","Fakta jika didukung data","Imajinasi"],2,"Jumlah peserta dapat diverifikasi dengan data."],
 ["'Menurut saya, acara tersebut sangat menarik' adalah…",["Fakta","Data","Kronologi","Opini"],3,"Pernyataan tersebut mengungkapkan pendapat."],
 ["Cara memastikan fakta dalam berita adalah…",["Memeriksa bukti dan sumber","Mempercayai rumor","Menilai dari judul saja","Mengikuti komentar"],0,"Fakta perlu didukung bukti dan sumber yang dapat diperiksa."]
 ]}
};
document.addEventListener("DOMContentLoaded",()=>{
 const key=new URLSearchParams(location.search).get("game")||"susun",g=games[key]||games.susun;
 document.title=g.title+" - Berita Quest";document.getElementById("mini-title").textContent=g.title;document.getElementById("mini-desc").textContent=g.desc;
 let i=0,chosen=null,checked=false,answers=[],xp=0;
 const $=id=>document.getElementById(id);
 function render(){
  const q=g.questions[i];chosen=null;checked=false;$("mini-count").textContent=`Tantangan ${i+1} dari 5`;$("mini-xp").textContent="⭐ "+xp+" XP";$("mini-bar").style.width=((i+1)/5*100)+"%";$("mini-emoji").textContent=g.emoji;$("mini-question").textContent=q[0];
  $("mini-options").innerHTML=q[1].map((v,j)=>`<button class="detektif-option" type="button" data-i="${j}">${String.fromCharCode(65+j)}. ${v}</button>`).join("");
  $("mini-feedback").hidden=true;$("mini-next").disabled=true;$("mini-next").textContent="Periksa Jawaban →";
  document.querySelectorAll(".detektif-option").forEach(b=>b.addEventListener("click",()=>{if(checked)return;chosen=Number(b.dataset.i);document.querySelectorAll(".detektif-option").forEach(x=>x.classList.toggle("selected",x===b));$("mini-next").disabled=false;}));
 }
 $("mini-next").addEventListener("click",()=>{
  const q=g.questions[i];
  if(!checked){if(chosen===null)return;checked=true;const ok=chosen===q[2];if(ok)xp+=20;answers.push(ok);document.querySelectorAll(".detektif-option").forEach((b,j)=>{b.disabled=true;if(j===q[2])b.classList.add("correct");else if(j===chosen)b.classList.add("wrong");});$("mini-feedback").hidden=false;$("mini-feedback").textContent=(ok?"🎉 Benar! +20 XP. ":"Belum tepat. ")+q[3];$("mini-feedback").className="detektif-feedback "+(ok?"success":"error");$("mini-xp").textContent="⭐ "+xp+" XP";$("mini-next").textContent=i===4?"Lihat Hasil":"Lanjut →";
  }else{i++;if(i<5)render();else finish();}
 });
 function finish(){
  BQ.saveGameResult(key,xp,g.title);
  $("mini-area").hidden=true;$("mini-result").hidden=false;$("mini-score").textContent=xp;$("mini-message").textContent=`Jawaban benar ${answers.filter(Boolean).length} dari 5 soal. Nilai terbaik permainan ini akan tersimpan.`;
 }
 render();
});