/**
 * Cover, Bab 1, & Awal Bab 2 — Slide 01–04 (Ringkas, Jelas, Terpusat, gaya AUTOMOBILE - Dark)
 */

(function () {
  const { CH, plateHtml } = window.MBGDeck;

  /* ---------- Slide 01: Cover (Template Slide 1 — 2x2 Asymmetric Split) ---------- */
  const coverSlide = {
    id: 'cover',
    chapter: CH.cover,
    title: 'Surabaya Solar BRT',
    notes: `
      <p><b>Pembukaan singkat.</b> Perkenalkan proposal konsep Smart City dan transportasi publik: <b>SURABAYA SOLAR BRT — Smart, Integrated &amp; Sustainable Urban Mobility</b>.</p>
      <p>Sampaikan bahwa presentasi ini diringkas agar langsung menyoroti kondisi saat ini, konsep solusi, inovasi, penerapan pilar, cara kerja, alokasi dana, kelayakan, skenario, hukum, dan kesimpulan.</p>`,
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
              <p class="t1-desc">Mengintegrasikan bus cepat listrik berjalur khusus, angkutan penghubung, depo tenaga surya, dan trotoar teduh untuk mobilitas Surabaya yang lebih cepat &amp; nyaman.</p>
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

  /* ---------- Slide 02: Latar Belakang & Kondisi Surabaya Saat Ini ---------- */
  const latarBelakangSlide = {
    id: 'latar-belakang',
    chapter: CH.konteks,
    title: 'Kenapa Ide Ini Dipilih?',
    notes: `
      <p>Jelaskan latar belakang: pertumbuhan perjalanan harian membuat kendaraan pribadi makin padat, sementara Surabaya <b>tidak mulai dari nol</b> karena sudah punya Suroboyo Bus, Wira-Wiri, Trans Semanggi, Gobis, dan SITS.</p>
      <p>Tekankan pula kondisi iklim panas Surabaya yang menuntut halte teduh serta pengelolaan pendinginan panel surya.</p>`,
    mount(container) {
      container.innerHTML = `
        <div class="auto-corner-num" aria-hidden="true">02</div>
        <div class="t16-split rise">
          <div class="t16-left">
            <div class="t16-left-top">
              <span class="auto-kicker">01 · Latar Belakang &amp; Kondisi Saat Ini</span>
              <h1 class="auto-title" style="font-size:48px">Kenapa Ide Ini Dipilih?</h1>
            </div>
            <div class="t16-left-white">
              <div>
                <span class="eyebrow" style="color:#6C7A89">Tekanan Perjalanan Kota</span>
                <p style="margin:6px 0 0;font-size:20px;font-weight:300;line-height:1.46;color:#1e293b">Mobilitas harian Surabaya terus meningkat, sehingga angkutan umum massal menjadi keharusan agar jalan kota tidak habis oleh kendaraan pribadi.</p>
              </div>
              <div style="border-top:1px solid #cbd5e1;padding-top:16px">
                <span class="eyebrow" style="color:#6C7A89">Tantangan Iklim Panas Surabaya</span>
                <p style="margin:6px 0 0;font-size:20px;font-weight:300;line-height:1.46;color:#1e293b">Cuaca panas tropis membuat halte &amp; trotoar wajib memiliki atap peneduh, pepohonan, serta desain pendinginan &amp; perawatan panel surya agar awet.</p>
              </div>
              <div style="font-family:var(--font-display);font-size:18px;color:#6C7A89;letter-spacing:0.08em">© SURABAYA 2026</div>
            </div>
          </div>

          <div class="t16-right-photo">
            <img src="./assets/bus/bus-station.jpg" alt="Halte bus modern teduh dan jalur pedestrian Surabaya" />
            <div style="position:absolute;top:118px;left:44px;right:56px;background:#ffffff;color:#000000;padding:28px 34px;box-shadow:0 20px 50px rgba(0,0,0,0.45)">
              <span class="eyebrow" style="color:#2563eb">Kondisi Surabaya Saat Ini</span>
              <h3 class="oswald" style="margin:6px 0 8px;font-size:32px;color:#000000">Tidak Mulai dari Nol — Menguatkan Layanan Eksisting</h3>
              <p style="margin:0;font-size:19.5px;font-weight:300;line-height:1.45;color:#334155">Surabaya sudah mengoperasikan <b>Suroboyo Bus</b>, <b>Wira-Wiri</b>, <b>Trans Semanggi</b>, aplikasi <b>Gobis</b>, dan <b>SITS</b>. Ide ini mengintegrasikan dan meningkatkan kecepatan serta akses layanan yang sudah berjalan (verifikasi ke Dishub).</p>
            </div>
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 03: Masalah Transportasi di Surabaya Saat Ini ---------- */
  const masalahSlide = {
    id: 'masalah',
    chapter: CH.konteks,
    title: 'Masalah di Surabaya Saat Ini',
    notes: `
      <p>Paparkan tujuh masalah utama yang membuat warga masih memilih motor atau mobil pribadi daripada naik angkutan umum di Surabaya.</p>`,
    mount(container) {
      container.innerHTML = `
        ${plateHtml({
          tag: '01 · Permasalahan Utama',
          title: 'Masalah Transportasi di Surabaya Saat Ini',
          sub: 'Tujuh kendala utama yang mendorong ketergantungan warga pada kendaraan pribadi',
          num: '03'
        })}
        <div class="stage-body" style="justify-content:center;gap:24px">
          <div class="rise">
            <img class="table-fig" src="./assets/tables/tabel-permasalahan.png" alt="Tabel tujuh permasalahan utama transportasi publik dan dampaknya" style="max-height:460px" />
          </div>
          <div class="note-bar rise">
            <b>Inti Persoalan:</b> Bukan sekadar kurang jumlah bus—melainkan bus masih terjebak macet, akses jalan kaki dari rumah belum nyaman, dan antarangkutan belum tersambung mulus.
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 04: Konsep Ide Utama (1 Slide Utuh — Template Slide 3 Catalog) ---------- */
  const konsepIdeSlide = {
    id: 'konsep-ide',
    chapter: CH.konsep,
    title: 'Konsep Ide: Surabaya Solar BRT',
    notes: `
      <p>Jelaskan dalam 1 slide bahwa ide ini menyatukan <b>5 komponen inti</b>: Bus cepat jalur khusus, angkutan penghubung listrik, depo tenaga surya, trotoar teduh ramah disabilitas, dan platform digital terintegrasi.</p>`,
    mount(container) {
      const SUBS = [
        ['01 · ELECTRIC BRT', './assets/bus/bus-hero.jpg', 'Bus listrik berkapasitas besar di lajur khusus/prioritas lampu simpang agar tepat jadwal.'],
        ['02 · FEEDER PENGHUBUNG', './assets/bus/bus-feeder.jpg', 'Angkutan kecil listrik menjemput warga dari permukiman, kampus, pasar, & RS ke halte utama.'],
        ['03 · SOLAR MOBILITY HUB', './assets/bus/bus-solar-depot.jpg', 'Depo & terminal beratap panel surya, baterai penyimpan (BESS), charger, & PLN sebagai backup.'],
        ['04 · TROTOAR TEDUH & INKLUSIF', './assets/bus/bus-station.jpg', 'Jalur pejalan kaki bersambung dengan kanopi, pepohonan, bidang landai kursi roda, & jalur tunanetra.'],
        ['05 · SMART MOBILITY PLATFORM', './assets/bus/bus-interior.jpg', 'Pantauan GPS armada, estimasi kedatangan real-time (ETA), tiket terpadu, & kendali beban listrik.']
      ];
      container.innerHTML = `
        <div class="auto-corner-num" aria-hidden="true">04</div>
        <div class="t3-grid rise">
          <div class="t3-hero-box">
            <img src="./assets/bus/bus-corridor.jpg" alt="Koridor Bus Rapid Transit Surabaya" />
            <div class="t3-year-tag">KONSEP IDE · 1 JARINGAN</div>
            <div class="t3-caption-card">
              <span class="eyebrow" style="font-size:15px">02 · Konsep Ide Utama</span>
              <h2 class="oswald" style="margin:4px 0 6px;font-size:32px;color:#ffffff">SATU RANGKAIAN PERJALANAN</h2>
              <p style="margin:0;font-size:17.5px;font-weight:300;color:var(--dim);line-height:1.4">Bukan hanya ganti bus listrik—melainkan menyambungkan seluruh perjalanan warga dari pintu rumah hingga tujuan akhir secara cepat, sejuk, dan terjangkau.</p>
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
    }
  };

  window.MBGDeck.slides.push(coverSlide, latarBelakangSlide, masalahSlide, konsepIdeSlide);
})();
