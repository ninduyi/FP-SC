/**
 * Bab 2 (lanjutan) & Bab 3 — Slide 05–08 (Tanpa oval pill, teks diperbesar & terpusat)
 */

(function () {
  const { CH, plateHtml } = window.MBGDeck;

  /* ---------- Slide 05: Inovasi Utama Program ---------- */
  const inovasiSlide = {
    id: 'inovasi',
    chapter: CH.konsep,
    title: 'Inovasi Utama Program',
    notes: `
      <p>Soroti 4 keunggulan inovatif: jalur prioritas + feeder, Solar Hub (PV + BESS + PLN backup), halte tropis inklusif, dan sistem data terbuka.</p>`,
    mount(container) {
      const INOVASI = [
        ['01 · Jalur Khusus + Feeder', 'Bus utama tidak terjebak macet dan tersambung langsung dengan angkutan kecil dari perumahan.'],
        ['02 · Solar Hub + PLN Backup', 'Panel surya & baterai (BESS) meringankan beban puncak PLN saat cas bus agar pasokan tetap andal.'],
        ['03 · Desain Tropis Inklusif', 'Halte dan trotoar dirancang menghadapi panas Surabaya dengan atap penuh, ramp kursi roda, & jalur tunanetra.'],
        ['04 · Sistem Data Terbuka', 'Jadwal, GPS armada, dan tiket non-tunai lintas operator terintegrasi terbuka bebas vendor lock-in.']
      ];
      container.innerHTML = `
        ${plateHtml({
          title: 'Nilai Tambah & Inovasi Utama',
          sub: 'Menggabungkan prioritas lajur, energi surya terkelola, desain iklim panas, dan sistem digital terbuka',
          num: '05'
        })}
        <div class="stage-body">
          <div style="display:grid;grid-template-columns:1.02fr 0.98fr;gap:38px;align-items:center;width:100%" class="rise">
            <div style="display:flex;flex-direction:column;gap:16px">
              <img class="t15-plinth-img" src="./assets/bus/bus-solar-depot.jpg" alt="Depo bus listrik beratap panel surya dengan charger" />
              <svg viewBox="0 0 640 134" style="width:100%;height:auto;display:block" fill="none" aria-label="Alur Panel Surya ke Baterai, PLN, dan Charger Bus">
                <defs>
                  <marker id="arr-sky" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8"/>
                  </marker>
                </defs>
                <rect x="6" y="20" width="134" height="86" rx="10" fill="#111f3c" stroke="#fbbf24" stroke-width="2"/>
                <text x="73" y="56" text-anchor="middle" fill="#ffffff" font-family="Poppins, sans-serif" font-weight="700" font-size="13.5">PANEL SURYA</text>
                <text x="73" y="79" text-anchor="middle" fill="#dbeafe" font-family="Poppins, sans-serif" font-size="11.5">Atap Depo / Halte</text>

                <rect x="172" y="20" width="138" height="86" rx="10" fill="#172b52" stroke="#38bdf8" stroke-width="2"/>
                <text x="241" y="56" text-anchor="middle" fill="#ffffff" font-family="Poppins, sans-serif" font-weight="700" font-size="13">INVERTER &amp; EMS</text>
                <text x="241" y="79" text-anchor="middle" fill="#dbeafe" font-family="Poppins, sans-serif" font-size="11.5">Pengatur Beban</text>

                <rect x="342" y="8" width="130" height="48" rx="9" fill="#2563eb" stroke="#dbeafe" stroke-width="1.8"/>
                <text x="407" y="37" text-anchor="middle" fill="#ffffff" font-family="Poppins, sans-serif" font-weight="700" font-size="13">BESS (BATERAI)</text>

                <rect x="342" y="70" width="130" height="48" rx="9" fill="#060b16" stroke="#60a5fa" stroke-width="1.8"/>
                <text x="407" y="99" text-anchor="middle" fill="#ffffff" font-family="Poppins, sans-serif" font-weight="700" font-size="13">PLN (BACKUP)</text>

                <rect x="504" y="20" width="130" height="86" rx="10" fill="#1d4ed8" stroke="#ffffff" stroke-width="1.8"/>
                <text x="569" y="56" text-anchor="middle" fill="#ffffff" font-family="Poppins, sans-serif" font-weight="700" font-size="13.5">EV CHARGER</text>
                <text x="569" y="79" text-anchor="middle" fill="#eff6ff" font-family="Poppins, sans-serif" font-size="11.5">Armada Bus Listrik</text>

                <path d="M140 63 H169" stroke="#38bdf8" stroke-width="2.4" marker-end="url(#arr-sky)"/>
                <path d="M310 46 L339 32" stroke="#38bdf8" stroke-width="2.4" marker-end="url(#arr-sky)"/>
                <path d="M310 78 L339 92" stroke="#38bdf8" stroke-width="2.4" marker-end="url(#arr-sky)"/>
                <path d="M472 32 L501 52" stroke="#38bdf8" stroke-width="2.4" marker-end="url(#arr-sky)"/>
                <path d="M472 94 L501 74" stroke="#38bdf8" stroke-width="2.4" marker-end="url(#arr-sky)"/>
              </svg>
            </div>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:18px">
              ${INOVASI.map(
                ([head, desc]) => `
                <div class="glass-card" style="text-align:center;padding:24px 20px">
                  <span class="eyebrow" style="font-size:17.5px">${head}</span>
                  <p style="margin:10px 0 0;font-size:19px;font-weight:300;line-height:1.46;color:var(--dim)">${desc}</p>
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
    title: 'Enam Pilar Smart City',
    notes: `
      <p>Jelaskan penerapan nyata Surabaya Solar BRT pada keenam pilar Smart City.</p>`,
    mount(container) {
      const PILARS = [
        [
          '1. Smart Governance',
          'Kendali Berbasis Data',
          'Dashboard posisi bus, ketepatan jadwal, & aduan warga. Penerapan: tambah bus cepat saat koridor padat.',
          '<svg viewBox="0 0 24 24"><path d="M3 21h18M4 10h16M6 10v8M10 10v8M14 10v8M18 10v8M12 3l9 5H3z"/></svg>',
          true
        ],
        [
          '2. Smart Branding',
          'Wajah Mobilitas Bersih',
          'Identitas bus & halte modern seragam. Penerapan: kampanye angkutan umum & akses wisata pusat kota.',
          '<svg viewBox="0 0 24 24"><path d="M12 2l3 7h7l-5.5 4.5 2 7L12 16l-6.5 4.5 2-7L2 9h7z"/></svg>',
          false
        ],
        [
          '3. Smart Economy',
          'Ekosistem EV & UMKM Hub',
          'Peluang kerja & usaha lokal. Penerapan: pelatihan teknisi baterai EV serta penataan UMKM resmi di hub.',
          '<svg viewBox="0 0 24 24"><path d="M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
          false
        ],
        [
          '4. Smart Living',
          'Nyaman, Sejuk & Terhubung',
          'Perjalanan harian aman dan teduh. Penerapan: halte terang & trotoar menerus ke RS, sekolah, & kampus.',
          '<svg viewBox="0 0 24 24"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>',
          false
        ],
        [
          '5. Smart Society',
          'Inklusif & Partisipatif',
          'Layanan ramah seluruh warga. Penerapan: info jadwal di HP & papan halte, plus audit akses disabilitas.',
          '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="9" r="2.8"/><path d="M2 20c0-3.5 3-6 7-6s7 2.5 7 6M15 14c3 0 6 1.8 6 5"/></svg>',
          false
        ],
        [
          '6. Smart Environment',
          'Elektrifikasi & Energi Surya',
          'Penurunan polusi asap kota. Penerapan: bus listrik nol emisi jalan, atap surya depo, & kelola baterai aman.',
          '<svg viewBox="0 0 24 24"><path d="M7 19H4.5A2.5 2.5 0 0 1 2 16.5c0-1.1.7-2 1.7-2.4L9 5l3 5 3-5 5.3 9.1c1 .4 1.7 1.3 1.7 2.4a2.5 2.5 0 0 1-2.5 2.5H17"/><path d="M9 19l3 3 3-3"/></svg>',
          true
        ]
      ];
      container.innerHTML = `
        ${plateHtml({
          title: 'Penerapan Enam Pilar Smart City',
          sub: 'Kontribusi nyata Surabaya Solar BRT pada keenam pilar pembangunan kota',
          num: '06'
        })}
        <div class="stage-body">
          <div class="pilar-grid-ppt rise">
            ${PILARS.map(
              ([name, sub, desc, ico, isPrimary]) => `
              <article class="pilar-card ${isPrimary ? 'primary' : ''}">
                <div class="pilar-ico">${ico}</div>
                <div class="pilar-head"><h3>${name}</h3></div>
                <div class="pilar-body">
                  <p>${desc}</p>
                  <span class="pilar-tags">${sub}</span>
                </div>
              </article>`
            ).join('')}
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 07: Cara Kerja Sistem Sehari-Hari ---------- */
  const caraKerjaIdeSlide = {
    id: 'cara-kerja-ide',
    chapter: CH.teknologi,
    title: 'Cara Kerja Sistem Sehari-Hari',
    notes: `
      <p>Jelaskan alur perjalanan penumpang 6 langkah dari rumah ke tujuan serta dukungan GPS, kendali jam sibuk, dan keamanan data.</p>`,
    mount(container) {
      const ROW1 = [
        ['01', 'Dari Rumah / Permukiman', 'Cek posisi bus & waktu tiba lewat HP atau layar halte terdekat.'],
        ['02', 'Jalan Kaki ke Halte Kecil', 'Berjalan nyaman melewati trotoar teduh yang landai & aman.'],
        ['03', 'Naik Angkutan Penghubung', 'Feeder listrik menjemput dari permukiman menuju halte utama.']
      ];
      const ROW2 = [
        ['04', 'Pindah Halte / Stasiun Hub', 'Pindah koridor mulus dengan satu tiket non-tunai & info ETA.'],
        ['05', 'Bus Cepat di Lajur Khusus', 'Bus listrik melaju stabil tanpa terjebak macet jalur utama.'],
        ['06', 'Tiba Aman di Tujuan Akhir', 'Trotoar menerus & akses disabilitas mengantar sampai tujuan.']
      ];
      container.innerHTML = `
        ${plateHtml({
          title: 'Bagaimana Sistem Ini Bekerja Setiap Hari?',
          sub: 'Rangkaian perjalanan warga dari pintu rumah sampai tujuan beserta dukungan pemantauan digital',
          num: '07'
        })}
        <div class="stage-body" style="gap:28px">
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

          <div class="split-3 rise">
            <div class="glass-card" style="text-align:center;padding:18px 22px">
              <span class="eyebrow" style="font-size:17px">GPS &amp; Layar Halte</span>
              <p style="margin:6px 0 0;font-size:18.5px;color:var(--dim);font-weight:300">Posisi bus real-time tampil di aplikasi &amp; halte agar warga tidak menunggu tanpa kepastian.</p>
            </div>
            <div class="glass-card" style="text-align:center;padding:18px 22px">
              <span class="eyebrow" style="font-size:17px">Kendali Jam Sibuk</span>
              <p style="margin:6px 0 0;font-size:18.5px;color:var(--dim);font-weight:300">Saat penumpang ramai, sistem merekomendasikan penambahan bus cadangan kepada dispatcher.</p>
            </div>
            <div class="glass-card" style="text-align:center;padding:18px 22px">
              <span class="eyebrow" style="font-size:17px">Privasi &amp; Data Terbuka</span>
              <p style="margin:6px 0 0;font-size:18.5px;color:var(--dim);font-weight:300">Identitas pribadi dipisah dari data operasi dan memakai standar terbuka bebas vendor lock-in.</p>
            </div>
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 08: Simulasi Alokasi Dana & Skema Pendanaan ---------- */
  const alokasiDanaSlide = {
    id: 'alokasi-dana',
    chapter: CH.teknologi,
    title: 'Simulasi Alokasi Dana & Pendanaan',
    notes: `
      <p><b>Status Angka:</b> Simulasi Rp200 triliun bersifat indikatif jangka panjang skala Surabaya Raya (bukan pagu resmi/DED), dengan biaya operasional dan subsidi dihitung terpisah.</p>`,
    mount(container) {
      const BARS = [
        ['Jalur Khusus BRT', 24, 'Rp48 T', '#38bdf8'],
        ['Bus Listrik Utama', 21, 'Rp42 T', '#60a5fa'],
        ['Terminal, Halte & Pedestrian', 15, 'Rp30 T', '#2563eb'],
        ['Depo & Charging', 11, 'Rp22 T', '#1d4ed8'],
        ['Feeder, PV+BESS & Lainnya', 29, 'Rp58 T', '#dbeafe']
      ];
      container.innerHTML = `
        ${plateHtml({
          title: 'Simulasi Alokasi Dana Rp200 Triliun & Pendanaan',
          sub: 'Skenario indikatif jangka panjang skala Surabaya Raya beserta skema pembiayaan gabungan',
          num: '08'
        })}
        <div class="stage-body">
          <div style="display:grid;grid-template-columns:1.12fr 0.88fr;gap:36px;align-items:center;width:100%" class="rise">
            <img class="table-fig" src="./assets/tables/tabel-investasi.png" alt="Tabel rincian simulasi alokasi investasi Rp200 triliun" style="max-height:500px" />

            <div style="display:flex;flex-direction:column;gap:16px">
              <div class="glass-card" style="display:flex;align-items:center;gap:20px;padding:18px 22px">
                <svg viewBox="0 0 180 180" style="width:132px;height:132px;flex:none" aria-label="Diagram donat alokasi Rp200 triliun">
                  <circle cx="90" cy="90" r="68" fill="none" stroke="#172b52" stroke-width="26"/>
                  <circle cx="90" cy="90" r="68" fill="none" stroke="#38bdf8" stroke-width="26" stroke-dasharray="102.5 324.8" transform="rotate(-90 90 90)"/>
                  <circle cx="90" cy="90" r="68" fill="none" stroke="#60a5fa" stroke-width="26" stroke-dasharray="89.7 337.6" stroke-dashoffset="-102.5" transform="rotate(-90 90 90)"/>
                  <circle cx="90" cy="90" r="68" fill="none" stroke="#2563eb" stroke-width="26" stroke-dasharray="64.1 363.2" stroke-dashoffset="-192.2" transform="rotate(-90 90 90)"/>
                  <circle cx="90" cy="90" r="68" fill="none" stroke="#1d4ed8" stroke-width="26" stroke-dasharray="47.0 380.3" stroke-dashoffset="-256.3" transform="rotate(-90 90 90)"/>
                  <circle cx="90" cy="90" r="68" fill="none" stroke="#dbeafe" stroke-width="26" stroke-dasharray="124.0 303.3" stroke-dashoffset="-303.3" transform="rotate(-90 90 90)"/>
                  <text x="90" y="88" text-anchor="middle" fill="#ffffff" font-family="Poppins, sans-serif" font-size="21" font-weight="700">Rp200 T</text>
                  <text x="90" y="108" text-anchor="middle" fill="#93c5fd" font-family="Poppins, sans-serif" font-size="10.5" font-weight="600">INDIKATIF</text>
                </svg>
                <div>
                  <span class="eyebrow">Fokus Alokasi Terbesar</span>
                  <p style="margin:6px 0 0;font-size:18.5px;font-weight:300;line-height:1.42;color:var(--dim)">Jalur khusus &amp; bus listrik menyerap <b style="color:#ffffff">45% (Rp90 T)</b> agar bus melaju tepat waktu.</p>
                </div>
              </div>

              <div class="glass-card" style="display:grid;gap:10px;padding:18px 22px">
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

              <div class="glass-card" style="padding:18px 22px;text-align:center">
                <span class="eyebrow">Skema Pendanaan &amp; Biaya Terpisah</span>
                <p style="margin:6px 0 0;font-size:18px;font-weight:300;line-height:1.45;color:var(--dim)">Operasi harian, ganti baterai, &amp; subsidi (PSO) dihitung di luar CAPEX; didanai gabungan <b style="color:#ffffff">APBN, APBD, KPBU, Green Finance, Swasta, &amp; Non-Tiket</b>.</p>
              </div>
            </div>
          </div>
        </div>`;
    }
  };

  window.MBGDeck.slides.push(inovasiSlide, pilarSmartCitySlide, caraKerjaIdeSlide, alokasiDanaSlide);
})();
