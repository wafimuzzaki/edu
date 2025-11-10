const modulData = {
  1: {
    title: "Modul 1: Jaringan Dasar",
    materi: `<h2>Pengantar Topologi Jaringan</h2>
      <p>Topologi jaringan adalah metode untuk menghubungkan komputer agar dapat saling bertukar data. Pemilihan topologi mempengaruhi performa, keandalan, dan biaya jaringan.</p>
      <h3>Topologi Populer</h3>
      <ul>
        <li><strong>Bus:</strong> Semua perangkat terhubung ke satu kabel utama. Kekurangan: jika kabel putus, seluruh jaringan terganggu.</li>
        <li><strong>Ring:</strong> Perangkat membentuk cincin tertutup. Kerusakan satu node bisa mengganggu aliran data seluruh cincin.</li>
        <li><strong>Star (Bintang):</strong> Semua perangkat terhubung ke hub/switch. Jika satu node putus, jaringan tetap berjalan normal.</li>
        <li><strong>Mesh:</strong> Setiap perangkat terhubung ke semua perangkat lain. Sangat redundant tapi mahal dan kompleks.</li>
      </ul>
      <p>Memahami kelebihan dan kekurangan tiap topologi membantu perancang jaringan membuat keputusan tepat sesuai kebutuhan.</p>`,
    kuis: [
      {q:"Topologi jaringan manakah menggunakan satu kabel utama?", a:["Star","Ring","Bus","Mesh"], correct:2},
      {q:"Kelebihan Topologi Star dibanding Bus?", a:["Murah","Tidak perlu hub","Node putus tidak ganggu jaringan","Jalur dedicated"], correct:2},
      {q:"Topologi semua perangkat terhubung?", a:["Bus","Star","Ring","Mesh"], correct:3},
      {q:"Jika node Ring putus?", a:["Tetap normal","Hanya 2 terputus","Seluruh aliran terganggu","Data dialihkan"], correct:2},
      {q:"Perangkat sentral wajib?", a:["Bus","Ring","Mesh","Star"], correct:3},
      {q:"Topologi yang paling mudah dikembangkan?", a:["Bus","Ring","Star","Mesh"], correct:2},
      {q:"Topologi yang sangat tahan gangguan?", a:["Bus","Ring","Star","Mesh"], correct:3}
    ]
  },
  2: {
    title: "Modul 2: Linux Server",
    materi: `<h2>Dasar-Dasar Administrasi Linux</h2>
      <p>Linux sering digunakan sebagai server karena stabil, aman, dan gratis. Server dapat melayani DNS, Web, DHCP, file sharing, dan lainnya.</p>
      <h3>Perintah Dasar Linux</h3>
      <ul>
        <li><strong>ls:</strong> Melihat daftar file dan folder.</li>
        <li><strong>cd:</strong> Berpindah folder.</li>
        <li><strong>mkdir:</strong> Membuat folder baru.</li>
        <li><strong>nano/vi:</strong> Editor teks untuk konfigurasi.</li>
        <li><strong>sudo:</strong> Jalankan perintah sebagai admin sementara.</li>
      </ul>
      <p>Contoh: <code>sudo mkdir /data</code> membuat folder baru dengan hak administrator.</p>
      <h3>Peran Server</h3>
      <p>Server DNS menerjemahkan domain ke IP. Server Web melayani website. Server DHCP memberi IP otomatis ke perangkat.</p>`,
    kuis: [
      {q:"Perintah membuat direktori baru?", a:["ls","cd","mkdir","sudo"], correct:2},
      {q:"Perintah pindah direktori?", a:["ls","cd","mkdir","sudo"], correct:1},
      {q:"Perintah admin sementara?", a:["ls","cd","mkdir","sudo"], correct:3},
      {q:"Perintah lihat file saat ini?", a:["ls","cd","mkdir","sudo"], correct:0},
      {q:"Server terjemah domain ke IP?", a:["HTTP","DNS","DHCP","FTP"], correct:1},
      {q:"Editor teks untuk konfigurasi?", a:["ls","nano/vi","cd","mkdir"], correct:1},
      {q:"Contoh perintah jalankan admin?", a:["ls","sudo mkdir /data","cd","nano"], correct:1}
    ]
  },
  3: {
    title: "Modul 3: Keamanan Jaringan",
    materi: `<h2>Konsep Dasar Keamanan Jaringan</h2>
      <p>Keamanan jaringan melindungi data dari virus, malware, serangan DoS, dan rekayasa sosial seperti phishing.</p>
      <h3>Firewall & Enkripsi</h3>
      <ul>
        <li><strong>Firewall:</strong> Menyaring lalu lintas data sesuai aturan.</li>
        <li><strong>Enkripsi:</strong> Mengubah data menjadi kode agar hanya pihak tertentu bisa membaca.</li>
      </ul>
      <p>SSL/TLS mengamankan komunikasi website (HTTPS). Penggunaan firewall dan enkripsi wajib untuk keamanan modern.</p>
      <h3>Ancaman Umum</h3>
      <ul>
        <li><strong>Virus & Malware:</strong> Software jahat merusak sistem.</li>
        <li><strong>DoS:</strong> Membanjiri server agar layanan tidak tersedia.</li>
        <li><strong>Phishing:</strong> Menipu pengguna untuk mendapatkan informasi sensitif.</li>
      </ul>`,
    kuis: [
      {q:"Penghalang lalu lintas data?", a:["Firewall","Enkripsi","DoS","TLS/SSL"], correct:0},
      {q:"Ubah data jadi kode rahasia?", a:["Firewall","TLS","DoS","Enkripsi"], correct:3},
      {q:"Serangan banjir server?", a:["Firewall","Enkripsi","DoS","Phishing"], correct:2},
      {q:"Amankan HTTPS website?", a:["TLS","SSL","DNS","DHCP"], correct:0},
      {q:"Rekayasa sosial login?", a:["Phishing","DoS","Firewall","TLS"], correct:0},
      {q:"Alat filter port dan protokol?", a:["Router","Switch","Firewall","Server"], correct:2},
      {q:"Jenis enkripsi simetris?", a:["AES","SHA","TCP","IP"], correct:0}
    ]
  },
  4: {
    title: "Modul 4: Routing & Switching",
    materi: `<h2>Router & Switch</h2>
      <p>Router menghubungkan jaringan berbeda dan menentukan jalur terbaik. Switch menghubungkan perangkat di LAN menggunakan MAC Address.</p>
      <h3>Routing</h3>
      <ul>
        <li><strong>Dynamic Routing:</strong> Router tukar info jalur otomatis (OSPF, EIGRP).</li>
        <li><strong>Static Routing:</strong> Jalur ditentukan manual oleh administrator.</li>
      </ul>
      <p>Memahami routing dan switching penting untuk membangun jaringan cepat, aman, dan stabil.</p>`,
    kuis: [
      {q:"Perangkat tentukan jalur tercepat antar-jaringan?", a:["Switch","Hub","Router","Firewall"], correct:2},
      {q:"Switch beroperasi pada Layer?", a:["1","2","3","4"], correct:1},
      {q:"Alamat unik Switch pakai?", a:["MAC","IP","DNS","DHCP"], correct:0},
      {q:"Routing manual?", a:["Dynamic","Static","OSPF","EIGRP"], correct:1},
      {q:"Routing dinamis populer?", a:["HTTP","OSPF","FTP","DHCP"], correct:1},
      {q:"Switch untuk jaringan lokal disebut?", a:["Router","Switch","Hub","Firewall"], correct:1},
      {q:"Tujuan routing dinamis?", a:["Update tabel otomatis","Manual konfigurasi","Backup data","Monitor server"], correct:0}
    ]
  }
};

