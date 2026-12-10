/**
 * Bab 4 bagian 2 & Bab 5 — Slide 16–21 (Gaya persis AUTOMOBILE - Dark.pptx, tema BUS / Surabaya Solar BRT)
 */

(function () {
  const { CH, Presenter, plateHtml, updatePlate } = window.MBGDeck;

  /* ---------- Slide 16: KPI & Evaluasi (Template Slide 12 — Floating White Card + Table PNG) ---------- */
  const kpiSlide = {
    id: 'kpi',
    chapter: CH.pilot,
    title: 'KPI & Evaluasi Kinerja',
    notes: `
      <p>Tekankan bahwa seluruh target awal (ketepatan waktu ≥90%, kepuasan ≥85%, headway 5–10 menit saat puncak) adalah <b>target usulan / aspirasi</b> yang wajib divalidasi setelah survei baseline.</p>`,
    mount(container) {
      const SIKLUS = [
        'Harian: pemantauan operasi oleh operator.',
        'Bulanan: review kinerja oleh Dishub & pengelola.',
        'Kuartalan: audit layanan, keselamatan, & energi.',
        'Tahunan: evaluasi dampak & publikasi kinerja.',
        'Berbasis bukti: penyesuaian rute & headway.'
      ];
      container.innerHTML = `
        ${plateHtml({
          tag: '04 · KPI & Evaluasi',
          title: 'Indikator Kinerja (KPI) & Siklus Evaluasi',
          sub: 'Sepuluh KPI utama dengan target awal usulan & siklus evaluasi berkala',
          num: '16'
        })}
        <div class="stage-body">
          <div style="display:grid;grid-template-columns:1.25fr 0.75fr;gap:36px;align-items:center;flex:1" class="rise">
            <img class="table-fig" src="./assets/tables/tabel-kpi.png" alt="Tabel sepuluh KPI Surabaya Solar BRT" />

            <div style="display:flex;flex-direction:column;gap:18px">
              <div class="t12-white-card" style="padding:24px 28px">
                <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px">
                  <span class="eyebrow" style="color:#6C7A89">Target Awal Usulan</span>
                  <span class="t12-big-year" style="font-size:48px">2026</span>
                </div>
                <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;border-top:2px solid #e2e8f0;padding-top:14px">
                  <div><b class="oswald" style="font-size:34px;color:#2563eb;display:block">≥ 90%</b><span style="font-size:14px;color:#334155">Ketepatan waktu</span></div>
                  <div><b class="oswald" style="font-size:34px;color:#000000;display:block">5–10m</b><span style="font-size:14px;color:#334155">Headway puncak</span></div>
                  <div><b class="oswald" style="font-size:34px;color:#2563eb;display:block">≥ 85%</b><span style="font-size:14px;color:#334155">Kepuasan warga</span></div>
                </div>
              </div>

              <div style="padding:18px 22px;background:var(--bg-1);border-left:4px solid var(--sky)">
                <span class="eyebrow" style="margin-bottom:8px">12.1 Siklus Evaluasi (5 Tahap)</span>
                <ul class="clean-list" style="gap:6px">
                  ${SIKLUS.map((s) => `<li style="font-size:17.5px;line-height:1.35">${s}</li>`).join('')}
                </ul>
              </div>
            </div>
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 17: Timeline Implementasi (Template Slide 26 — Parallelogram Timeline) ---------- */
  const timelineSlide = {
    id: 'timeline',
    chapter: CH.penutup,
    title: 'Timeline Implementasi 2027–2036',
    notes: `
      <p><b>Roadmap Ilustratif 2027–2036:</b> Menggunakan gaya timeline jajaran genjang persis Slide 26 template. Setiap fase memiliki <b>Gerbang Keputusan</b> lanjut/tidak lanjut yang objektif.</p>`,
    mount(container) {
      container.innerHTML = `
        ${plateHtml({
          tag: '05 · Timeline Implementasi',
          title: 'Roadmap Implementasi Ilustratif (2027–2036)',
          sub: 'Jadwal bertahap yang dikendalikan oleh gerbang keputusan di setiap fase',
          num: '17'
        })}
        <div class="stage-body" style="justify-content:space-between">
          <div class="t26-timeline rise">
            <!-- Atas: Fase 1, 3, 5 -->
            <div class="t26-top-row">
              <div class="t26-card">
                <h4>01 · Persiapan</h4>
                <p>Survei asal-tujuan, kajian lalin, studi kelayakan, lahan, studi energi, DED awal, &amp; struktur dana.</p>
              </div>
              <div></div>
              <div class="t26-card">
                <h4>03 · Ekspansi</h4>
                <p>Tambah koridor &amp; feeder berdasar evaluasi pilot; naikkan kapasitas charging, PV, &amp; integrasi tiket.</p>
              </div>
              <div></div>
              <div class="t26-card">
                <h4>05 · Optimalisasi</h4>
                <p>Peningkatan produktivitas armada, manajemen baterai, pembaruan teknologi, &amp; evaluasi emisi.</p>
              </div>
            </div>

            <!-- Tengah: 5 Parallelogram Tahun -->
            <div class="t26-para-row">
              <div class="t26-para"><span>2027</span></div>
              <div class="t26-para active"><span>2028 – 2029</span></div>
              <div class="t26-para"><span>2030 – 2032</span></div>
              <div class="t26-para"><span>2033 – 2034</span></div>
              <div class="t26-para"><span>2035 – 2036</span></div>
            </div>

            <!-- Bawah: Fase 2, 4 -->
            <div class="t26-bot-row">
              <div></div>
              <div class="t26-card">
                <h4>02 · Pilot</h4>
                <p>Bangun koridor prioritas awal, depo &amp; charging, PV tahap 1, halte, pedestrian, &amp; platform.</p>
              </div>
              <div></div>
              <div class="t26-card">
                <h4>04 · Surabaya Raya</h4>
                <p>Penguatan koneksi lintas wilayah &amp; moda berdasar kesepakatan kelembagaan, tarif, &amp; dana.</p>
              </div>
              <div></div>
            </div>
          </div>

          <div class="note-bar warn rise">
            <b>Gerbang Keputusan Setiap Fase:</b> Biaya &amp; jadwal terkendali · Ridership pilot penuhi ambang · Kesiapan listrik PLN terjamin · Keselamatan terpenuhi · Pendanaan operasi tersedia.
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 18: Risiko & Skenario (Beat 1 Table PNG + Beat 2 Template Slide 8 Dual Strip) ---------- */
  const risikoSlide = {
    id: 'risiko',
    chapter: CH.penutup,
    title: 'Risiko & Skenario',
    beats: 2,
    notes: `
      <p>Beat 1 memaparkan 8 risiko utama beserta penyebab potensial dan langkah mitigasi.</p>
      <p>Beat 2 menggunakan layout Slide 8 template (banner foto bus + split panel slate-blue vs hitam murni) untuk membandingkan Skenario Keberhasilan vs Kinerja di Bawah Target.</p>`,
    mount(container, ctx) {
      const SUKSES = [
        'Koridor prioritas memberi keunggulan waktu tempuh & ketepatan jadwal.',
        'Penumpang naik karena akses feeder & pedestrian teduh nyaman.',
        'Bus listrik menurunkan emisi langsung; solar depot kurangi beban grid.',
        'Data membantu mengalokasikan armada & simpul transit makin aktif.'
      ];
      const BAWAH = [
        'Ridership rendah → evaluasi rute, lokasi halte, tarif, & integrasi.',
        'Biaya operasi tinggi → optimalkan jadwal, utilisasi, & konsumsi energi.',
        'Koridor gagal dipisah → terapkan queue jump & prioritas sinyal.',
        'PV kurang / ekspansi tertunda → grid jadi utama & fokus koridor efektif.'
      ];

      const renderBeat = (beat) => {
        if (beat === 0) {
          container.innerHTML = `
            ${plateHtml({
              tag: '05 · Risiko & Skenario',
              title: 'Matriks 8 Risiko & Mitigasi',
              sub: 'Antisipasi risiko permintaan, konstruksi, daya PLN, baterai, siber, & subsidi',
              beats: 2,
              beat: 0,
              num: '18'
            })}
            <div class="stage-body" style="justify-content:center">
              <img class="table-fig rise" src="./assets/tables/tabel-risiko.png" alt="Tabel delapan risiko proyek Surabaya Solar BRT dan mitigasinya" />
            </div>`;
        } else {
          container.innerHTML = `
            <div class="auto-corner-num" aria-hidden="true">18</div>
            <div style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:space-between" class="rise">
              <div class="t8-banner">
                <img src="./assets/bus/bus-interior.jpg" alt="Interior kabin bus listrik modern dan layar rute digital" />
              </div>

              <div class="t8-dual" style="flex:1">
                <div class="t8-slate">
                  <span class="oswald" style="font-size:28px;letter-spacing:0.06em;display:block;margin-bottom:12px">14.1 · SKENARIO KEBERHASILAN</span>
                  <ul class="clean-list" style="gap:10px">
                    ${SUKSES.map((s) => `<li style="color:#ffffff;font-size:19.5px">${s}</li>`).join('')}
                  </ul>
                </div>
                <div class="t8-black">
                  <span class="oswald" style="font-size:28px;letter-spacing:0.06em;color:var(--amber);display:block;margin-bottom:12px">14.2 · KINERJA DI BAWAH TARGET</span>
                  <ul class="clean-list" style="gap:10px">
                    ${BAWAH.map((b) => `<li style="color:#e2e8f0;font-size:19.5px">${b}</li>`).join('')}
                  </ul>
                </div>
              </div>

              <div style="padding:18px 112px;background:var(--bg-0);border-top:1px solid var(--edge);font-size:19.5px;color:#e2e8f0">
                <b style="color:var(--amber)">Prinsip Manajemen Kegagalan:</b> Jika satu komponen tidak mencapai target, lakukan koreksi terarah pada komponen tersebut—hindari menghentikan seluruh program tanpa evaluasi.
              </div>
            </div>`;
        }
      };

      renderBeat(0);
      ctx.registerHooks({ setBeat: renderBeat });
    }
  };

  /* ---------- Slide 19: Landasan Hukum & Tata Kelola Kelembagaan (2 Beats) ---------- */
  const legalTataKelolaSlide = {
    id: 'legal-tata-kelola',
    chapter: CH.penutup,
    title: 'Landasan Hukum & Kelembagaan',
    beats: 2,
    notes: `
      <p><b>Peringatan Hukum:</b> Daftar 10 regulasi merupakan kerangka awal (bukan pendapat hukum). Tim wajib memeriksa naskah resmi dan aturan daerah terbaru di JDIH sebelum pengajuan.</p>`,
    mount(container, ctx) {
      const DOK_DAERAH = [
        'RTRW Kota Surabaya dan RDTR yang berlaku.',
        'RPJPD, RPJMD, RKPD, & dokumen strategis transportasi tahun pelaksanaan.',
        'Rencana jaringan trayek, rencana induk transportasi, & dokumen BRT.',
        'Perda/Perwali penyelenggaraan transportasi, lalu lintas, parkir, & pedestrian.',
        'Dokumen lingkungan dan perizinan teknis depo, terminal, jalur, & energi.'
      ];

      const renderBeat = (beat) => {
        const body = container.querySelector('#leg-body');
        if (beat === 0) {
          body.innerHTML = `
            <div style="display:grid;grid-template-columns:1.28fr 0.72fr;gap:36px;align-items:center;flex:1" class="rise">
              <img class="table-fig" src="./assets/tables/tabel-hukum.png" alt="Tabel sepuluh landasan hukum nasional relevan untuk Surabaya Solar BRT" />
              <div class="col-divided" style="display:flex;flex-direction:column;gap:14px">
                <span class="eyebrow">15.1 Dokumen Daerah</span>
                <ul class="clean-list" style="gap:10px">
                  ${DOK_DAERAH.map((d) => `<li style="font-size:18.5px;line-height:1.38">${d}</li>`).join('')}
                </ul>
                <div class="note-bar warn" style="font-size:17px;margin-top:6px">
                  <b>Peringatan Hukum:</b> Kerangka awal (bukan pendapat hukum); wajib cek naskah resmi &amp; status perubahan di JDIH sebelum diajukan.
                </div>
              </div>
            </div>`;
        } else {
          body.innerHTML = `
            <div class="rise" style="flex:1;display:flex;align-items:center">
              <img class="table-fig" src="./assets/tables/tabel-kelembagaan.png" alt="Tabel pembagian peran tujuh pihak dalam tata kelola kelembagaan Surabaya Solar BRT" />
            </div>
            <div class="note-bar rise">
              <b>Koordinasi Lintas Kewenangan:</b> Keberhasilan proyek bergantung pada sinkronisasi <b>Pemkot/Dishub</b>, <b>Pemprov Jatim</b> (Surabaya Raya), <b>Kemenhub</b>, <b>PLN</b>, operator bus, penyedia teknologi, dan warga.
            </div>`;
        }
      };

      container.innerHTML = `
        ${plateHtml({
          tag: '05 · Landasan Hukum & Tata Kelola',
          title: '10 Landasan Hukum & Dokumen Daerah',
          sub: 'Kerangka regulasi transportasi jalan, EV, energi terbarukan, lingkungan, PDP, & KPBU',
          beats: 2,
          beat: 0,
          num: '19'
        })}
        <div class="stage-body" id="leg-body" style="justify-content:space-between"></div>`;

      renderBeat(0);
      ctx.registerHooks({
        setBeat(beat) {
          updatePlate(container, {
            beats: 2,
            beat,
            title: beat === 0 ? '10 Landasan Hukum & Dokumen Daerah' : '15.2 Tata Kelola Kelembagaan',
            sub:
              beat === 0
                ? 'Kerangka regulasi transportasi jalan, EV, energi terbarukan, lingkungan, PDP, & KPBU'
                : 'Pembagian peran tujuh pihak dari Pemkot, Pemprov, Kemenhub, PLN, hingga komunitas'
          });
          renderBeat(beat);
        }
      });
    }
  };

  /* ---------- Slide 20: Rekomendasi & Penutup (Template Slide 5 — Black Left Panel + Photo Right) ---------- */
  const rekomendasiPenutupSlide = {
    id: 'rekomendasi-penutup',
    chapter: CH.penutup,
    title: 'Rekomendasi & Kesimpulan',
    notes: `
      <p><b>Penutup Kuat:</b> Kekuatan Surabaya Solar BRT terletak pada integrasi seluruh perjalanan penumpang—bukan pada satu teknologi tunggal. Sampaikan tujuh langkah aksi tahap pertama lalu tutup dengan pesan inti.</p>`,
    mount(container) {
      const REKOM = [
        ['01', 'Mulai dari studi asal-tujuan dan pemetaan permintaan tinggi.'],
        ['02', 'Audit layanan eksisting & tentukan peran Suroboyo Bus, Wira-Wiri, & Trans Semanggi.'],
        ['03', 'Pilih pilot corridor berdasarkan kelayakan ruang jalan, permintaan, & simpul transit.'],
        ['04', 'Lakukan studi kelistrikan, solar PV, BESS, & charging bersama PLN serta penyedia teknis.'],
        ['05', 'Rancang pedestrian & halte sebagai bagian inti proyek koridor, bukan tambahan belakangan.'],
        ['06', 'Tetapkan model operasi, kontrak layanan, subsidi, KPI, & pemeliharaan sebelum pengadaan besar.'],
        ['07', 'Uji coba, evaluasi terukur, lalu perluas berdasarkan hasil lapangan.']
      ];
      container.innerHTML = `
        <div class="auto-corner-num" aria-hidden="true">20</div>
        <div class="t5-split rise">
          <div class="t5-left-black">
            <div>
              <span class="eyebrow">16.2 Kesimpulan &amp; Penutup</span>
              <h1 class="auto-title" style="font-size:66px;margin:10px 0 20px">SURABAYA<br>SOLAR BRT</h1>
              <p style="margin:0 0 24px;font-size:21px;font-weight:300;line-height:1.5;color:#e2e8f0">
                Dari ketergantungan kendaraan pribadi menuju mobilitas publik yang terintegrasi. <b style="color:#ffffff">Satu kota, satu jaringan transportasi, dan masa depan yang lebih berkelanjutan.</b>
              </p>
              <div class="t2-para-pill"><span>Terima Kasih</span></div>
            </div>
            <div class="t5-copy-badge" style="width:230px;height:86px;padding:16px 24px;font-size:19px">SURABAYA · 2026</div>
          </div>

          <div class="t5-right" style="justify-content:space-between;padding-top:78px;padding-bottom:74px">
            <div>
              <span class="eyebrow" style="margin-bottom:10px">16.1 Tujuh Rekomendasi Tahap Pertama</span>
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

  /* ---------- Slide 21: Asumsi, Glosarium & Referensi Verifikasi (2 Beats) ---------- */
  const lampiranReferensiSlide = {
    id: 'lampiran-referensi',
    chapter: CH.penutup,
    title: 'Asumsi, Glosarium & Referensi',
    beats: 2,
    notes: `
      <p>Beat 1 memakai panel putih-gelap untuk merangkum Batasan Dokumen (Lampiran A) dan Glosarium istilah teknis (Lampiran C).</p>
      <p>Beat 2 menyajikan daftar lengkap sumber verifikasi resmi (Lampiran D) untuk penyusunan dokumen final.</p>`,
    mount(container, ctx) {
      const GLOS = [
        ['BRT', 'Bus Rapid Transit berjalur khusus & stasiun terstruktur.'],
        ['Feeder', 'Angkutan pengumpan dari permukiman ke koridor utama.'],
        ['BESS & PV', 'Battery Energy Storage System & panel surya fotovoltaik.'],
        ['ETA & AVL', 'Estimated Time of Arrival & Automatic Vehicle Location.'],
        ['Headway', 'Jarak waktu kedatangan antarbus pada satu rute.'],
        ['KPBU & TOD', 'Kerja Sama Pemerintah–Badan Usaha & Transit-Oriented Development.'],
        ['CBA / NPV / BCR', 'Cost-Benefit Analysis, Net Present Value, Benefit-Cost Ratio.']
      ];
      const REFS = [
        ['Regulasi Nasional', 'JDIH BPK RI — peraturan.bpk.go.id'],
        ['Regulasi Transportasi', 'JDIH Kementerian Perhubungan — jdih.dephub.go.id'],
        ['Regulasi Energi', 'JDIH Kementerian ESDM — jdih.esdm.go.id'],
        ['Regulasi & Portal Daerah', 'JDIH & Portal Pemkot Surabaya — jdih.surabaya.go.id & surabaya.go.id'],
        ['Layanan Transportasi Kota', 'Dinas Perhubungan Kota Surabaya — dokumen & statistik resmi'],
        ['Kelistrikan & Grid', 'PT PLN (Persero) — informasi teknis penyambungan & pasokan listrik'],
        ['Benchmark Internasional', 'ADB (transportasi & bus listrik) · Transport for NSW (Sydney) · LTA Singapore']
      ];

      const renderBeat = (beat) => {
        if (beat === 0) {
          container.innerHTML = `
            <div class="auto-corner-num" aria-hidden="true">21</div>
            <div class="t16-split rise">
              <div class="t16-left">
                <div class="t16-left-top">
                  <span class="auto-kicker">05 · Lampiran &amp; Batasan</span>
                  <h1 class="auto-title" style="font-size:46px">Asumsi &amp; Glosarium</h1>
                  <div class="plate-beats"><b class="now"></b><b></b></div>
                </div>
                <div class="t16-left-white" style="gap:10px">
                  <span class="eyebrow" style="color:#6C7A89">Lampiran A · Batasan Dokumen</span>
                  <ul class="clean-list dark" style="gap:9px">
                    <li style="font-size:18px">Nama proyek &amp; desain merupakan konsep usulan awal.</li>
                    <li style="font-size:18px"><b>Rp200 triliun</b> adalah simulasi investasi, bukan alokasi resmi.</li>
                    <li style="font-size:18px">Timeline <b>2027–2036</b> merupakan roadmap ilustratif.</li>
                    <li style="font-size:18px">Rute, simpul, &amp; target headway adalah kandidat/usulan untuk diuji.</li>
                    <li style="font-size:18px">Manfaat emisi, waktu, &amp; ekonomi belum dihitung kuantitatif.</li>
                    <li style="font-size:18px">Seluruh peraturan perlu diverifikasi ulang pada JDIH resmi.</li>
                  </ul>
                </div>
              </div>

              <div style="background:var(--bg-0);padding:92px 84px 64px 54px;display:flex;flex-direction:column;justify-content:center;gap:12px">
                <span class="eyebrow">Lampiran C · Glosarium Teknis</span>
                ${GLOS.map(
                  ([k, v]) => `
                  <div style="display:grid;grid-template-columns:180px 1fr;gap:12px;padding:9px 0;border-bottom:1px solid var(--edge);font-size:18.5px">
                    <b class="oswald" style="color:var(--sky);font-size:20px;letter-spacing:0.04em">${k}</b>
                    <span style="color:var(--dim)">${v}</span>
                  </div>`
                ).join('')}
              </div>
            </div>`;
        } else {
          container.innerHTML = `
            ${plateHtml({
              tag: '05 · Lampiran D',
              title: 'Referensi & Sumber Verifikasi',
              sub: 'Titik awal verifikasi resmi untuk penyusunan dokumen final',
              beats: 2,
              beat: 1,
              num: '21'
            })}
            <div class="stage-body" style="justify-content:space-between">
              <div class="ref-cols rise">
                ${REFS.map(
                  ([tag, src]) => `
                  <article class="ref-row">
                    <span class="eyebrow slate" style="font-size:14.5px">${tag}</span>
                    <h3>${src}</h3>
                  </article>`
                ).join('')}
              </div>
              <div class="note-bar warn rise">
                <b>Dokumen Kerja:</b> Angka dan desain bersifat indikatif; penyusunan dokumen final wajib menggunakan sumber primer, survei lapangan, DED, serta versi regulasi terbaru.
              </div>
            </div>`;
        }
      };

      renderBeat(0);
      ctx.registerHooks({ setBeat: renderBeat });
    }
  };

  window.MBGDeck.slides.push(
    kpiSlide,
    timelineSlide,
    risikoSlide,
    legalTataKelolaSlide,
    rekomendasiPenutupSlide,
    lampiranReferensiSlide
  );

  /* ---------- Naskah Narasi Presenter (Tombol T) ---------- */
  const NASKAH = {
    cover: [
      'Selamat pagi/siang Bapak/Ibu dosen dan teman-teman. Kami mempresentasikan proposal konsep Smart City dan transformasi transportasi publik: SURABAYA SOLAR BRT — Smart, Integrated & Sustainable Urban Mobility. Dokumen ini merupakan konsep kerja dan pra-kelayakan tahun 2026.'
    ],
    overview: [
      'Gagasan utama Surabaya Solar BRT bukan sekadar mengganti bus konvensional menjadi bus listrik, melainkan memperbaiki seluruh perjalanan penumpang dari rumah ke halte feeder, berpindah ke koridor BRT berjalur khusus, hingga berjalan kaki aman ke tujuan akhir. Perlu ditegaskan bahwa angka Rp200 triliun adalah simulasi jangka panjang metropolitan/Surabaya Raya, bukan pagu resmi.'
    ],
    konteks: [
      'Surabaya tidak memulai dari nol karena sudah memiliki Suroboyo Bus, Wira-Wiri, Trans Semanggi, aplikasi Gobis, dan SITS, yang status dan jumlah armadanya perlu diverifikasi kembali bersama Dishub. Selain itu, iklim panas Surabaya menuntut desain halte dan trotoar yang teduh serta perhatian terhadap pendinginan dan pemeliharaan panel surya.'
    ],
    masalah: [
      'Ada tujuh permasalahan utama saat ini—mulai dari ketergantungan kendaraan pribadi, bus yang terjebak lalu lintas, trotoar first/last mile yang terputus, konektivitas antarmoda, emisi armada, hingga ketidakpastian informasi dan aksesibilitas.',
      'Dari kondisi tersebut kami merumuskan lima pertanyaan kunci: bagaimana membuat bus lebih cepat dan terprediksi, menghubungkan permukiman, memanfaatkan surya secara realistis, menghadirkan halte nyaman di iklim panas, dan mengintegrasikan sistem lintas operator.'
    ],
    'visi-sasaran': [
      'Visi proyek ini adalah mewujudkan Surabaya dengan mobilitas publik yang terintegrasi, inklusif, rendah emisi, dan berorientasi manusia. Enam sasaran utama diukur dari sisi aksesibilitas, keandalan, penggunaan, energi, lingkungan, dan inklusivitas—dengan prinsip bahwa target awal wajib diberi label target usulan.'
    ],
    'konsep-solusi': [
      'Secara konseptual, Surabaya Solar BRT memadukan lima sub-sistem berbasis armada bus listrik dan infrastruktur pendukungnya: Electric BRT berjalur khusus, jaringan feeder listrik, Solar Mobility Hub dengan panel surya dan BESS, jaringan pedestrian Walkable Surabaya, serta Smart Mobility Platform.',
      'Seluruh rancangan tersebut dipandu enam prinsip desain: transit-first, universal design, climate-responsive, interoperable, phased investment, dan maintainable.'
    ],
    'koridor-simpul': [
      'Pemilihan koridor didasarkan pada permintaan perjalanan yang tinggi dan konsisten serta kecukupan ruang jalan. Sebagai kandidat kajian integrasi—bukan penetapan final—simpul seperti Terminal Purabaya, Joyoboyo, kawasan Stasiun Gubeng, dan Pasar Turi dapat dikaji untuk menghubungkan koridor Utara–Selatan dan Timur–Barat dengan jalur pedestrian yang menerus dan teduh.'
    ],
    benchmark: [
      'Konsep ini mengadaptasi praktik terbaik dari empat kota: jalur khusus BRT seperti Jakarta, solar depot dan BESS seperti Sydney, integrasi antarmoda dan pedestrian seperti Singapura, serta perencanaan ekosistem bus listrik seperti Shenzhen—dengan catatan seluruh angka kapasitas tidak disalin mentah melainkan disesuaikan dengan kondisi Surabaya.'
    ],
    'pilar-smartcity': [
      'Surabaya Solar BRT memetakan kontribusinya pada keenam pilar Smart City lengkap dengan penerapannya: Smart Governance lewat dashboard dan dispatch adaptif, Smart Branding mobilitas bersih, Smart Economy pelatihan teknisi EV dan UMKM hub, Smart Living halte teduh dan akses universal, Smart Society survei kelompok rentan dan kanal non-aplikasi, serta Smart Environment lewat elektrifikasi bertahap dan energi surya.'
    ],
    'alur-penumpang': [
      'Alur perjalanan penumpang dirancang sebagai satu rangkaian utuh enam langkah pada peta perjalanan: dari rumah, berjalan kaki di trotoar teduh, naik electric feeder, berpindah mulus di transit hub, melaju di koridor Electric BRT jalur khusus, hingga berjalan kaki aman menuju tujuan akhir.',
      'Pada tingkat operasional, jika kepadatan koridor meningkat pada jam sibuk, sistem menampilkan pola kepadatan dan merekomendasikan penambahan armada atau perubahan interval kepada dispatcher.'
    ],
    'arsitektur-energi': [
      'Pada arsitektur energi Solar Mobility Hub, panel surya di atap depo dan terminal menghasilkan listrik yang dikelola inverter dan sistem manajemen energi, disimpan di BESS, lalu disalurkan ke charger armada bus listrik. Jaringan PLN tetap menjadi backup agar pengisian armada selalu andal.'
    ],
    'teknologi-data': [
      'Platform digital dibangun dalam tujuh lapisan teknologi—mulai dari GPS/AVL, passenger counting, informasi penumpang, tiket terintegrasi, analitik AI sebagai decision support, manajemen energi, hingga keamanan siber—dengan tata kelola data ketat dan standar terbuka agar bebas vendor lock-in.',
      'Di layar kanan terlihat simulasi Smart Mobility Platform yang menghubungkan informasi penumpang di halte, kendali dispatcher untuk mengatasi kepadatan headway, serta pemantauan produksi PV dan cadangan BESS di Solar Hub.'
    ],
    investasi: [
      'Dalam simulasi indikatif jangka panjang Surabaya Raya senilai Rp200 triliun, alokasi terbesar diarahkan ke jalur khusus BRT sebesar Rp48 triliun atau 24 persen dan bus listrik utama sebesar Rp42 triliun atau 21 persen. Hal ini karena keunggulan BRT sangat bergantung pada jalur prioritas dan armada yang andal.'
    ],
    pendanaan: [
      'Selain investasi awal, enam pos biaya harus dihitung terpisah seperti biaya operasi tahunan, pemeliharaan, penggantian baterai, dan subsidi tarif. Pembiayaannya dapat memadukan tujuh sumber mulai dari APBN, APBD, skema KPBU, pinjaman pembangunan, green finance, investasi swasta, hingga pendapatan non-tiket.'
    ],
    kelayakan: [
      'Kelayakan proyek dinilai dari empat perspektif: finansial, ekonomi-sosial, lingkungan siklus hidup, dan distribusi manfaat bagi kelompok rentan menggunakan evaluasi NPV, BCR, dan IRR.',
      'Untuk menghindari klaim prematur, dokumen ini mencantumkan tujuh kelompok data lapangan yang wajib dikumpulkan sebelum proyek dinyatakan layak secara finansial atau memiliki BCR positif.'
    ],
    kpi: [
      'Kinerja layanan dipantau melalui sepuluh KPI—dengan target awal usulan ketepatan waktu minimal 90 persen, kepuasan pengguna minimal 85 persen, dan aspirasi headway 5–10 menit di koridor prioritas—yang dievaluasi dalam siklus harian, bulanan, kuartalan, hingga tahunan.'
    ],
    timeline: [
      'Timeline ilustratif 2027 hingga 2036 disusun dalam lima fase: persiapan studi pada 2027, pilot koridor dan depo pada 2028–2029, ekspansi pada 2030–2032, integrasi Surabaya Raya pada 2033–2034, dan optimalisasi pada 2035–2036. Perpindahan antar fase wajib melewati gerbang keputusan yang objektif.'
    ],
    risiko: [
      'Delapan risiko utama diantisipasi sejak dini, mulai dari rendahnya ridership, pembengkakan konstruksi, kegagalan pemisahan jalur khusus, kecukupan daya PLN, degradasi baterai di iklim panas, gangguan siber, dampak konstruksi, hingga kecukupan subsidi operasi.',
      'Jika ada satu komponen yang kinerjanya di bawah target, prinsip manajemen kegagalannya adalah melakukan koreksi terarah pada komponen tersebut tanpa menghentikan keseluruhan program secara tergesa-gesa.'
    ],
    'legal-tata-kelola': [
      'Kerangka regulasi awal mencakup sepuluh peraturan nasional mulai dari UU LLAJ, PP Angkutan Jalan, UU Disabilitas, Perpres kendaraan listrik dan energi terbarukan, UU Lingkungan Hidup, UU PDP, hingga Perpres KPBU, yang perlu ditelaah bersama lima dokumen daerah Surabaya dan diverifikasi kembali di JDIH resmi.',
      'Dari sisi kelembagaan, tujuh pihak berbagi peran secara jelas dari Pemkot dan Dishub, Pemprov Jatim, Kemenhub, PLN, operator bus, penyedia energi dan teknologi, hingga masyarakat.'
    ],
    'rekomendasi-penutup': [
      'Sebagai rekomendasi tahap pertama: mulai dari studi asal-tujuan, audit Suroboyo Bus dan layanan eksisting, pilih koridor pilot paling layak, kaji kelistrikan bersama PLN, rancang pedestrian sebagai bagian inti koridor, tetapkan skema operasi dan KPI, lalu uji coba bertahap. Surabaya Solar BRT: satu kota, satu jaringan transportasi, dan masa depan yang lebih berkelanjutan. Terima kasih.'
    ],
    'lampiran-referensi': [
      'Sebagai penutup akademis, Lampiran A merangkum asumsi dan batasan dokumen kerja ini disertai glosarium istilah teknis pada Lampiran C.',
      'Daftar sumber verifikasi resmi pada Lampiran D—mulai dari JDIH BPK, Kemenhub, ESDM, Pemkot Surabaya, Dishub, PT PLN, hingga ADB, Sydney, dan Singapura—menjadi acuan utama saat penyusunan studi kelayakan final.'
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
