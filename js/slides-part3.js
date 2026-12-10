/**
 * Bab 4 & Bab 5 — Slide 09–13 (Kelayakan Ekonomi, Timeline, Tabel AMDAL & 2 Skenario, Hukum, Kesimpulan)
 */

(function () {
  const { CH, Presenter, plateHtml } = window.MBGDeck;

  /* ---------- Slide 09: Kelayakan Ekonomi & Manfaat (1 Slide) ---------- */
  const kelayakanSlide = {
    id: 'kelayakan',
    chapter: CH.evaluasi,
    title: 'Kelayakan Ekonomi & Manfaat',
    notes: `
      <p>Tekankan bahwa kelayakan tidak bisa diukur dari harga tiket saja, melainkan dari penghematan waktu, BBM, dan pengurangan polusi. Namun <b>belum boleh mengklaim NPV/BCR positif</b> sebelum studi kuantitatif selesai.</p>`,
    mount(container) {
      const MANFAAT = [
        'Menghemat waktu tempuh harian warga karena bus tidak terjebak macet.',
        'Mengurangi pengeluaran BBM & perawatan kendaraan pribadi masyarakat.',
        'Menurunkan asap knalpot di jalan kota dan menjaga kualitas udara.',
        'Membuka akses kerja, sekolah, kampus, & layanan kesehatan yang lebih merata.',
        'Menggerakkan usaha UMKM di sekitar halte, terminal, & titik transit.'
      ];
      container.innerHTML = `
        ${plateHtml({
          tag: '04 · Kelayakan Ekonomi',
          title: 'Kelayakan Ekonomi & Manfaat untuk Warga',
          sub: 'Pendapatan tiket saja tidak cukup—manfaat dihitung dari penghematan waktu, biaya warga, & udara bersih',
          num: '09'
        })}
        <div class="stage-body" style="justify-content:center;gap:24px">
          <div class="rise">
            <img class="table-fig" src="./assets/tables/tabel-kelayakan.png" alt="Tabel empat kacamata analisis kelayakan proyek" style="max-height:345px" />
          </div>
          <div class="split-2 rise" style="align-items:center">
            <div>
              <span class="eyebrow" style="margin-bottom:8px">Manfaat Utama bagi Masyarakat</span>
              <ul class="clean-list" style="gap:7px">
                ${MANFAAT.map((m) => `<li style="font-size:17.5px;line-height:1.35">${m}</li>`).join('')}
              </ul>
            </div>
            <div class="col-divided" style="display:grid;gap:12px">
              <div style="padding:16px 20px;background:var(--bg-1);border-left:5px solid var(--sky)">
                <span class="eyebrow">Formula Evaluasi Ekonomi</span>
                <p style="margin:6px 0 4px;font-size:18px;color:#ffffff"><b>NPV</b> = nilai kini manfaat − biaya &nbsp;|&nbsp; <b>BCR</b> = manfaat ÷ biaya &nbsp;|&nbsp; <b>IRR</b> = titik impas diskonto.</p>
                <p style="margin:0;font-size:15.5px;color:var(--dim);font-weight:300">Wajib memakai data survei pergerakan warga, biaya konstruksi riil, tarif, &amp; beban listrik PLN.</p>
              </div>
              <div class="note-bar warn" style="padding:12px 16px;font-size:16.5px">
                <b>Peringatan Kajian:</b> Konsep berpotensi kuat secara sosial &amp; lingkungan, tetapi <b>belum boleh diklaim layak finansial/BCR positif</b> sebelum studi kuantitatif dilakukan.
              </div>
            </div>
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 10: Timeline Implementasi (1 Slide — Parallelogram Roadmap) ---------- */
  const timelineSlide = {
    id: 'timeline',
    chapter: CH.evaluasi,
    title: 'Timeline Implementasi 2027–2036',
    notes: `
      <p><b>Roadmap Ilustratif 2027–2036:</b> Setiap tahap punya syarat keberhasilan (gerbang keputusan) sebelum lanjut ke tahap berikutnya agar anggaran aman.</p>`,
    mount(container) {
      container.innerHTML = `
        ${plateHtml({
          tag: '04 · Timeline Pelaksanaan',
          title: 'Roadmap Implementasi Ilustratif (2027–2036)',
          sub: 'Pelaksanaan bertahap yang dikendalikan oleh evaluasi objektif di setiap fase',
          num: '10'
        })}
        <div class="stage-body" style="justify-content:center;gap:28px">
          <div class="t26-timeline rise">
            <div class="t26-top-row">
              <div class="t26-card">
                <h4>01 · Persiapan</h4>
                <p>Survei asal-tujuan, studi kelayakan, AMDAL, izin lahan &amp; listrik PLN, serta DED awal.</p>
              </div>
              <div></div>
              <div class="t26-card">
                <h4>03 · Ekspansi</h4>
                <p>Tambah rute utama &amp; angkutan feeder berdasar hasil evaluasi koridor percontohan.</p>
              </div>
              <div></div>
              <div class="t26-card">
                <h4>05 · Optimalisasi</h4>
                <p>Tingkatkan efisiensi armada, kelola daur ulang baterai, &amp; perbarui layanan digital.</p>
              </div>
            </div>

            <div class="t26-para-row">
              <div class="t26-para"><span>2027</span></div>
              <div class="t26-para active"><span>2028 – 2029</span></div>
              <div class="t26-para"><span>2030 – 2032</span></div>
              <div class="t26-para"><span>2033 – 2034</span></div>
              <div class="t26-para"><span>2035 – 2036</span></div>
            </div>

            <div class="t26-bot-row">
              <div></div>
              <div class="t26-card">
                <h4>02 · Uji Coba (Pilot)</h4>
                <p>Bangun jalur awal prioritas, halte teduh, depo surya tahap 1, &amp; uji sistem informasi.</p>
              </div>
              <div></div>
              <div class="t26-card">
                <h4>04 · Surabaya Raya</h4>
                <p>Sambungkan rute lintas wilayah aglomerasi sesuai kesepakatan daerah &amp; pendanaan.</p>
              </div>
              <div></div>
            </div>
          </div>

          <div class="note-bar warn rise">
            <b>Syarat Lanjut Tiap Tahap:</b> Biaya terkendali · Jumlah penumpang pilot capai target · Pasokan PLN aman · Keselamatan terjamin · Anggaran operasional siap.
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 11: Dampak Lingkungan (AMDAL) & Dua Skenario Proyek (Tabel PNG) ---------- */
  const dampakSkenarioSlide = {
    id: 'dampak-skenario',
    chapter: CH.evaluasi,
    title: 'AMDAL & 2 Skenario Proyek',
    notes: `
      <p>Menjawab skenario jika proyek berhasil vs jika terjadi kendala/gagal mencapai target sekaligus antisipasi dampak lingkungan (AMDAL) dalam satu tabel yang jelas.</p>`,
    mount(container) {
      container.innerHTML = `
        ${plateHtml({
          tag: '04 · AMDAL & Skenario Risiko',
          title: 'Dampak Lingkungan & Dua Skenario Proyek',
          sub: 'Perbandingan kondisi jika proyek berhasil vs jika terjadi kendala beserta langkah penanganannya',
          num: '11'
        })}
        <div class="stage-body" style="justify-content:center;gap:22px">
          <div class="rise">
            <img class="table-fig" src="./assets/tables/tabel-skenario.png" alt="Tabel dampak lingkungan AMDAL dan dua skenario proyek berhasil vs gagal beserta solusi" style="max-height:480px" />
          </div>
          <div class="note-bar warn rise">
            <b>Prinsip AMDAL &amp; Kegagalan:</b> Dokumen izin lingkungan (AMDAL/UKL-UPL) wajib tuntas sebelum konstruksi. Jika satu komponen meleset dari target, lakukan koreksi terarah pada bagian itu—bukan menghentikan seluruh sistem tanpa evaluasi.
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 12: Landasan Hukum (1 Slide) ---------- */
  const landasanHukumSlide = {
    id: 'landasan-hukum',
    chapter: CH.penutup,
    title: 'Landasan Hukum & Dokumen Daerah',
    notes: `
      <p><b>Peringatan Hukum:</b> Daftar 10 regulasi ini adalah kerangka awal (bukan pendapat hukum). Wajib diverifikasi ulang pada naskah resmi di JDIH sebelum diajukan.</p>`,
    mount(container) {
      const DOK_DAERAH = [
        'RTRW Kota Surabaya dan RDTR yang berlaku.',
        'RPJPD, RPJMD, RKPD, & dokumen perencanaan transportasi daerah.',
        'Rencana jaringan trayek dan dokumen teknis koridor BRT.',
        'Perda/Perwali lalu lintas, parkir, serta pengelolaan trotoar.',
        'Persetujuan lingkungan (AMDAL/UKL-UPL) & izin teknis depo.'
      ];
      container.innerHTML = `
        ${plateHtml({
          tag: '05 · Landasan Hukum',
          title: '10 Landasan Hukum & Dokumen Daerah',
          sub: 'Payung regulasi transportasi jalan, kendaraan listrik, energi surya, lingkungan (PPLH), data pribadi, & KPBU',
          num: '12'
        })}
        <div class="stage-body" style="justify-content:center">
          <div style="display:grid;grid-template-columns:1.28fr 0.72fr;gap:36px;align-items:center" class="rise">
            <img class="table-fig" src="./assets/tables/tabel-hukum.png" alt="Tabel sepuluh landasan hukum nasional relevan untuk Surabaya Solar BRT" />
            <div class="col-divided" style="display:flex;flex-direction:column;gap:14px">
              <span class="eyebrow">Dokumen Daerah yang Wajib Dicek</span>
              <ul class="clean-list" style="gap:10px">
                ${DOK_DAERAH.map((d) => `<li style="font-size:18.5px;line-height:1.38">${d}</li>`).join('')}
              </ul>
              <div class="note-bar warn" style="font-size:16.5px;margin-top:6px">
                <b>Peringatan Hukum:</b> Kerangka awal (bukan pendapat hukum); wajib cek naskah resmi &amp; status perubahan di <b>JDIH</b> sebelum diajukan.
              </div>
            </div>
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 13: Kesimpulan & Penutup (1 Slide) ---------- */
  const kesimpulanSlide = {
    id: 'kesimpulan',
    chapter: CH.penutup,
    title: 'Kesimpulan & Langkah Pertama',
    notes: `
      <p><b>Penutup Kuat:</b> Tegaskan bahwa inti keberhasilan Surabaya Solar BRT ada pada integrasi perjalanan warga—bukan satu teknologi tunggal. Tutup dengan 7 langkah aksi awal.</p>`,
    mount(container) {
      const REKOM = [
        ['01', 'Lakukan survei asal-tujuan perjalanan warga & pemetaan kawasan terpadat.'],
        ['02', 'Audit Suroboyo Bus, Wira-Wiri, & Trans Semanggi agar perannya saling menguatkan.'],
        ['03', 'Pilih 1 koridor uji coba (pilot) paling layak dari sisi permintaan & lebar jalan.'],
        ['04', 'Kaji kesiapan daya listrik, panel surya, & baterai bersama PLN sejak awal.'],
        ['05', 'Bangun trotoar teduh & halte ramah disabilitas sebagai bagian inti, bukan tambahan.'],
        ['06', 'Tetapkan skema kontrak layanan, subsidi, & KPI operator sebelum pengadaan besar.'],
        ['07', 'Uji coba, ukur hasil nyata di lapangan, lalu perluas secara bertahap.']
      ];
      container.innerHTML = `
        <div class="auto-corner-num" aria-hidden="true">13</div>
        <div class="t5-split rise">
          <div class="t5-left-black">
            <div>
              <span class="eyebrow">05 · Kesimpulan &amp; Penutup</span>
              <h1 class="auto-title" style="font-size:64px;margin:10px 0 18px">SURABAYA<br>SOLAR BRT</h1>
              <p style="margin:0 0 24px;font-size:20.5px;font-weight:300;line-height:1.5;color:#e2e8f0">
                Dari ketergantungan kendaraan pribadi menuju angkutan umum yang cepat, sejuk, dan terhubung mulus. <b style="color:#ffffff">Satu kota, satu jaringan transportasi, dan masa depan Surabaya yang lebih berkelanjutan.</b>
              </p>
              <div class="t2-para-pill"><span>Terima Kasih</span></div>
            </div>
            <div class="t5-copy-badge" style="width:230px;height:86px;padding:16px 24px;font-size:19px">SURABAYA · 2026</div>
          </div>

          <div class="t5-right" style="justify-content:center;gap:24px;padding-top:78px;padding-bottom:74px">
            <div>
              <span class="eyebrow" style="margin-bottom:10px">7 Langkah Pertama yang Direkomendasikan</span>
              <div style="display:grid;gap:10px">
                ${REKOM.map(
                  ([no, txt]) => `
                  <div style="display:grid;grid-template-columns:42px 1fr;gap:12px;align-items:baseline;padding-bottom:8px;border-bottom:1px solid var(--edge)">
                    <span class="oswald" style="font-size:22px;color:var(--sky);font-weight:700">${no}</span>
                    <p style="margin:0;font-size:18.5px;font-weight:300;color:#ffffff;line-height:1.36">${txt}</p>
                  </div>`
                ).join('')}
              </div>
            </div>
            <div style="height:136px;overflow:hidden;border:1.5px solid var(--edge-strong)">
              <img src="./assets/bus/bus-hero.jpg" alt="Bus listrik BRT Surabaya" style="width:100%;height:100%;object-fit:cover;display:block" />
            </div>
          </div>
        </div>`;
    }
  };

  window.MBGDeck.slides.push(
    kelayakanSlide,
    timelineSlide,
    dampakSkenarioSlide,
    landasanHukumSlide,
    kesimpulanSlide
  );

  /* ---------- Naskah Narasi Presenter ---------- */
  const NASKAH = {
    cover: [
      'Selamat pagi/siang Bapak, Ibu, dan rekan-rekan sekalian. Kami mempersembahkan proposal konsep Smart City dan transformasi transportasi publik: Surabaya Solar BRT.'
    ],
    'latar-belakang': [
      'Mengapa ide ini dipilih? Pertumbuhan mobilitas Surabaya menuntut angkutan umum yang cepat dan nyaman di tengah iklim kota yang panas. Penting dicatat bahwa Surabaya tidak mulai dari nol, karena sudah ada Suroboyo Bus, Wira-Wiri, Trans Semanggi, Gobis, dan SITS yang akan diperkuat dan diintegrasikan.'
    ],
    masalah: [
      'Saat ini ada tujuh masalah utama yang membuat warga masih bergantung pada kendaraan pribadi: bus sering terjebak macet bersama lalu lintas umum, sulitnya akses jalan kaki dari rumah ke halte, perpindahan antarmoda yang belum mulus, emisi armada lama, ketidakpastian jadwal, dan akses ramah disabilitas yang belum merata.'
    ],
    'konsep-ide': [
      'Dalam satu konsep terpadu, Surabaya Solar BRT menyatukan lima komponen inti: bus listrik cepat berjalur khusus, angkutan penghubung dari permukiman, depo tenaga surya dengan baterai penyimpan, trotoar teduh yang inklusif, serta platform data real-time dari pintu rumah sampai tujuan akhir.'
    ],
    inovasi: [
      'Nilai tambah dan inovasi utama ide ini terletak pada integrasi jalur khusus dan feeder, pengisian daya berbasis panel surya dan BESS untuk meringankan beban puncak PLN, desain halte teduh khas iklim tropis panas, serta sistem informasi terbuka tanpa terkunci satu vendor.'
    ],
    'pilar-smartcity': [
      'Program ini berkontribusi nyata pada enam pilar Smart City: Smart Governance lewat kendali jadwal berbasis data, Smart Branding wajah kota bersih, Smart Economy untuk teknisi EV dan UMKM halte, Smart Living lewat akses sejuk ke layanan kota, Smart Society yang inklusif, dan Smart Environment lewat elektrifikasi serta tenaga surya.'
    ],
    'cara-kerja-ide': [
      'Secara praktis, warga berangkat dari rumah mengecek jadwal via aplikasi atau papan halte, berjalan di trotoar teduh ke halte kecil, dijemput feeder listrik, pindah ke bus cepat jalur khusus dengan satu tiket non-tunai, dan tiba di tujuan. Di balik layar, GPS, penghitung penumpang, dan data daya membantu operator menambah bus cadangan saat jam sibuk.'
    ],
    'alokasi-dana': [
      'Untuk gambaran investasi jangka panjang skala Surabaya Raya, simulasi indikatif Rp200 triliun menempatkan porsi terbesar pada jalur khusus BRT 24 persen dan bus listrik utama 21 persen. Biaya operasional, perawatan baterai, dan subsidi dihitung terpisah dengan opsi pendanaan gabungan APBN, APBD, KPBU, green finance, dan non-tiket.'
    ],
    kelayakan: [
      'Kelayakan proyek dinilai tidak hanya dari harga tiket, tetapi dari penghematan waktu tempuh warga, penghematan biaya BBM pribadi, udara lebih bersih, dan pergerakan ekonomi sekitar halte. Namun klaim NPV dan BCR positif tetap wajib menunggu hasil survei dan kajian kuantitatif resmi.'
    ],
    timeline: [
      'Pelaksanaan dirancang bertahap pada roadmap ilustratif 2027 hingga 2036, dimulai dari studi dan AMDAL pada 2027, uji coba koridor pilot pada 2028–2029, ekspansi rute, hingga integrasi Surabaya Raya dan optimalisasi teknologi dengan syarat evaluasi di setiap gerbang fase.'
    ],
    'dampak-skenario': [
      'Tabel dampak dan dua skenario ini merangkum skenario berhasil versus jika terjadi kendala di lapangan beserta mitigasinya—termasuk kewajiban AMDAL sebelum konstruksi, pengelolaan limbah baterai EV, rekayasa lalu lintas jika konstruksi padat, dan langkah koreksi bila penumpang atau daya PLN di bawah target.'
    ],
    'landasan-hukum': [
      'Dari sisi regulasi, konsep ini disusun mengacu pada sepuluh payung hukum nasional—seperti UU LLAJ, UU Jalan, UU Disabilitas, Perpres Kendaraan Listrik, Perpres Energi Terbarukan, UU PPLH, UU Perlindungan Data Pribadi, dan KPBU—beserta dokumen daerah Surabaya yang wajib diverifikasi di JDIH.'
    ],
    kesimpulan: [
      'Sebagai penutup, kekuatan Surabaya Solar BRT ada pada penyatuan seluruh rantai perjalanan penumpang. Langkah paling realistis tahap pertama adalah survei asal-tujuan, audit layanan eksisting, memilih satu koridor uji coba, dan mengkaji kesiapan listrik bersama PLN. Terima kasih.'
    ]
  };

  function boot() {
    const slides = window.MBGDeck.slides.map((s) => Object.assign({}, s, { script: NASKAH[s.id] || [] }));
    const presenter = new Presenter(slides);
    presenter.start();
    window.__SURABAYA_SOLAR_BRT_DECK__ = presenter;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
