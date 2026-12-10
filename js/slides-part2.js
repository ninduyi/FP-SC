/**
 * Bab 2 (lanjutan) & Bab 3 — Slide 05–08 (Inovasi, 6 Pilar, Cara Kerja Sistem, Alokasi Dana)
 */

(function () {
  const { CH, plateHtml } = window.MBGDeck;

  /* ---------- Slide 05: Inovasi Utama Program ---------- */
  const inovasiSlide = {
    id: 'inovasi',
    chapter: CH.konsep,
    title: 'Inovasi Surabaya Solar BRT',
    notes: `
      <p>Soroti 4 keunggulan inovatif yang membedakan Surabaya Solar BRT: (1) jalur prioritas + feeder terhubung, (2) Solar Mobility Hub (PV + BESS + PLN backup), (3) halte/trotoar tropis ramah disabilitas, dan (4) integrasi data lintas operator.</p>`,
    mount(container) {
      const INOVASI = [
        ['01 · Jalur Khusus + Feeder Terpadu', 'Bus utama tidak terjebak macet karena punya lajur prioritas, dan langsung disambung angkutan kecil dari kawasan perumahan.'],
        ['02 · Solar Mobility Hub (PV + BESS + PLN)', 'Atap panel surya depo & baterai penyimpan (BESS) membantu meringankan beban listrik puncak saat mengecas armada, sementara PLN tetap menjaga keandalan.'],
        ['03 · Desain Tropis Ramah Semua Warga', 'Halte dan trotoar dirancang khusus menghadapi panas Surabaya dengan kanopi penuh, pohon peneduh, ramp kursi roda, & penanda tunanetra.'],
        ['04 · Sistem Data & Tiket Terbuka', 'Jadwal, lokasi bus, dan pembayaran non-tunai lintas operator terhubung dalam standar terbuka tanpa bergantung satu vendor.']
      ];
      container.innerHTML = `
        ${plateHtml({
          tag: '02 · Nilai Tambah & Inovasi',
          title: 'Inovasi Utama Surabaya Solar BRT',
          sub: 'Menggabungkan prioritas lajur, energi surya terkelola, desain iklim panas, dan integrasi digital',
          num: '05'
        })}
        <div class="stage-body" style="justify-content:center">
          <div style="display:grid;grid-template-columns:1.05fr 0.95fr;gap:46px;align-items:center" class="rise">
            <div style="display:flex;flex-direction:column;gap:14px">
              <div class="t15-plinth-wrap" style="padding-bottom:10px">
                <img class="t15-plinth-img" src="./assets/bus/bus-solar-depot.jpg" alt="Depo bus listrik beratap panel surya dengan charger" style="height:310px" />
                <div class="t15-plinth-base"></div>
              </div>
              <svg viewBox="0 0 640 130" style="width:100%;height:auto;display:block" fill="none" aria-label="Alur Panel Surya ke Baterai, PLN, dan Charger Bus">
                <rect x="8" y="20" width="132" height="82" fill="#202338" stroke="#fbbf24" stroke-width="2"/>
                <text x="74" y="56" text-anchor="middle" fill="#ffffff" font-family="Oswald" font-size="16">PANEL SURYA</text>
                <text x="74" y="78" text-anchor="middle" fill="#cbd5e1" font-family="Poppins" font-size="11">Atap Depo / Halte</text>

                <rect x="174" y="20" width="134" height="82" fill="#202338" stroke="#38bdf8" stroke-width="2"/>
                <text x="241" y="56" text-anchor="middle" fill="#ffffff" font-family="Oswald" font-size="16">INVERTER &amp; EMS</text>
                <text x="241" y="78" text-anchor="middle" fill="#cbd5e1" font-family="Poppins" font-size="11">Pengatur Beban</text>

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

            <div class="col-divided" style="display:grid;gap:18px">
              ${INOVASI.map(
                ([head, desc]) => `
                <div style="padding-bottom:14px;border-bottom:1px solid var(--edge)">
                  <span class="eyebrow">${head}</span>
                  <p style="margin:6px 0 0;font-size:18.5px;font-weight:300;line-height:1.4;color:var(--dim)">${desc}</p>
                </div>`
              ).join('')}
            </div>
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 06: Penerapan 6 Pilar Smart City ---------- */
  const pilarSmartCitySlide = {
    id: 'pilar-smartcity',
    chapter: CH.konsep,
    title: '6 Pilar Smart City & Penerapannya',
    notes: `
      <p>Jelaskan kontribusi nyata Surabaya Solar BRT pada keenam pilar Smart City beserta contoh penerapan langsung di lapangan.</p>`,
    mount(container) {
      const PILARS = [
        [
          '1. SMART GOVERNANCE',
          'Kendali Berbasis Data',
          'Dashboard posisi bus, ketepatan jadwal, & aduan warga. Penerapan: petugas menambah armada cadangan secara cepat saat koridor jam sibuk padat.',
          '<svg viewBox="0 0 24 24"><path d="M3 21h18M4 10h16M6 10v8M10 10v8M14 10v8M18 10v8M12 3l9 5H3z"/></svg>',
          true
        ],
        [
          '2. SMART BRANDING',
          'Wajah Mobilitas Bersih',
          'Identitas bus & halte modern yang seragam. Penerapan: kampanye transportasi umum serta integrasi akses ke kawasan wisata & pusat kota.',
          '<svg viewBox="0 0 24 24"><path d="M12 2l3 7h7l-5.5 4.5 2 7L12 16l-6.5 4.5 2-7L2 9h7z"/></svg>',
          false
        ],
        [
          '3. SMART ECONOMY',
          'Ekosistem EV & UMKM Hub',
          'Peluang ekonomi baru di sekitar transit. Penerapan: pelatihan teknisi baterai/bus listrik lokal serta lapak UMKM tertata di area terminal & hub.',
          '<svg viewBox="0 0 24 24"><path d="M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
          false
        ],
        [
          '4. SMART LIVING',
          'Nyaman, Sejuk & Terhubung',
          'Mobilitas harian yang aman dan teduh. Penerapan: halte terang beratap peneduh & trotoar menerus menuju rumah sakit, sekolah, kampus, & kantor.',
          '<svg viewBox="0 0 24 24"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>',
          false
        ],
        [
          '5. SMART SOCIETY',
          'Inklusif & Partisipatif',
          'Layanan mudah diakses semua warga. Penerapan: informasi jadwal tersedia di aplikasi maupun layar halte, serta audit akses bagi lansia & disabilitas.',
          '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="9" r="2.8"/><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6M15 14c3 0 6 1.8 6 5"/></svg>',
          false
        ],
        [
          '6. SMART ENVIRONMENT',
          'Elektrifikasi & Energi Surya',
          'Pengurangan polusi dan emisi kota. Penerapan: armada listrik nol asap knalpot, panel surya atap depo, kelola baterai bekas aman, & penghijauan jalur.',
          '<svg viewBox="0 0 24 24"><path d="M7 19H4.5A2.5 2.5 0 0 1 2 16.5c0-1.1.7-2 1.7-2.4L9 5l3 5 3-5 5.3 9.1c1 .4 1.7 1.3 1.7 2.4a2.5 2.5 0 0 1-2.5 2.5H17"/><path d="M9 19l3 3 3-3"/></svg>',
          true
        ]
      ];
      container.innerHTML = `
        ${plateHtml({
          tag: '02 · Kerangka Smart City',
          title: 'Penerapan Enam Pilar Smart City',
          sub: 'Bagaimana Surabaya Solar BRT bekerja di setiap pilar pembangunan kota',
          num: '06'
        })}
        <div class="stage-body" style="justify-content:center">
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

  /* ---------- Slide 07: Cara Kerja Ide Kita Secara Lebih Rinci (1 Slide) ---------- */
  const caraKerjaIdeSlide = {
    id: 'cara-kerja-ide',
    chapter: CH.teknologi,
    title: 'Cara Kerja Sistem & Pengalaman Warga',
    notes: `
      <p>Jelaskan alur perjalanan penumpang 6 langkah dari rumah hingga tujuan, sekaligus cara GPS, layar ETA, tiket non-tunai, dan pengendali depo bekerja di balik layar dalam 1 slide.</p>`,
    mount(container) {
      const ROW1 = [
        ['01', 'Dari Rumah / Permukiman', 'Cek posisi bus & waktu tiba lewat HP atau papan info halte terdekat.'],
        ['02', 'Jalan Kaki ke Halte Kecil', 'Berjalan nyaman melewati trotoar teduh yang landai & aman.'],
        ['03', 'Naik Angkutan Penghubung', 'Feeder listrik menjemput dari kawasan permukiman menuju halte utama.']
      ];
      const ROW2 = [
        ['04', 'Pindah Halte / Stasiun Hub', 'Pindah koridor mulus dengan satu pembayaran non-tunai & estimasi ETA.'],
        ['05', 'Bus Cepat di Lajur Khusus', 'Bus listrik melaju stabil tanpa terjebak kemacetan di jalur utama.'],
        ['06', 'Tiba Aman di Tujuan Akhir', 'Trotoar menerus & akses disabilitas mengantar sampai tempat kerja/kampus.']
      ];
      container.innerHTML = `
        ${plateHtml({
          tag: '03 · Detail Cara Kerja Ide',
          title: 'Bagaimana Sistem Ini Bekerja Setiap Hari?',
          sub: 'Rangkaian perjalanan warga dari pintu rumah sampai tujuan yang didukung teknologi operasional',
          num: '07'
        })}
        <div class="stage-body" style="justify-content:center;gap:28px">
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

          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:18px" class="rise">
            <div class="note-bar" style="padding:14px 18px;font-size:17.5px"><b>GPS &amp; Layar Halte:</b> Posisi bus real-time tampil di aplikasi &amp; halte agar warga tidak menunggu tanpa kepastian.</div>
            <div class="note-bar" style="padding:14px 18px;font-size:17.5px"><b>Kendali Jam Sibuk:</b> Saat penumpang membludak, sistem merekomendasikan penambahan bus cadangan kepada dispatcher.</div>
            <div class="note-bar" style="padding:14px 18px;font-size:17.5px"><b>Keamanan Data &amp; Terbuka:</b> Privasi identitas penumpang dipisah dan sistem memakai standar terbuka bebas vendor lock-in.</div>
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 08: Simulasi Alokasi Dana & Sumber Pendanaan (1 Slide) ---------- */
  const alokasiDanaSlide = {
    id: 'alokasi-dana',
    chapter: CH.teknologi,
    title: 'Alokasi Dana & Skema Pendanaan',
    notes: `
      <p><b>Status Angka Penting:</b> Simulasi Rp200 triliun adalah program jangka panjang berskala metropolitan/Surabaya Raya (indikatif), bukan pagu resmi Pemkot atau hasil DED.</p>
      <p>Tegaskan pula bahwa biaya operasional, pemeliharaan, baterai, dan subsidi tarif dihitung terpisah dari CAPEX.</p>`,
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
          tag: '03 · Alokasi Dana (Simulasi)',
          title: 'Simulasi Alokasi Dana Rp200 Triliun & Pendanaan',
          sub: 'Skenario jangka panjang skala Surabaya Raya (indikatif, bukan pagu resmi/DED)',
          num: '08'
        })}
        <div class="stage-body" style="justify-content:center;gap:20px">
          <div style="display:grid;grid-template-columns:1.15fr 0.85fr;gap:38px;align-items:center" class="rise">
            <img class="table-fig" src="./assets/tables/tabel-investasi.png" alt="Tabel rincian simulasi alokasi investasi Rp200 triliun" style="max-height:460px" />

            <div class="col-divided" style="display:flex;flex-direction:column;gap:14px">
              <div style="display:flex;align-items:center;gap:20px">
                <svg viewBox="0 0 180 180" style="width:144px;height:144px;flex:none" aria-label="Diagram donat alokasi Rp200 triliun">
                  <circle cx="90" cy="90" r="68" fill="none" stroke="#202338" stroke-width="26"/>
                  <circle cx="90" cy="90" r="68" fill="none" stroke="#38bdf8" stroke-width="26" stroke-dasharray="102.5 324.8" transform="rotate(-90 90 90)"/>
                  <circle cx="90" cy="90" r="68" fill="none" stroke="#60a5fa" stroke-width="26" stroke-dasharray="89.7 337.6" stroke-dashoffset="-102.5" transform="rotate(-90 90 90)"/>
                  <circle cx="90" cy="90" r="68" fill="none" stroke="#2563eb" stroke-width="26" stroke-dasharray="64.1 363.2" stroke-dashoffset="-192.2" transform="rotate(-90 90 90)"/>
                  <circle cx="90" cy="90" r="68" fill="none" stroke="#6C7A89" stroke-width="26" stroke-dasharray="47.0 380.3" stroke-dashoffset="-256.3" transform="rotate(-90 90 90)"/>
                  <circle cx="90" cy="90" r="68" fill="none" stroke="#dbeafe" stroke-width="26" stroke-dasharray="124.0 303.3" stroke-dashoffset="-303.3" transform="rotate(-90 90 90)"/>
                  <text x="90" y="88" text-anchor="middle" fill="#ffffff" font-family="Oswald" font-size="25" font-weight="700">Rp200 T</text>
                  <text x="90" y="108" text-anchor="middle" fill="#94a3b8" font-family="Poppins" font-size="11">INDIKATIF</text>
                </svg>
                <div>
                  <span class="eyebrow">Fokus Alokasi Terbesar</span>
                  <p style="margin:4px 0 0;font-size:17.5px;font-weight:300;line-height:1.38;color:var(--dim)">Jalur khusus &amp; bus listrik menyerap <b style="color:#ffffff">45% (Rp90 T)</b> karena ketepatan waktu adalah kunci perpindahan warga.</p>
                </div>
              </div>

              <div style="display:grid;gap:9px">
                ${BARS.map(
                  ([lbl, pct, rp, col]) => `
                  <div>
                    <div style="display:flex;justify-content:space-between;font-size:16.5px;margin-bottom:3px">
                      <span>${lbl}</span>
                      <b style="color:${col}">${rp} (${pct}%)</b>
                    </div>
                    <div class="bar-track" style="height:7px">
                      <div class="bar-fill" style="width:${Math.min(100, pct * 2.5)}%;background:${col}"></div>
                    </div>
                  </div>`
                ).join('')}
              </div>

              <div class="note-bar warn" style="padding:12px 16px;font-size:16px">
                <b>Biaya Terpisah &amp; Opsi Dana:</b> Operasi tahunan, ganti baterai, &amp; subsidi (PSO) dihitung di luar CAPEX; didanai gabungan <b>APBN, APBD, KPBU, Green Finance, Swasta (depo/charging), &amp; non-tiket</b>.
              </div>
            </div>
          </div>
        </div>`;
    }
  };

  window.MBGDeck.slides.push(inovasiSlide, pilarSmartCitySlide, caraKerjaIdeSlide, alokasiDanaSlide);
})();
