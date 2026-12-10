/**
 * Cover, Bab 1, & Bab 2 — Slide 01–08 (Gaya persis AUTOMOBILE - Dark.pptx, tema BUS / Surabaya Solar BRT)
 */

(function () {
  const { CH, plateHtml, updatePlate } = window.MBGDeck;

  /* ---------- Slide 01: Cover (Template Slide 1 — 2x2 Asymmetric Split) ---------- */
  const coverSlide = {
    id: 'cover',
    chapter: CH.cover,
    title: 'Surabaya Solar BRT',
    notes: `
      <p><b>Pembukaan singkat.</b> Perkenalkan proposal konsep Smart City dan transformasi transportasi publik: <b>SURABAYA SOLAR BRT — Smart, Integrated &amp; Sustainable Urban Mobility</b>.</p>
      <p>Tekankan bahwa dokumen ini adalah konsep kerja &amp; pra-kelayakan (2026) yang seluruh angka, rute, dan desainnya perlu divalidasi melalui studi kelayakan dan DED.</p>`,
    mount(container) {
      container.innerHTML = `
        <div class="t1-cover rise">
          <div class="t1-photo">
            <img src="./assets/bus/bus-station.jpg" alt="Halte BRT teduh dengan jalur pejalan kaki dan bus listrik" />
          </div>
          <div class="t1-photo">
            <img src="./assets/bus/bus-hero.jpg" alt="Armada bus listrik BRT Surabaya di jalur khusus koridor kota" />
          </div>
          <div class="t1-white-panel">
            <div>
              <span class="eyebrow" style="color:#6C7A89;margin-bottom:10px">Proposal Konsep Smart City &amp; Transportasi Publik</span>
              <h1 class="t1-title">SURABAYA<br><span>SOLAR</span> BRT</h1>
              <p class="t1-desc">Smart, Integrated &amp; Sustainable Urban Mobility — mengintegrasikan Electric BRT jalur khusus, feeder listrik, solar hub, dan pedestrian teduh.</p>
            </div>
            <div class="t1-meta">
              <span>Electric BRT</span>
              <span>·</span>
              <span>Feeder</span>
              <span>·</span>
              <span>Solar Hub</span>
              <span>·</span>
              <span>Walkable</span>
            </div>
          </div>
          <div class="t1-photo">
            <img src="./assets/bus/bus-solar-depot.jpg" alt="Depo bus listrik beratap panel surya dan unit pengisian daya" />
            <div class="t1-bottom-tag">SURABAYA · 2026</div>
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 02: Ringkasan Eksekutif (Template Slide 2 — Full-Bleed Bus Hero) ---------- */
  const overviewSlide = {
    id: 'overview',
    chapter: CH.konteks,
    title: 'Ringkasan Eksekutif',
    notes: `
      <p><b>Gagasan Utama:</b> Bukan sekadar mengganti bus konvensional menjadi bus listrik, melainkan memperbaiki seluruh perjalanan penumpang dari rumah ke halte feeder, ke koridor BRT, hingga berjalan kaki aman ke tujuan.</p>
      <p><b>Status Angka:</b> Anggaran Rp200 triliun adalah skenario indikatif program jangka panjang berskala metropolitan/Surabaya Raya, bukan pagu resmi atau hasil DED.</p>`,
    mount(container) {
      const INTI = [
        'Jaringan BRT pada koridor permintaan tinggi dengan prioritas/jalur khusus.',
        'Feeder listrik untuk memperluas jangkauan dari permukiman ke koridor utama.',
        'Solar Mobility Hub (depo/terminal dengan PV, BESS, & charging armada).',
        'Walkable Surabaya: trotoar teduh, penyeberangan aman, akses universal.',
        'Smart Mobility Platform untuk GPS, ETA, pembayaran, & manajemen energi.'
      ];
      container.innerHTML = `
        <div class="t2-hero">
          <div class="t2-bg" aria-hidden="true">
            <img src="./assets/bus/bus-hero.jpg" alt="" />
          </div>
          <div class="t2-content rise">
            <div>
              <span class="eyebrow">01 · Ringkasan Eksekutif</span>
              <div class="t2-stack">
                SMART<br>INTEGRATED<br><b>SOLAR BRT</b>MOBILITY
              </div>
              <p style="font-size:21px;font-weight:300;line-height:1.5;color:#e2e8f0;margin:0 0 24px">
                Memperbaiki seluruh rangkaian perjalanan penumpang dari rumah menuju halte feeder, berpindah ke koridor BRT, lalu berjalan kaki aman ke tujuan akhir.
              </p>
              <div class="t2-para-pill"><span>Praktis · Terprediksi · Rendah Emisi</span></div>
            </div>

            <div style="display:flex;flex-direction:column;gap:24px;border-left:2px solid rgba(255,255,255,0.22);padding-left:48px">
              <div>
                <span class="eyebrow">5 Komponen Inti Proposal</span>
                <ul class="clean-list" style="margin-top:12px;gap:12px">
                  ${INTI.map((x) => `<li style="color:#ffffff;font-size:21px">${x}</li>`).join('')}
                </ul>
              </div>
              <div style="padding-top:20px;border-top:1px solid rgba(255,255,255,0.22);display:flex;align-items:baseline;gap:22px">
                <div class="stat-num" style="font-size:66px;color:#ffffff;white-space:nowrap;flex:none">Rp200&nbsp;<span style="color:var(--sky);font-size:inherit;font-weight:700">T</span></div>
                <p style="margin:0;font-size:18px;font-weight:300;color:var(--dim);line-height:1.4">
                  <b style="color:#ffffff">Status Angka:</b> Skenario indikatif jangka panjang metropolitan/Surabaya Raya (bukan pagu resmi/tender/DED).
                </p>
              </div>
            </div>
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 03: Latar Belakang & Konteks (Template Slide 11 — White Left + Top Floating Card) ---------- */
  const konteksSlide = {
    id: 'konteks',
    chapter: CH.konteks,
    title: 'Latar Belakang & Konteks Kota',
    notes: `
      <p>Tekankan bahwa Surabaya <b>tidak membangun dari nol</b> karena sudah memiliki Suroboyo Bus, Wira-Wiri, Trans Semanggi, aplikasi Gobis, dan SITS. Proyek ini memosisikan diri sebagai penguatan dan integrasi.</p>
      <p>Soroti pula tantangan iklim panas Surabaya bagi desain naungan halte/pedestrian dan efisiensi panel surya.</p>`,
    mount(container) {
      container.innerHTML = `
        <div class="t16-split rise">
          <div class="t16-left">
            <div class="t16-left-top">
              <span class="auto-kicker">01 · Latar Belakang &amp; Konteks</span>
              <h1 class="auto-title" style="font-size:48px">Konteks Kota Surabaya</h1>
            </div>
            <div class="t16-left-white">
              <div>
                <span class="eyebrow" style="color:#6C7A89">1.1 Urgensi Transportasi Publik</span>
                <p style="margin:6px 0 0;font-size:20px;font-weight:300;line-height:1.46;color:#1e293b">Pertumbuhan kota meningkatkan perjalanan harian. Transportasi publik memberi kapasitas angkut besar per ruang jalan serta memperluas akses tanpa bergantung kendaraan pribadi.</p>
              </div>
              <div style="border-top:1px solid #cbd5e1;padding-top:16px">
                <span class="eyebrow" style="color:#6C7A89">1.3 Tantangan Iklim Panas &amp; Ruang Kota</span>
                <p style="margin:6px 0 0;font-size:20px;font-weight:300;line-height:1.46;color:#1e293b">Iklim tropis panas menuntut halte &amp; trotoar dengan kanopi, pohon peneduh, ventilasi, serta desain pendinginan &amp; pemeliharaan panel surya agar efisiensinya tetap optimal.</p>
              </div>
              <div style="font-family:var(--font-display);font-size:18px;color:#6C7A89;letter-spacing:0.08em">© SURABAYA 2026</div>
            </div>
          </div>

          <div class="t16-right-photo">
            <img src="./assets/bus/bus-station.jpg" alt="Halte bus modern teduh dan jalur pedestrian Surabaya" />
            <div style="position:absolute;top:118px;left:44px;right:56px;background:#ffffff;color:#000000;padding:28px 34px;box-shadow:0 20px 50px rgba(0,0,0,0.45)">
              <span class="eyebrow" style="color:#2563eb">1.2 Fondasi Eksisting Surabaya</span>
              <h3 class="oswald" style="margin:6px 0 8px;font-size:32px;color:#000000">Penguatan Sistem yang Sudah Berjalan</h3>
              <p style="margin:0;font-size:19.5px;font-weight:300;line-height:1.45;color:#334155">Surabaya sudah mengoperasikan <b>Suroboyo Bus</b>, <b>Wira-Wiri</b>, <b>Trans Semanggi</b>, sistem informasi <b>Gobis</b>, dan <b>SITS</b>. Status jumlah armada, rute, &amp; pengembangan BRT Surabaya Raya wajib diverifikasi ulang ke Dishub.</p>
            </div>
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 04: Permasalahan & Rumusan Masalah (2 Beats — Tabel PNG + Template Slide 16) ---------- */
  const masalahSlide = {
    id: 'masalah',
    chapter: CH.konteks,
    title: 'Permasalahan & Rumusan Masalah',
    beats: 2,
    notes: `
      <p>Beat 1 menyajikan matriks 7 permasalahan utama beserta dampaknya terhadap keandalan transportasi publik di Surabaya.</p>
      <p>Beat 2 menampilkan layout split gelap-putih khas template (Slide 16) untuk 5 Rumusan Masalah Proyek.</p>`,
    mount(container, ctx) {
      const RUMUSAN = [
        ['01', 'Bagaimana membuat bus lebih cepat dan dapat diprediksi dibanding kendaraan pribadi pada koridor prioritas?'],
        ['02', 'Bagaimana menghubungkan kawasan permukiman dengan koridor utama tanpa perjalanan awal/akhir yang sulit?'],
        ['03', 'Bagaimana mengurangi emisi lokal armada dan memanfaatkan energi surya secara realistis?'],
        ['04', 'Bagaimana membuat halte, terminal, dan jalur pedestrian nyaman dalam iklim panas?'],
        ['05', 'Bagaimana mengintegrasikan data, pembayaran, dan pengelolaan layanan lintas operator?']
      ];

      const renderBeat = (beat) => {
        if (beat === 0) {
          container.innerHTML = `
            ${plateHtml({
              tag: '01 · Permasalahan & Kebutuhan',
              title: '7 Permasalahan Transportasi Publik',
              sub: 'Hambatan layanan yang mendorong ketergantungan kendaraan pribadi',
              beats: 2,
              beat: 0,
              num: '04'
            })}
            <div class="stage-body" style="justify-content:center">
              <img class="table-fig rise" src="./assets/tables/tabel-permasalahan.png" alt="Tabel tujuh permasalahan utama transportasi publik dan dampaknya" />
            </div>`;
        } else {
          container.innerHTML = `
            <div class="auto-corner-num" aria-hidden="true">04</div>
            <div class="t16-split rise">
              <div class="t16-left">
                <div class="t16-left-top">
                  <span class="auto-kicker">01 · Permasalahan &amp; Kebutuhan</span>
                  <h1 class="auto-title" style="font-size:46px">5 Rumusan Masalah</h1>
                  <div class="plate-beats"><b class="on"></b><b class="now"></b></div>
                </div>
                <div class="t16-left-white" style="gap:14px">
                  ${RUMUSAN.map(
                    ([no, q]) => `
                    <div style="display:grid;grid-template-columns:44px 1fr;gap:12px;align-items:start;padding-bottom:10px;border-bottom:1px solid #cbd5e1">
                      <span class="oswald" style="font-size:26px;font-weight:700;color:#2563eb;line-height:1.1">${no}</span>
                      <p style="margin:0;font-size:19px;font-weight:400;line-height:1.38;color:#181A2A">${q}</p>
                    </div>`
                  ).join('')}
                </div>
              </div>
              <div class="t16-right-photo">
                <img src="./assets/bus/bus-corridor.jpg" alt="Koridor BRT terpisah dengan bus listrik" />
              </div>
            </div>`;
        }
      };

      renderBeat(0);
      ctx.registerHooks({ setBeat: renderBeat });
    }
  };

  /* ---------- Slide 05: Visi, Tujuan & Sasaran (Template Slide 5 — Black Left Panel + Table PNG) ---------- */
  const visiSasaranSlide = {
    id: 'visi-sasaran',
    chapter: CH.operasional,
    title: 'Visi, Tujuan & Sasaran Program',
    notes: `
      <p>Tekankan <b>Prinsip Target</b>: angka target kuantitatif baru ditetapkan setelah survei baseline dan model permintaan; target awal dalam pitch deck wajib diberi label <i>'target usulan'</i>.</p>`,
    mount(container) {
      const TUJUAN = [
        'Meningkatkan daya saing transportasi publik lewat BRT berprioritas/jalur khusus.',
        'Memperluas jangkauan melalui feeder yang terhubung dengan koridor utama.',
        'Mengurangi emisi gas buang langsung dari armada listrik.',
        'Menggunakan energi surya untuk depo, terminal, dan pengisian daya.',
        'Meningkatkan keselamatan, kenyamanan, dan aksesibilitas pejalan kaki.',
        'Menggunakan data untuk ketepatan waktu, efisiensi armada, & mutu layanan.'
      ];
      container.innerHTML = `
        <div class="t5-split rise">
          <div class="t5-left-black">
            <div>
              <span class="eyebrow">02 · Visi &amp; Tujuan</span>
              <h1 class="auto-title" style="font-size:50px;margin-top:8px">SURABAYA<br>URBAN MOBILITY</h1>
              <p style="margin:14px 0 22px;font-size:20px;font-weight:400;line-height:1.45;color:#ffffff;border-left:4px solid var(--sky);padding-left:16px">
                Mewujudkan Surabaya sebagai kota dengan mobilitas publik yang terintegrasi, inklusif, rendah emisi, dan berorientasi pada manusia.
              </p>
              <span class="eyebrow slate" style="margin-bottom:10px">3.2 Enam Tujuan</span>
              <ul class="clean-list" style="gap:9px">
                ${TUJUAN.map((t) => `<li style="font-size:18px;line-height:1.36">${t}</li>`).join('')}
              </ul>
            </div>
            <div class="t5-copy-badge" style="width:150px;height:96px;padding:16px 20px;font-size:20px">© 2026</div>
          </div>

          <div class="t5-right">
            <span class="eyebrow">3.3 Enam Dimensi Sasaran Program</span>
            <img class="table-fig" src="./assets/tables/tabel-sasaran.png" alt="Tabel enam sasaran program Surabaya Solar BRT" />
            <div class="note-bar warn" style="font-size:19px">
              <b>Prinsip Target:</b> Target kuantitatif ditetapkan setelah survei baseline; target awal dalam pitch deck wajib dilabeli <b>'target usulan'</b>, bukan komitmen resmi.
            </div>
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 06: Konsep Solusi (Beat 1: Template Slide 3 Catalog — Bus Type 01..05) ---------- */
  const konsepSolusiSlide = {
    id: 'konsep-solusi',
    chapter: CH.operasional,
    title: 'Konsep Solusi: 5 Sub-Sistem',
    beats: 2,
    notes: `
      <p>Beat 1 memakai persis tata letak katalog Slide 3 template (foto hero + 5 baris sub-sistem dengan thumbnail foto bus nyata).</p>
      <p>Beat 2 memaparkan <b>6 Prinsip Desain</b> dalam tata letak kisi 6 blok.</p>`,
    mount(container, ctx) {
      const SUBS = [
        ['01 · ELECTRIC BRT', './assets/bus/bus-hero.jpg', 'Bus kapasitas menengah/besar berjalur khusus/prioritas sinyal, halte terstandar, & off-board payment.'],
        ['02 · INTEGRATED FEEDER', './assets/bus/bus-feeder.jpg', 'Mikrobus listrik pengumpan hubungkan permukiman, kampus, pasar, & RS ke stasiun BRT.'],
        ['03 · SOLAR MOBILITY HUB', './assets/bus/bus-solar-depot.jpg', 'Depo/terminal dengan panel surya, inverter, BESS, charger armada, & PLN sebagai backup andal.'],
        ['04 · WALKABLE SURABAYA', './assets/bus/bus-station.jpg', 'Jalur pedestrian menerus teduh, penyeberangan aman, ramp kursi roda, & guiding block.'],
        ['05 · SMART PLATFORM', './assets/bus/bus-interior.jpg', 'GPS armada, ETA real-time, perencana perjalanan, pembayaran terintegrasi, & manajemen energi.']
      ];
      const PRINSIP = [
        ['01', 'Transit-First', 'Bus dan penumpang mendapat prioritas pada koridor yang memenuhi syarat.'],
        ['02', 'Universal Design', 'Fasilitas dirancang aman dan mudah digunakan beragam kelompok masyarakat.'],
        ['03', 'Climate-Responsive', 'Naungan, ventilasi, pohon peneduh, dan material yang sesuai iklim tropis panas.'],
        ['04', 'Interoperable', 'Data, sistem pembayaran, dan informasi lintas operator dapat saling terhubung.'],
        ['05', 'Phased Investment', 'Pembangunan bertahap sesuai pertumbuhan permintaan dan kemampuan pendanaan.'],
        ['06', 'Maintainable', 'Teknologi dipilih dengan mempertimbangkan suku cadang, SDM, dan biaya perawatan.']
      ];

      const renderBeat = (beat) => {
        if (beat === 0) {
          container.innerHTML = `
            <div class="auto-corner-num" aria-hidden="true">06</div>
            <div class="t3-grid rise">
              <div class="t3-hero-box">
                <img src="./assets/bus/bus-corridor.jpg" alt="Koridor Bus Rapid Transit Surabaya" />
                <div class="t3-year-tag">SOLAR BRT · 2026</div>
                <div class="t3-caption-card">
                  <span class="eyebrow" style="font-size:15px">Penampang Konseptual Koridor</span>
                  <h2 class="oswald" style="margin:4px 0 6px;font-size:32px;color:#ffffff">5 SUB-SISTEM TERINTEGRASI</h2>
                  <p style="margin:0;font-size:17.5px;font-weight:300;color:var(--dim);line-height:1.4">Jalur bus diprioritaskan, pedestrian terlindungi naungan, dan ruang jalan dirancang untuk keselamatan.</p>
                </div>
              </div>

              <div class="t3-list">
                ${SUBS.map(
                  ([title, img, desc]) => `
                  <div class="t3-row">
                    <div class="t3-thumb"><img src="${img}" alt="${title}" /></div>
                    <div>
                      <h3>${title}</h3>
                      <p>${desc}</p>
                    </div>
                  </div>`
                ).join('')}
              </div>
            </div>`;
        } else {
          container.innerHTML = `
            ${plateHtml({
              tag: '02 · Konsep Solusi',
              title: '4.6 Enam Prinsip Desain',
              sub: 'Prinsip dasar yang menjaga keandalan, inklusivitas, dan keberlanjutan sistem',
              beats: 2,
              beat: 1,
              num: '06'
            })}
            <div class="stage-body" style="justify-content:center">
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:24px" class="rise">
                ${PRINSIP.map(
                  ([no, name, desc]) => `
                  <div style="padding:26px;background:var(--bg-1);border-top:5px solid var(--slate);border:1px solid var(--edge-strong)">
                    <span class="eyebrow">Prinsip ${no}</span>
                    <h3 class="oswald" style="margin:6px 0 10px;font-size:32px;color:#ffffff">${name}</h3>
                    <p style="margin:0;font-size:20px;font-weight:300;line-height:1.45;color:var(--dim)">${desc}</p>
                  </div>`
                ).join('')}
              </div>
            </div>`;
        }
      };

      renderBeat(0);
      ctx.registerHooks({ setBeat: renderBeat });
    }
  };

  /* ---------- Slide 07: Koridor, Simpul & Pedestrian (Template Slide 7 — Three Image Cards) ---------- */
  const koridorSimpulSlide = {
    id: 'koridor-simpul',
    chapter: CH.operasional,
    title: 'Koridor, Simpul & Pedestrian',
    notes: `
      <p><b>Catatan Penting:</b> Penyebutan Terminal Purabaya, Joyoboyo, kawasan Stasiun Gubeng, dan kawasan Stasiun Pasar Turi merupakan <b>kandidat kajian integrasi</b>, bukan penetapan final.</p>`,
    mount(container) {
      container.innerHTML = `
        ${plateHtml({
          tag: '02 · Koridor, Hub & Ruang Jalan',
          title: 'Koridor, Kandidat Simpul & Pedestrian',
          sub: 'Struktur jaringan konseptual (kandidat kajian, bukan rute final)',
          num: '07'
        })}
        <div class="stage-body" style="justify-content:space-between">
          <div class="t7-cards rise">
            <div class="t7-card">
              <div class="t7-img-wrap">
                <img src="./assets/bus/bus-corridor.jpg" alt="Koridor BRT terpisah" />
                <div class="t7-tab">8.1 Koridor Prioritas</div>
              </div>
              <ul class="clean-list" style="gap:8px">
                <li style="font-size:18.5px">Permintaan perjalanan tinggi &amp; konsisten.</li>
                <li style="font-size:18.5px">Hubungkan permukiman ke pusat kerja &amp; kampus.</li>
                <li style="font-size:18.5px">Ruang jalan cukup &amp; lokasi depo layak teknis.</li>
              </ul>
            </div>

            <div class="t7-card">
              <div class="t7-img-wrap">
                <img src="./assets/bus/bus-feeder.jpg" alt="Integrasi simpul transit dan feeder" />
                <div class="t7-tab">8.2 Kandidat Simpul</div>
              </div>
              <ul class="clean-list" style="gap:8px">
                <li style="font-size:18.5px"><b>Terminal Purabaya</b> &amp; <b>Terminal Joyoboyo</b>.</li>
                <li style="font-size:18.5px"><b>Kawasan St. Gubeng</b> &amp; <b>St. Pasar Turi</b>.</li>
                <li style="font-size:18.5px">Skema Utara–Selatan, Timur–Barat, &amp; feeder.</li>
              </ul>
            </div>

            <div class="t7-card">
              <div class="t7-img-wrap">
                <img src="./assets/bus/bus-station.jpg" alt="Pedestrian teduh dan ramah disabilitas" />
                <div class="t7-tab">8.4 Prinsip Pedestrian</div>
              </div>
              <ul class="clean-list" style="gap:8px">
                <li style="font-size:18.5px">Jalur menerus, lebar efektif, bebas parkir liar.</li>
                <li style="font-size:18.5px">Naungan pohon/kanopi, lampu, &amp; tempat duduk.</li>
                <li style="font-size:18.5px">Ramp kursi roda, guiding block, &amp; zebra cross aman.</li>
              </ul>
            </div>
          </div>

          <div class="note-bar warn rise">
            <b>Batasan Kajian:</b> Kandidat simpul di atas bukan penetapan final—penentuan resmi memerlukan analisis asal-tujuan, kapasitas lahan, &amp; kewenangan pengelola.
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 08: Benchmark Internasional (Template Slide 6 Style + Table PNG) ---------- */
  const benchmarkSlide = {
    id: 'benchmark',
    chapter: CH.operasional,
    title: 'Benchmark Internasional',
    notes: `
      <p>Tekankan bahwa angka kapasitas panel, jumlah bus, atau kapasitas baterai dari Jakarta, Sydney, Singapura, dan Shenzhen <b>tidak boleh langsung disalin mentah</b>; wajib disesuaikan dengan kebutuhan dan grid listrik Surabaya.</p>`,
    mount(container) {
      container.innerHTML = `
        ${plateHtml({
          tag: '02 · Benchmark & Pembelajaran',
          title: 'Benchmark Internasional & Adaptasi',
          sub: 'Menyerap praktik terbaik dari Jakarta, Sydney, Singapura, dan Shenzhen',
          num: '08'
        })}
        <div class="stage-body" style="justify-content:space-between">
          <div class="rise">
            <img class="table-fig" src="./assets/tables/tabel-benchmark.png" alt="Tabel benchmark internasional Jakarta, Sydney, Singapura, Shenzhen" />
          </div>

          <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:18px;padding-top:16px;border-top:1px solid var(--edge)" class="rise">
            <div><span class="eyebrow" style="font-size:15px">01 · Grid &amp; Depo</span><p style="margin:4px 0 0;font-size:17.5px;color:var(--dim);font-weight:300">Rencanakan armada bersama kapasitas jaringan listrik &amp; lokasi charger.</p></div>
            <div class="col-divided" style="padding-left:16px"><span class="eyebrow" style="font-size:15px">02 · Jalur Khusus</span><p style="margin:4px 0 0;font-size:17.5px;color:var(--dim);font-weight:300">Prioritas bus adalah kunci keunggulan waktu tempuh BRT.</p></div>
            <div class="col-divided" style="padding-left:16px"><span class="eyebrow" style="font-size:15px">03 · First/Last Mile</span><p style="margin:4px 0 0;font-size:17.5px;color:var(--dim);font-weight:300">Pedestrian &amp; feeder sama pentingnya dengan kualitas armada bus.</p></div>
            <div class="col-divided" style="padding-left:16px"><span class="eyebrow" style="font-size:15px">04 · Bertahap</span><p style="margin:4px 0 0;font-size:17.5px;color:var(--dim);font-weight:300">Uji permintaan di koridor pilot sebelum ekspansi besar.</p></div>
            <div class="col-divided" style="padding-left:16px"><span class="eyebrow" style="font-size:15px">05 · Surya Realistis</span><p style="margin:4px 0 0;font-size:17.5px;color:var(--dim);font-weight:300">PV mendukung energi depo, tidak otomatis penuhi 100% konsumsi.</p></div>
          </div>
        </div>`;
    }
  };

  window.MBGDeck.slides.push(
    coverSlide,
    overviewSlide,
    konteksSlide,
    masalahSlide,
    visiSasaranSlide,
    konsepSolusiSlide,
    koridorSimpulSlide,
    benchmarkSlide
  );
})();