// Fungsi openModul, closeModul, renderModul, cekJawaban, showHasil
// Tetap sama seperti kode Shion, tidak diubah;

let currentModul = null;
let score = 0;

function openModul(id){
  currentModul = id;
  document.getElementById('modulDetail').style.display='flex';
  renderModul(id);
}

function closeModul(){
  document.getElementById('modulDetail').style.display='none';
  document.getElementById('materiContent').innerHTML='';
  document.getElementById('kuisContent').innerHTML='';
  document.getElementById('hasilKuis').innerHTML='';
  score=0;
}

function renderModul(id){
  const m=modulData[id];
  document.getElementById('modulTitle').innerText=m.title;
  document.getElementById('materiContent').innerHTML=m.materi;

  const kuisDiv=document.getElementById('kuisContent');
  kuisDiv.innerHTML='';
  m.kuis.forEach((item,index)=>{
    const qDiv=document.createElement('div');
    qDiv.className='kuis-soal';
    let btns='';
    item.a.forEach((ans,i)=>{ btns+=`<button onclick="cekJawaban(${index},${i})">${ans}</button>` });
    qDiv.innerHTML=`<p>${index+1}. ${item.q}</p>`+btns;
    kuisDiv.appendChild(qDiv);
  });
}

function cekJawaban(qIndex,ansIndex){
  const m=modulData[currentModul];
  const soal=m.kuis[qIndex];
  if(ansIndex===soal.correct) score+=1;

  const btns=document.querySelectorAll(`#kuisContent .kuis-soal:nth-child(${qIndex+1}) button`);
  btns.forEach(b=>b.disabled=true);

  if(qIndex===m.kuis.length-1) showHasil();
}

function showHasil(){
  const m=modulData[currentModul];
  const hasilDiv=document.getElementById('hasilKuis');
  const total=m.kuis.length;
  const status=score/total>=0.7?'Lulus ✅':'Tidak Lulus ❌';
  hasilDiv.innerHTML=`<h3>Hasil Kuis</h3>
    <p>Jawaban Benar: ${score} / ${total}</p>
    <p>Status: ${status}</p>`;
  score=0;
}