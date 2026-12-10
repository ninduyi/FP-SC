/**
 * Bab 4 & Bab 5 — Slide 09–13 (Tanpa oval pill, teks diperbesar & terpusat)
 */

(function () {
  const { CH, Presenter, plateHtml } = window.MBGDeck;

  /* ---------- Slide 09: Kelayakan Ekonomi & Manfaat ---------- */
  const kelayakanSlide = {
    id: 'kelayakan',
    chapter: CH.evaluasi,
    title: 'Kelayakan Ekonomi & Manfaat Warga',
    notes: `
      <p>Kelayakan dinilai dari penghematan waktu, efisiensi biaya BBM, udara bersih, dan kajian kuantitatif NPV/BCR resmi.</p>`,
    mount(container) {
      const MANFAAT = [
        'Menghemat waktu tempuh warga karena bus bebas macet.',
        'Mengurangi pengeluaran BBM & perawatan kendaraan pribadi.',
        'Menurunkan asap knalpot dan menjaga kebersihan udara kota.',
        'Membuka akses kerja, sekolah, kampus, & RS lebih merata.',
        'Menggerakkan usaha UMKM di sekitar halte & titik transit.'
      ];
      container.innerHTML = `
        ${plateHtml({
          title: 'Kelayakan Ekonomi & Manfaat untuk Warga',
          sub: 'Dinilai dari penghematan waktu, efisiensi biaya warga, kualitas udara, dan kajian kuantitatif resmi',
          num: '09'
        })}
        <div class="stage-body">
          <div class="rise" style="width:100%">
            <img class="table-fig" src="./assets/tables/tabel-kelayakan.png" alt="Tabel empat kacamata analisis kelayakan proyek" style="max-height:330px" />
          </div>
          <div class="split-2 rise">
            <div class="glass-card" style="padding:22px 26px">
              <span class="eyebrow" style="margin-bottom:10px">Manfaat Utama bagi Masyarakat</span>
              <ul class="clean-list" style="gap:8px">
                ${MANFAAT.map((m) => `<li style="font-size:19px;line-height:1.4">${m}</li>`).join('')}
              </ul>
            </div>
            <div class="glass-card" style="padding:24px 28px;display:flex;flex-direction:column;justify-content:center;text-align:center;gap:12px">
              <span class="eyebrow">Aturan Evaluasi (NPV · BCR · IRR)</span>
              <p style="margin:0;font-size:20.5px;color:#ffffff;font-weight:500;line-height:1.45">
                <b>NPV</b> = nilai kini manfaat − biaya<br>
                <b>BCR</b> = manfaat ÷ biaya &nbsp;|&nbsp; <b>IRR</b> = tingkat impas diskonto
              </p>
              <p style="margin:0;font-size:18.5px;color:var(--dim);font-weight:300;line-height:1.46">
                Konsep berpotensi kuat secara sosial &amp; lingkungan, tetapi belum boleh diklaim layak finansial sebelum survei asal-tujuan, biaya riil, tarif, &amp; beban PLN dihitung kuantitatif.
              </p>
            </div>
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 10: Timeline Implementasi ---------- */
  const timelineSlide = {
    id: 'timeline',
    chapter: CH.evaluasi,
    title: 'Timeline Pelaksanaan (2027–2036)',
    notes: `
      <p><b>Roadmap Ilustratif 2027–2036:</b> Setiap fase dikendalikan evaluasi objektif sebelum lanjut ke tahap berikutnya.</p>`,
    mount(container) {
      const SYARAT = ['Biaya Terkendali', 'Penumpang Pilot Capai Target', 'Daya PLN Aman', 'Keselamatan Terjamin', 'Anggaran Operasi Siap'];
      container.innerHTML = `
        ${plateHtml({
          title: 'Roadmap Implementasi Ilustratif (2027–2036)',
          sub: 'Pelaksanaan bertahap yang dikendalikan oleh evaluasi objektif di setiap fase',
          num: '10'
        })}
        <div class="stage-body" style="gap:28px">
          <div class="t26-timeline rise">
            <div class="t26-top-row">
              <div class="t26-card">
                <h4>01 · Persiapan</h4>
                <p>Survei asal-tujuan, studi kelayakan, AMDAL, izin lahan &amp; listrik PLN, serta DED awal.</p>
              </div>
              <div></div>
              <div class="t26-card">
                <h4>03 · Ekspansi</h4>
                <p>Tambah rute utama &amp; angkutan feeder berdasar evaluasi koridor percontohan.</p>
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
                <p>Sambungkan rute lintas wilayah aglomerasi sesuai kesepakatan daerah &amp; dana.</p>
              </div>
              <div></div>
            </div>
          </div>

          <div class="cover-pills rise">
            ${SYARAT.map((s) => `<span class="cover-pill">✓ ${s}</span>`).join('')}
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 11: Dampak Lingkungan (AMDAL) & Dua Skenario Proyek ---------- */
  const dampakSkenarioSlide = {
    id: 'dampak-skenario',
    chapter: CH.evaluasi,
    title: 'Dampak Lingkungan & Dua Skenario Proyek',
    notes: `
      <p>Membandingkan kondisi jika proyek berhasil versus jika terjadi kendala/gagal mencapai target beserta solusi dan kesiapan AMDAL dalam satu tabel utuh.</p>`,
    mount(container) {
      container.innerHTML = `
        ${plateHtml({
          title: 'Dampak Lingkungan & Dua Skenario Proyek',
          sub: 'Perbandingan kondisi jika proyek berhasil versus jika terjadi kendala beserta langkah penanganannya',
          num: '11'
        })}
        <div class="stage-body">
          <div class="rise" style="width:100%">
            <img class="table-fig" src="./assets/tables/tabel-skenario.png" alt="Tabel dampak lingkungan AMDAL dan dua skenario proyek berhasil vs gagal beserta solusi" style="max-height:575px" />
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 12: Landasan Hukum & Dokumen Daerah ---------- */
  const landasanHukumSlide = {
    id: 'landasan-hukum',
    chapter: CH.penutup,
    title: 'Landasan Hukum & Dokumen Daerah',
    notes: `
      <p><b>Peringatan Hukum:</b> Daftar 10 regulasi ini adalah kerangka awal (bukan pendapat hukum) dan wajib diverifikasi pada naskah resmi di JDIH sebelum diajukan.</p>`,
    mount(container) {
      const DOK_DAERAH = [
        'RTRW Kota Surabaya dan RDTR yang berlaku.',
        'RPJPD, RPJMD, RKPD, & dokumen perencanaan transportasi.',
        'Rencana jaringan trayek dan dokumen teknis koridor BRT.',
        'Perda/Perwali lalu lintas, parkir, serta pengelolaan trotoar.',
        'Persetujuan lingkungan (AMDAL/UKL-UPL) & izin teknis depo.'
      ];
      container.innerHTML = `
        ${plateHtml({
          title: '10 Landasan Hukum & Dokumen Daerah',
          sub: 'Payung regulasi transportasi jalan, kendaraan listrik, energi surya, lingkungan, data pribadi, & KPBU',
          num: '12'
        })}
        <div class="stage-body">
          <div style="display:grid;grid-template-columns:1.22fr 0.78fr;gap:32px;align-items:center;width:100%" class="rise">
            <img class="table-fig" src="./assets/tables/tabel-hukum.png" alt="Tabel sepuluh landasan hukum nasional relevan untuk Surabaya Solar BRT" />
            <div class="glass-card" style="display:flex;flex-direction:column;gap:16px">
              <div style="text-align:center">
                <span class="eyebrow" style="font-size:17px">Dokumen Daerah &amp; Verifikasi JDIH</span>
              </div>
              <ul class="clean-list" style="gap:10px">
                ${DOK_DAERAH.map((d) => `<li style="font-size:19px;line-height:1.42">${d}</li>`).join('')}
              </ul>
              <p style="margin:6px 0 0;padding-top:14px;border-top:1px solid var(--edge);font-size:17.5px;color:var(--dim);text-align:center;font-weight:300;line-height:1.45">
                Seluruh regulasi di atas merupakan kerangka awal dan wajib dicek naskah resminya di <b style="color:#ffffff">JDIH</b> sebelum diajukan.
              </p>
            </div>
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 13: Kesimpulan & Penutup ---------- */
  const kesimpulanSlide = {
    id: 'kesimpulan',
    chapter: CH.penutup,
    title: 'Kesimpulan & Langkah Pertama',
    notes: `
      <p><b>Penutup Kuat:</b> Tegaskan inti kekuatan Surabaya Solar BRT ada pada penyatuan perjalanan penumpang, dan tutup dengan 7 langkah awal.</p>`,
    mount(container) {
      const REKOM = [
        ['01', 'Survei asal-tujuan warga & pemetaan jalur terpadat.'],
        ['02', 'Audit Suroboyo Bus, Wira-Wiri, & Trans Semanggi.'],
        ['03', 'Pilih 1 koridor uji coba (pilot) paling layak.'],
        ['04', 'Kaji kesiapan daya, PV, & baterai bersama PLN.'],
        ['05', 'Bangun trotoar teduh & halte inklusif sejak awal.'],
        ['06', 'Tetapkan skema kontrak, subsidi, & KPI operator.'],
        ['07', 'Uji coba, evaluasi lapangan, lalu perluas bertahap.']
      ];
      container.innerHTML = `
        ${plateHtml({
          title: 'Kesimpulan & Langkah Pertama',
          sub: 'Satu kota, satu jaringan transportasi, dan masa depan Surabaya yang lebih berkelanjutan',
          num: '13'
        })}
        <div class="stage-body" style="gap:24px">
          <div class="closing-banner rise">
            <div class="closing-banner-bg">
              <img src="./assets/bus/bus-corridor.jpg" alt="Koridor BRT modern Surabaya" />
            </div>
            <div class="closing-banner-content">
              <div style="text-align:left;max-width:980px">
                <span class="eyebrow">Pesan Inti Proposal</span>
                <p style="margin:6px 0 0;font-size:22.5px;font-weight:400;line-height:1.45;color:#ffffff">
                  Dari ketergantungan kendaraan pribadi menuju angkutan umum yang cepat, sejuk, dan terhubung mulus dari rumah ke tujuan akhir.
                </p>
              </div>
              <div class="t2-para-pill"><span>Terima Kasih</span></div>
            </div>
          </div>

          <div class="rekom-grid rise">
            ${REKOM.map(
              ([no, txt]) => `
              <div class="rekom-card">
                <span>${no}</span>
                <p>${txt}</p>
              </div>`
            ).join('')}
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
      'Selamat pagi/siang Bapak, Ibu, dan rekan-rekan sekalian. Kami mempersembahkan proposal konsep Smart City dan transportasi publik: Surabaya Solar BRT.'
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
      'Pelaksanaan dirancang bertahap pada roadmap ilustratif 2027 hingga 2036, dimulai dari studi dan AMDAL pada 2027, uji coba koridor pilot pada 2028–2029, ekspansi rute, hingga integrasi Surabaya Raya dan optimalisasi teknologi dengan syarat evaluasi di setiap fase.'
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
