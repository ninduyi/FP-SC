/**
 * Bab 3 & Bab 4 bagian 1 — Slide 09–15 (Gaya persis AUTOMOBILE - Dark.pptx, tema BUS / Surabaya Solar BRT)
 */

(function () {
  const { CH, plateHtml, updatePlate } = window.MBGDeck;

  /* ---------- Slide 09: Pemetaan 6 Pilar Smart City (2x3 Grid ala Template Slide 13 & PPT) ---------- */
  const pilarSmartCitySlide = {
    id: 'pilar-smartcity',
    chapter: CH.teknologi,
    title: '6 Pilar Smart City',
    notes: `
      <p>Jelaskan kontribusi Surabaya Solar BRT pada keenam pilar Smart City lengkap dengan contoh penerapannya di tiap pilar.</p>`,
    mount(container) {
      const PILARS = [
        [
          '1. SMART GOVERNANCE',
          'Data & Kendali Operasi',
          'Dashboard posisi bus, headway, aduan warga, kontrak berbasis KPI, & publikasi layanan. Contoh: dispatch tambah armada saat koridor padat.',
          '<svg viewBox="0 0 24 24"><path d="M3 21h18M4 10h16M6 10v8M10 10v8M14 10v8M18 10v8M12 3l9 5H3z"/></svg>',
          true
        ],
        [
          '2. SMART BRANDING',
          'Identitas Mobilitas Bersih',
          'Identitas visual bus/halte konsisten, kampanye naik angkutan umum, promosi wisata/pusat kegiatan kota, & pelaporan capaian terverifikasi.',
          '<svg viewBox="0 0 24 24"><path d="M12 2l3 7h7l-5.5 4.5 2 7L12 16l-6.5 4.5 2-7L2 9h7z"/></svg>',
          false
        ],
        [
          '3. SMART ECONOMY',
          'Ekosistem EV & UMKM Hub',
          'Pelatihan teknisi EV/baterai/charger, ruang UMKM tertib di terminal/hub, kemitraan industri perawatan, & pengembangan TOD terukur.',
          '<svg viewBox="0 0 24 24"><path d="M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
          false
        ],
        [
          '4. SMART LIVING',
          'Nyaman, Teduh & Terhubung',
          'Halte teduh bersih & terang, trotoar menerus dengan akses universal, menghubungkan RS, sekolah, kampus, kantor, & pusat belanja.',
          '<svg viewBox="0 0 24 24"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>',
          false
        ],
        [
          '5. SMART SOCIETY',
          'Inklusif & Partisipatif',
          'Survei kelompok rentan, kanal aduan bertindak lanjut, edukasi keselamatan & bayar digital, serta informasi di aplikasi & non-aplikasi.',
          '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="9" r="2.8"/><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6M15 14c3 0 6 1.8 6 5"/></svg>',
          false
        ],
        [
          '6. SMART ENVIRONMENT',
          'Elektrifikasi & Energi Surya',
          'Elektrifikasi armada bertahap, PV atap depo/terminal/kanopi, BESS pengelola beban, kelola baterai akhir masa pakai, & penghijauan koridor.',
          '<svg viewBox="0 0 24 24"><path d="M7 19H4.5A2.5 2.5 0 0 1 2 16.5c0-1.1.7-2 1.7-2.4L9 5l3 5 3-5 5.3 9.1c1 .4 1.7 1.3 1.7 2.4a2.5 2.5 0 0 1-2.5 2.5H17"/><path d="M9 19l3 3 3-3"/></svg>',
          true
        ]
      ];
      container.innerHTML = `
        ${plateHtml({
          tag: '03 · Kerangka Smart City',
          title: 'Pemetaan Enam Pilar Smart City',
          sub: 'Kontribusi Surabaya Solar BRT pada keenam pilar lengkap dengan contoh penerapannya',
          num: '09'
        })}
        <div class="stage-body">
          <div class="pilar-grid-ppt rise">
            ${PILARS.map(
              ([name, sub, desc, ico, isPrimary]) => `
              <article class="pilar-card ${isPrimary ? 'primary' : ''}">
                <div class="pilar-ico">${ico}</div>
                <div class="pilar-body">
                  <div class="pilar-head"><h3>${name}</h3></div>
                  <p>${desc}</p>
                  <div><span class="pilar-tags">${sub}</span></div>
                </div>
              </article>`
            ).join('')}
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 10: Alur Perjalanan Penumpang (Winding Roadmap 6 Langkah) ---------- */
  const alurPenumpangSlide = {
    id: 'alur-penumpang',
    chapter: CH.teknologi,
    title: 'Alur Perjalanan Penumpang',
    beats: 2,
    notes: `
      <p>Beat 1 memperagakan perjalanan penumpang sebagai satu rangkaian utuh dalam format roadmap berkelok 6 langkah.</p>
      <p>Beat 2 menyoroti contoh keputusan operasional berbasis data real-time dari bagian 7.4 dokumen.</p>`,
    mount(container, ctx) {
      const ROW1 = [
        ['01', 'Rumah / Permukiman', 'Penumpang memulai perjalanan dari kawasan permukiman.'],
        ['02', 'Jalan Kaki / Halte Feeder', 'Jalur pedestrian teduh & aman menuju halte pengumpan.'],
        ['03', 'Electric Feeder', 'Mikrobus pengumpan listrik mengantar ke simpul transit.']
      ];
      const ROW2 = [
        ['04', 'Transit Hub / BRT Station', 'Perpindahan mulus dengan informasi ETA & tiket terpadu.'],
        ['05', 'Electric BRT Jalur Khusus', 'Bus listrik melaju cepat & stabil di koridor berprioritas.'],
        ['06', 'Jalan Kaki / Tujuan Akhir', 'Trotoar menerus & akses universal mengantar aman ke tujuan.']
      ];

      container.innerHTML = `
        ${plateHtml({
          tag: '03 · Arsitektur Operasional',
          title: 'Alur Perjalanan Penumpang Terintegrasi',
          sub: 'Satu perjalanan dirancang sebagai satu rangkaian, bukan moda yang berdiri sendiri',
          beats: 2,
          beat: 0,
          num: '10'
        })}
        <div class="stage-body" style="justify-content:space-between">
          <div class="roadmap-snake rise">
            <div class="rm-snake-box">
              <svg class="rm-svg-track" viewBox="0 0 1716 404" preserveAspectRatio="none" aria-hidden="true">
                <path d="M 1244 38 L 1710 38 C 1748 38, 1748 202, 1710 202 L -14 202 C -46 202, -46 266, 0 266"
                      stroke="#38bdf8" stroke-width="3.5" stroke-dasharray="10 10" fill="none" opacity="0.82"/>
              </svg>

              <div class="rm-row">
                ${ROW1.map(
                  ([no, name, desc], idx) => `
                  <div class="rm-step">
                    <div class="rm-pin-row">
                      <div class="rm-pin">${no}</div>
                      ${idx < 2 ? '<div class="rm-line-seg"></div>' : '<div class="rm-line-seg" style="opacity:0"></div>'}
                    </div>
                    <h4>${name}</h4>
                    <p>${desc}</p>
                  </div>`
                ).join('')}
              </div>

              <div class="rm-row">
                ${ROW2.map(
                  ([no, name, desc], idx) => `
                  <div class="rm-step">
                    <div class="rm-pin-row">
                      <div class="rm-pin alt">${no}</div>
                      ${idx < 2 ? '<div class="rm-line-seg"></div>' : '<div class="rm-line-seg" style="opacity:0"></div>'}
                    </div>
                    <h4>${name}</h4>
                    <p>${desc}</p>
                  </div>`
                ).join('')}
              </div>
            </div>
          </div>

          <div id="ops-decision" class="note-bar" style="opacity:0.82;transition:opacity 280ms ease,border-color 280ms ease">
            <b>7.4 Contoh Keputusan Operasional:</b> Jika penumpang meningkat di koridor pada jam sibuk, sistem menampilkan pola kepadatan &amp; merekomendasikan penambahan armada atau ubah interval (keputusan akhir oleh dispatcher).
          </div>
        </div>`;

      const note = container.querySelector('#ops-decision');
      ctx.registerHooks({
        setBeat(beat) {
          updatePlate(container, {
            beats: 2,
            beat,
            sub:
              beat === 0
                ? 'Satu perjalanan dirancang sebagai satu rangkaian, bukan moda yang berdiri sendiri'
                : 'Integrasi informasi, pembayaran, dan dispatch real-time antarmoda'
          });
          note.style.opacity = '1';
          note.style.borderLeftWidth = beat === 1 ? '8px' : '5px';
        }
      });
    }
  };

  /* ---------- Slide 11: Arsitektur Energi Solar Hub (Template Slide 15 — Photo + Slanted Plinth) ---------- */
  const arsitekturEnergiSlide = {
    id: 'arsitektur-energi',
    chapter: CH.teknologi,
    title: 'Arsitektur Energi Solar Hub',
    notes: `
      <p>Surya menjadi pasokan pendukung yang mengurangi beban jaringan pada waktu puncak, sedangkan <b>jaringan PLN tetap menjadi backup</b> untuk menjaga keandalan pengisian armada listrik.</p>`,
    mount(container) {
      const STEPS = [
        'Panel surya atap depo menghasilkan listrik dari radiasi matahari.',
        'Inverter & sistem manajemen energi mengatur aliran listrik.',
        'Energi digunakan langsung atau disimpan pada baterai (BESS).',
        'PLN menyediakan pasokan pendukung untuk operasi yang andal.',
        'Charger mengisi armada bus listrik sesuai jadwal & batas daya.',
        'Perangkat lunak mengoptimalkan jadwal charging agar tidak membebani grid bersamaan.'
      ];
      container.innerHTML = `
        ${plateHtml({
          tag: '03 · Arsitektur Energi',
          title: 'Arsitektur Energi Solar Mobility Hub',
          sub: 'Surya menjadi pasokan pendukung; PLN menjaga keandalan saat produksi PV tidak cukup',
          num: '11'
        })}
        <div class="stage-body">
          <div style="display:grid;grid-template-columns:1.08fr 0.92fr;gap:48px;align-items:center;flex:1" class="rise">
            <div style="display:flex;flex-direction:column;gap:14px">
              <div class="t15-plinth-wrap" style="padding-bottom:10px">
                <img class="t15-plinth-img" src="./assets/bus/bus-solar-depot.jpg" alt="Depo bus listrik beratap panel surya dengan charger" style="height:310px" />
                <div class="t15-plinth-base"></div>
              </div>
              <svg viewBox="0 0 640 130" style="width:100%;height:auto;display:block" fill="none" aria-label="Alur PV ke BESS, PLN, dan Charger">
                <rect x="8" y="20" width="132" height="82" fill="#202338" stroke="#fbbf24" stroke-width="2"/>
                <text x="74" y="56" text-anchor="middle" fill="#ffffff" font-family="Oswald" font-size="16">PANEL SURYA</text>
                <text x="74" y="78" text-anchor="middle" fill="#cbd5e1" font-family="Poppins" font-size="11">Atap Depo / Hub</text>

                <rect x="174" y="20" width="134" height="82" fill="#202338" stroke="#38bdf8" stroke-width="2"/>
                <text x="241" y="56" text-anchor="middle" fill="#ffffff" font-family="Oswald" font-size="16">INVERTER &amp; EMS</text>
                <text x="241" y="78" text-anchor="middle" fill="#cbd5e1" font-family="Poppins" font-size="11">Manajemen Energi</text>

                <rect x="342" y="8" width="128" height="46" fill="#2563eb" stroke="#dbeafe" stroke-width="2"/>
                <text x="406" y="37" text-anchor="middle" fill="#ffffff" font-family="Oswald" font-size="15">BESS (BATERAI)</text>

                <rect x="342" y="68" width="128" height="46" fill="#000000" stroke="#6C7A89" stroke-width="2"/>
                <text x="406" y="97" text-anchor="middle" fill="#ffffff" font-family="Oswald" font-size="15">PLN (BACKUP)</text>

                <rect x="504" y="20" width="128" height="82" fill="#6C7A89" stroke="#ffffff" stroke-width="2"/>
                <text x="568" y="56" text-anchor="middle" fill="#ffffff" font-family="Oswald" font-size="16">EV CHARGER</text>
                <text x="568" y="78" text-anchor="middle" fill="#f8fafc" font-family="Poppins" font-size="11">Armada Bus Listrik</text>

                <path d="M140 61 H172 M308 46 L340 31 M308 76 L340 91 M470 31 L502 52 M470 91 L502 72" stroke="#38bdf8" stroke-width="2.5"/>
              </svg>
            </div>

            <div class="col-divided">
              <span class="eyebrow" style="margin-bottom:14px">6 Tahap Manajemen Energi</span>
              <ol style="margin:0;padding-left:24px;display:grid;gap:14px;font-size:20.5px;font-weight:300;line-height:1.4;color:var(--dim)">
                ${STEPS.map((s) => `<li>${s}</li>`).join('')}
              </ol>
            </div>
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 12: Teknologi, Alur Data & Simulasi Platform (2 Beats) ---------- */
  const teknologiDataSlide = {
    id: 'teknologi-data',
    chapter: CH.teknologi,
    title: 'Teknologi & Simulasi Platform',
    beats: 2,
    notes: `
      <p>Beat 1 memaparkan 7 lapisan teknologi dan 5 aturan tata kelola data &amp; privasi (termasuk mencegah vendor lock-in).</p>
      <p>Beat 2 menggabungkan tabel 6 sumber data pengendalian dengan <b>simulasi interaktif Smart Mobility Platform</b> (3 tab: Penumpang, Dispatcher, &amp; Solar Hub).</p>`,
    mount(container, ctx) {
      const PRIVACY = [
        'Kumpulkan data minimum yang dibutuhkan untuk operasi.',
        'Pisahkan identitas pribadi dari data operasional agregat.',
        'Kontrol akses berbasis peran (RBAC), enkripsi, audit, & retensi.',
        'Transparansi informasi pemrosesan data kepada pengguna.',
        'Bebas vendor lock-in dengan standar data terbuka.'
      ];

      const SCREENS = {
        penumpang: `
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span class="eyebrow">Info Penumpang · Halte Gubeng</span>
            <span class="badge-tag sky">Real-Time ETA</span>
          </div>
          <div class="oswald" style="font-size:26px;font-weight:600">Kedatangan Armada Berikutnya</div>
          <div style="display:grid;gap:10px">
            <div class="mock-row"><div><b>Koridor K1 · Electric BRT</b><div style="font-size:15.5px;color:var(--dim)">Purabaya ↔ Tanjung Perak · Okupansi 62%</div></div><span>3 MNT</span></div>
            <div class="mock-row"><div><b>Feeder F4 · Wira-Wiri Listrik</b><div style="font-size:15.5px;color:var(--dim)">Pemukiman Timur → Hub Gubeng</div></div><span>6 MNT</span></div>
            <div class="mock-row"><div><b>Akses Halte &amp; Ramah Kursi Roda</b><div style="font-size:15.5px;color:var(--dim)">Ramp aktif · Layar &amp; audio-visual normal</div></div><span style="color:#ffffff">AKSES OK</span></div>
          </div>`,
        dispatcher: `
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span class="eyebrow">Command Center · Dispatcher</span>
            <span class="badge-tag amber">Jam Sibuk</span>
          </div>
          <div class="oswald" style="font-size:26px;font-weight:600">Pantauan Koridor &amp; Headway</div>
          <div style="display:grid;gap:10px">
            <div class="mock-row"><div><b>Koridor Utara–Selatan</b><div style="font-size:15.5px;color:var(--dim)">Headway aktual 7,5 mnt · 18 armada aktif</div></div><button type="button" class="app-tab active mock-act">Tambah 1 Bus</button></div>
            <div class="mock-row"><div><b>Ketepatan Waktu (Simulasi)</b><div style="font-size:15.5px;color:var(--dim)">Target usulan ≥ 90% · Pengaduan terbuka: 2</div></div><span>92,4%</span></div>
          </div>
          <div id="plat-fb" style="font-size:16.5px;color:var(--sky);min-height:22px"></div>`,
        energi: `
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span class="eyebrow">Solar Hub Monitor · Depo Selatan</span>
            <span class="badge-tag sky">PV + BESS Aktif</span>
          </div>
          <div class="oswald" style="font-size:26px;font-weight:600">Manajemen Energi &amp; Charging</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
            <div style="padding:14px;background:var(--bg-0);border:1px solid var(--edge)"><span class="eyebrow" style="font-size:14px">Produksi PV Siang</span><div class="stat-num" style="font-size:40px">1.420 <em>kWh</em></div></div>
            <div style="padding:14px;background:var(--bg-0);border:1px solid var(--edge)"><span class="eyebrow" style="font-size:14px">Cadangan BESS</span><div class="stat-num" style="font-size:40px;color:#ffffff">78%</div></div>
            <div style="padding:14px;background:var(--bg-0);border:1px solid var(--edge)"><span class="eyebrow" style="font-size:14px">Charger Terjadwal</span><div class="stat-num" style="font-size:40px;color:var(--ice)">12 <em>unit</em></div></div>
            <div style="padding:14px;background:var(--bg-0);border:1px solid var(--edge)"><span class="eyebrow" style="font-size:14px">Backup PLN</span><div class="stat-num" style="font-size:40px;color:var(--sky)">SIAGA</div></div>
          </div>`
      };

      const renderBeat = (beat) => {
        const body = container.querySelector('#tech-body');
        if (beat === 0) {
          body.innerHTML = `
            <div class="rise">
              <img class="table-fig" src="./assets/tables/tabel-teknologi.png" alt="Tabel tujuh lapisan teknologi Smart Mobility Platform" style="max-height:400px" />
            </div>
            <div style="padding-top:16px;border-top:1px solid var(--edge)" class="rise">
              <span class="eyebrow" style="display:block;margin-bottom:8px">9.1 Tata Kelola Data &amp; Privasi (5 Prinsip)</span>
              <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:18px;font-size:17.5px;color:var(--dim);line-height:1.38">
                ${PRIVACY.map((p, i) => `<div class="${i > 0 ? 'col-divided' : ''}" style="${i > 0 ? 'padding-left:16px' : ''}"><b style="color:#ffffff">0${i + 1}.</b> ${p}</div>`).join('')}
              </div>
            </div>`;
        } else {
          body.innerHTML = `
            <div style="display:grid;grid-template-columns:0.96fr 1.04fr;gap:34px;flex:1;min-height:0;align-items:stretch" class="rise">
              <div style="display:flex;flex-direction:column;justify-content:center;gap:14px">
                <span class="eyebrow">7.3 Alur Data &amp; Pengendalian Operasi</span>
                <img class="table-fig" src="./assets/tables/tabel-alur-data.png" alt="Tabel enam sumber data dan pemanfaatannya" />
              </div>

              <div class="app-frame">
                <div class="app-head">
                  <b class="oswald" style="font-size:21px;color:#ffffff">SMART MOBILITY PLATFORM</b>
                  <div class="app-tabs" role="tablist">
                    <button type="button" class="app-tab active" data-tab="penumpang">Penumpang</button>
                    <button type="button" class="app-tab" data-tab="dispatcher">Dispatcher</button>
                    <button type="button" class="app-tab" data-tab="energi">Solar Hub</button>
                  </div>
                </div>
                <div class="app-screen" id="plat-screen">${SCREENS.penumpang}</div>
                <div style="padding:10px 22px;border-top:1px solid var(--edge);font-size:15px;color:var(--muted)">
                  Mockup konseptual antarmuka terintegrasi (simulasi demo).
                </div>
              </div>
            </div>`;

          const screenEl = body.querySelector('#plat-screen');
          const tabs = [...body.querySelectorAll('.app-tab[data-tab]')];
          tabs.forEach((btn) => {
            btn.addEventListener('click', () => {
              tabs.forEach((b) => b.classList.remove('active'));
              btn.classList.add('active');
              screenEl.innerHTML = SCREENS[btn.dataset.tab];
              screenEl.querySelectorAll('.mock-act').forEach((actBtn) => {
                actBtn.addEventListener('click', () => {
                  actBtn.textContent = 'Bus Cadangan Dikirim ✓';
                  const fb = screenEl.querySelector('#plat-fb');
                  if (fb) fb.textContent = 'Simulasi: Rekomendasi AI disetujui dispatcher; armada cadangan masuk koridor.';
                });
              });
            });
          });
        }
      };

      container.innerHTML = `
        ${plateHtml({
          tag: '03 · Teknologi & Tata Kelola Data',
          title: '7 Lapisan Teknologi & Privasi Data',
          sub: 'Arsitektur digital terbuka lintas operator yang aman dan bebas vendor lock-in',
          beats: 2,
          beat: 0,
          num: '12'
        })}
        <div class="stage-body" id="tech-body" style="justify-content:space-between"></div>`;

      renderBeat(0);
      ctx.registerHooks({
        setBeat(beat) {
          updatePlate(container, {
            beats: 2,
            beat,
            title: beat === 0 ? '7 Lapisan Teknologi & Privasi Data' : 'Alur Data & Simulasi Platform Digital',
            sub:
              beat === 0
                ? 'Arsitektur digital terbuka lintas operator yang aman dan bebas vendor lock-in'
                : 'Enam sumber data pengendalian & simulasi antarmuka Smart Mobility Platform'
          });
          renderBeat(beat);
        }
      });
    }
  };

  /* ---------- Slide 13: Rencana Investasi (Template Slide 21 Chart + Table PNG) ---------- */
  const investasiSlide = {
    id: 'investasi',
    chapter: CH.pilot,
    title: 'Rencana Investasi Indikatif',
    notes: `
      <p><b>Status Angka Penting:</b> Simulasi Rp200 triliun adalah program jangka panjang berskala metropolitan/Surabaya Raya—bukan anggaran resmi Pemkot Surabaya, bukan DED, dan tidak boleh dikutip sebagai kebutuhan final.</p>
      <p>Alokasi terbesar ada pada <b>jalur khusus BRT (24% / Rp48 T)</b> dan <b>bus listrik utama (21% / Rp42 T)</b>.</p>`,
    mount(container) {
      const BARS = [
        ['Jalur Khusus BRT', 24, 'Rp48 T', '#38bdf8'],
        ['Bus Listrik Utama', 21, 'Rp42 T', '#60a5fa'],
        ['Terminal, Halte & Pedestrian', 15, 'Rp30 T', '#2563eb'],
        ['Depo & Charging', 11, 'Rp22 T', '#6C7A89'],
        ['Feeder, PV+BESS & Lainnya', 29, 'Rp58 T', '#dbeafe']
      ];
      container.innerHTML = `
        ${plateHtml({
          tag: '04 · Rencana Investasi (Simulasi)',
          title: 'Simulasi Alokasi Investasi Rp200 Triliun',
          sub: 'Skenario jangka panjang skala metropolitan / Surabaya Raya (bukan pagu resmi/DED)',
          num: '13'
        })}
        <div class="stage-body" style="justify-content:space-between">
          <div style="display:grid;grid-template-columns:1.18fr 0.82fr;gap:42px;align-items:center;flex:1" class="rise">
            <img class="table-fig" src="./assets/tables/tabel-investasi.png" alt="Tabel rincian simulasi alokasi investasi Rp200 triliun" />

            <div class="col-divided" style="display:flex;flex-direction:column;gap:16px">
              <div style="display:flex;align-items:center;gap:24px">
                <svg viewBox="0 0 180 180" style="width:168px;height:168px;flex:none" aria-label="Diagram donat alokasi Rp200 triliun">
                  <circle cx="90" cy="90" r="68" fill="none" stroke="#202338" stroke-width="26"/>
                  <!-- 24% (86.4 deg) -> 102.5 / 427.3 -->
                  <circle cx="90" cy="90" r="68" fill="none" stroke="#38bdf8" stroke-width="26" stroke-dasharray="102.5 324.8" transform="rotate(-90 90 90)"/>
                  <!-- 21% -> 89.7 -->
                  <circle cx="90" cy="90" r="68" fill="none" stroke="#60a5fa" stroke-width="26" stroke-dasharray="89.7 337.6" stroke-dashoffset="-102.5" transform="rotate(-90 90 90)"/>
                  <!-- 15% -> 64.1 -->
                  <circle cx="90" cy="90" r="68" fill="none" stroke="#2563eb" stroke-width="26" stroke-dasharray="64.1 363.2" stroke-dashoffset="-192.2" transform="rotate(-90 90 90)"/>
                  <!-- 11% -> 47.0 -->
                  <circle cx="90" cy="90" r="68" fill="none" stroke="#6C7A89" stroke-width="26" stroke-dasharray="47.0 380.3" stroke-dashoffset="-256.3" transform="rotate(-90 90 90)"/>
                  <!-- 29% -> 124.0 -->
                  <circle cx="90" cy="90" r="68" fill="none" stroke="#dbeafe" stroke-width="26" stroke-dasharray="124.0 303.3" stroke-dashoffset="-303.3" transform="rotate(-90 90 90)"/>
                  <text x="90" y="88" text-anchor="middle" fill="#ffffff" font-family="Oswald" font-size="26" font-weight="700">Rp200 T</text>
                  <text x="90" y="108" text-anchor="middle" fill="#94a3b8" font-family="Poppins" font-size="11">INDIKATIF</text>
                </svg>
                <div>
                  <span class="eyebrow">10.1 Fokus Terbesar</span>
                  <p style="margin:6px 0 0;font-size:18px;font-weight:300;line-height:1.4;color:var(--dim)">Koridor prioritas &amp; bus listrik utama menyerap <b style="color:#ffffff">45%</b> karena keunggulan BRT bergantung pada jalur &amp; armada.</p>
                </div>
              </div>

              <div style="display:grid;gap:11px;margin-top:6px">
                ${BARS.map(
                  ([lbl, pct, rp, col]) => `
                  <div>
                    <div style="display:flex;justify-content:space-between;font-size:17.5px;margin-bottom:4px">
                      <span>${lbl}</span>
                      <b style="color:${col}">${rp} (${pct}%)</b>
                    </div>
                    <div class="bar-track" style="height:8px">
                      <div class="bar-fill" style="width:${Math.min(100, pct * 2.5)}%;background:${col}"></div>
                    </div>
                  </div>`
                ).join('')}
              </div>
            </div>
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 14: Biaya Terpisah & Pendanaan (Template Slide 16 — White Left Panel + Table PNG) ---------- */
  const pendanaanSlide = {
    id: 'pendanaan',
    chapter: CH.pilot,
    title: 'Biaya Terpisah & Pendanaan',
    notes: `
      <p>Tekankan bahwa biaya CAPEX tidak berdiri sendiri: biaya operasi tahunan, pemeliharaan, penggantian baterai, subsidi tarif, dan pembebasan lahan wajib dihitung terpisah.</p>`,
    mount(container) {
      const TERPISAH = [
        'Biaya operasi tahunan: pengemudi, petugas, listrik, kebersihan, & admin.',
        'Biaya pemeliharaan: bus, baterai, charger, depo, halte, jalan, & digital.',
        'Penggantian baterai dan komponen sepanjang umur aset.',
        'Subsidi tarif dan kewajiban pelayanan publik (PSO).',
        'Pembebasan lahan, relokasi utilitas, & mitigasi dampak konstruksi.',
        'Biaya pembiayaan, bunga, asuransi, dan kontingensi.'
      ];
      container.innerHTML = `
        <div class="auto-corner-num" aria-hidden="true">14</div>
        <div class="t16-split rise">
          <div class="t16-left">
            <div class="t16-left-top">
              <span class="auto-kicker">04 · Pembiayaan &amp; Operasi</span>
              <h1 class="auto-title" style="font-size:46px">Biaya Terpisah &amp; Pendanaan</h1>
            </div>
            <div class="t16-left-white">
              <span class="eyebrow" style="color:#6C7A89">10.2 Biaya yang Dihitung Terpisah</span>
              <ul class="clean-list dark" style="gap:12px">
                ${TERPISAH.map((t) => `<li style="font-size:19px;line-height:1.38">${t}</li>`).join('')}
              </ul>
            </div>
          </div>

          <div style="background:var(--bg-0);padding:92px 84px 64px 54px;display:flex;flex-direction:column;justify-content:center;gap:18px">
            <span class="eyebrow">10.3 Opsi Sumber Pendanaan (7 Skema)</span>
            <img class="table-fig" src="./assets/tables/tabel-pendanaan.png" alt="Tabel tujuh opsi sumber pendanaan mulai dari APBN, APBD, KPBU hingga non-tiket" />
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 15: Kelayakan Ekonomi, Manfaat & Data Studi (2 Beats) ---------- */
  const kelayakanSlide = {
    id: 'kelayakan',
    chapter: CH.pilot,
    title: 'Kelayakan Ekonomi & Manfaat',
    beats: 2,
    notes: `
      <p>Beat 1 memaparkan 4 perspektif kelayakan, formula NPV/BCR/IRR, serta 6 manfaat ekonomi.</p>
      <p>Beat 2 memakai layout split putih-gelap untuk menekankan <b>7 data wajib studi kelayakan</b> dan kesimpulan kelayakan sementara.</p>`,
    mount(container, ctx) {
      const MANFAAT = [
        'Penghematan waktu perjalanan akibat kecepatan & kepastian layanan.',
        'Pengurangan biaya operasi kendaraan pribadi bagi warga yang beralih moda.',
        'Pengurangan konsumsi BBM & emisi langsung dari armada listrik.',
        'Peningkatan akses ke pekerjaan, pendidikan, layanan kesehatan, & pusat ekonomi.',
        'Potensi peningkatan aktivitas usaha di sekitar halte & simpul transit.',
        'Penciptaan keterampilan & lapangan kerja operasi, energi, serta teknologi.'
      ];
      const DATA_WAJIB = [
        'Survei asal-tujuan, volume penumpang, dan willingness-to-use.',
        'Kecepatan perjalanan dan waktu tunggu pada koridor calon BRT.',
        'Biaya konstruksi per km dan kebutuhan rekayasa utilitas.',
        'Harga bus, charger, baterai, dan biaya pemeliharaan.',
        'Profil beban listrik, kapasitas jaringan, potensi PV, & kebutuhan BESS.',
        'Tarif, skema subsidi, biaya operasi, & proyeksi pendapatan non-tiket.',
        'Nilai waktu perjalanan, keselamatan, emisi, & dampak lingkungan.'
      ];

      const renderBeat = (beat) => {
        if (beat === 0) {
          container.innerHTML = `
            ${plateHtml({
              tag: '04 · Kelayakan Ekonomi & Manfaat',
              title: 'Kerangka Kelayakan & Manfaat Ekonomi',
              sub: 'Pendapatan tiket saja tidak cukup untuk menilai manfaat sistem transportasi publik',
              beats: 2,
              beat: 0,
              num: '15'
            })}
            <div class="stage-body" style="justify-content:space-between">
              <div class="rise">
                <img class="table-fig" src="./assets/tables/tabel-kelayakan.png" alt="Tabel kerangka analisis kelayakan" style="max-height:350px" />
              </div>
              <div class="split-2 rise" style="align-items:center">
                <div>
                  <span class="eyebrow" style="margin-bottom:8px">11.2 Komponen Manfaat Ekonomi</span>
                  <ul class="clean-list" style="gap:7px">
                    ${MANFAAT.map((m) => `<li style="font-size:17.5px;line-height:1.35">${m}</li>`).join('')}
                  </ul>
                </div>
                <div class="col-divided">
                  <div style="padding:20px 24px;background:var(--bg-1);border-left:5px solid var(--sky)">
                    <span class="eyebrow">11.3 Formula Evaluasi</span>
                    <p style="margin:8px 0 6px;font-size:19px;color:#ffffff"><b>NPV</b> = nilai kini manfaat − nilai kini biaya &nbsp;|&nbsp; <b>BCR</b> = manfaat ÷ biaya &nbsp;|&nbsp; <b>IRR</b> = tingkat diskonto saat NPV = 0.</p>
                    <p style="margin:0;font-size:16.5px;color:var(--dim);font-weight:300">Dihitung setelah tersedia proyeksi biaya, permintaan, umur aset, tarif, dan subsidi.</p>
                  </div>
                </div>
              </div>
            </div>`;
        } else {
          container.innerHTML = `
            <div class="auto-corner-num" aria-hidden="true">15</div>
            <div class="t16-split rise">
              <div class="t16-left">
                <div class="t16-left-top">
                  <span class="auto-kicker">04 · Kelayakan Ekonomi &amp; Manfaat</span>
                  <h1 class="auto-title" style="font-size:46px">Kesimpulan Sementara</h1>
                  <div class="plate-beats"><b class="on"></b><b class="now"></b></div>
                </div>
                <div class="t16-left-white">
                  <span class="eyebrow" style="color:#b45309">Belum Layak Klaim Kuantitatif</span>
                  <h2 class="oswald" style="margin:0;font-size:36px;color:#000000">WAJIB STUDI KUANTITATIF</h2>
                  <p style="margin:0;font-size:21px;font-weight:300;line-height:1.5;color:#1e293b">
                    Konsep memiliki potensi manfaat sosial &amp; lingkungan yang kuat, namun <b>belum dapat dinyatakan layak finansial atau memiliki BCR/NPV positif tanpa studi kuantitatif</b>. Hindari mencantumkan angka penghematan yang belum dihitung.
                  </p>
                </div>
              </div>

              <div style="background:var(--bg-0);padding:96px 88px 64px 58px;display:flex;flex-direction:column;justify-content:center;gap:18px">
                <span class="eyebrow">11.4 Tujuh Data Wajib Studi Kelayakan</span>
                <ul class="clean-list" style="gap:14px">
                  ${DATA_WAJIB.map((d) => `<li style="font-size:21px;color:#ffffff">${d}</li>`).join('')}
                </ul>
              </div>
            </div>`;
        }
      };

      renderBeat(0);
      ctx.registerHooks({ setBeat: renderBeat });
    }
  };

  window.MBGDeck.slides.push(
    pilarSmartCitySlide,
    alurPenumpangSlide,
    arsitekturEnergiSlide,
    teknologiDataSlide,
    investasiSlide,
    pendanaanSlide,
    kelayakanSlide
  );
})();
