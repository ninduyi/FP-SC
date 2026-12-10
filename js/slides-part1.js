/**
 * Cover, Bab 1, & Awal Bab 2 — Slide 01–04 (Tanpa oval pill, teks besar & terpusat, baris 5 anggota di cover)
 */

(function () {
  const { CH, plateHtml } = window.MBGDeck;

  // Isi nama, peran, & path file foto tiap anggota (kosongkan foto untuk menampilkan ikon bawaan)
  const ANGGOTA_TIM = [
    { nama: 'Nama Anggota 1', peran: 'Ketua Tim', foto: '' },
    { nama: 'Nama Anggota 2', peran: 'Anggota', foto: '' },
    { nama: 'Nama Anggota 3', peran: 'Anggota', foto: '' },
    { nama: 'Nama Anggota 4', peran: 'Anggota', foto: '' },
    { nama: 'Nama Anggota 5', peran: 'Anggota', foto: '' }
  ];

  const AVATAR_ICON =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg>';

  /* ---------- Slide 01: Cover Terpusat + 5 Anggota Horizontal ---------- */
  const coverSlide = {
    id: 'cover',
    chapter: CH.cover,
    title: 'Surabaya Solar BRT',
    notes: `
      <p><b>Pembukaan singkat.</b> Perkenalkan anggota kelompok lalu sampaikan konsep utama <b>Surabaya Solar BRT</b>.</p>`,
    mount(container) {
      container.innerHTML = `
        <div class="cover-hero rise">
          <div class="cover-bg">
            <img src="./assets/bus/bus-hero.jpg" alt="Bus listrik cepat Surabaya Solar BRT" />
          </div>
          <div class="cover-inner">
            <h1 class="cover-title">Surabaya <span>Solar BRT</span></h1>
            <p class="cover-sub">Mengintegrasikan bus cepat listrik berjalur khusus, angkutan penghubung, depo tenaga surya, dan trotoar teduh untuk mobilitas Surabaya yang cepat &amp; nyaman.</p>

            <div class="team-row" aria-label="Daftar lima anggota tim">
              ${ANGGOTA_TIM.map(
                (m) => `
                <div class="team-member">
                  <div class="team-avatar">
                    ${m.foto ? `<img src="${m.foto}" alt="${m.nama}" />` : AVATAR_ICON}
                  </div>
                  <div class="team-info">
                    <div class="team-name">${m.nama}</div>
                    <div class="team-role">${m.peran}</div>
                  </div>
                </div>`
              ).join('')}
            </div>
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 02: Latar Belakang & Kondisi Saat Ini ---------- */
  const latarBelakangSlide = {
    id: 'latar-belakang',
    chapter: CH.konteks,
    title: 'Latar Belakang dan Kondisi Saat Ini',
    notes: `
      <p>Jelaskan kenapa ide ini dipilih: Surabaya sudah memiliki Suroboyo Bus, Wira-Wiri, Trans Semanggi, Gobis, dan SITS yang tinggal diintegrasikan dan diperkuat.</p>`,
    mount(container) {
      container.innerHTML = `
        ${plateHtml({
          title: 'Latar Belakang dan Kondisi Saat Ini',
          sub: '<b style="color:var(--sky);font-weight:700">Kenapa Ide Ini Dipilih?</b> — Mobilitas harian terus meningkat sementara fondasi angkutan eksisting siap diperkuat',
          num: '02'
        })}
        <div class="stage-body">
          <div class="bento-2col rise">
            <div class="bento-hero-card">
              <div class="bento-hero-img">
                <img src="./assets/bus/bus-station.jpg" alt="Halte modern teduh Surabaya dengan akses ramah disabilitas" />
              </div>
              <div class="bento-hero-copy">
                <span class="eyebrow" style="color:#2563eb">Kondisi Surabaya Saat Ini</span>
                <h3>Tidak Mulai dari Nol — Menguatkan Layanan Eksisting</h3>
                <p>Surabaya sudah mengoperasikan <b>Suroboyo Bus</b>, <b>Wira-Wiri</b>, <b>Trans Semanggi</b>, aplikasi <b>Gobis</b>, dan <b>SITS</b>. Program ini menyatukan jalur, kecepatan, dan akses layanan yang sudah berjalan.</p>
              </div>
            </div>

            <div class="bento-sub-2">
              <div class="glass-card" style="text-align:center">
                <span class="eyebrow">Tekanan Perjalanan Kota</span>
                <h3 style="margin:8px 0 8px;font-size:25px;color:#ffffff">Pertumbuhan Mobilitas Harian</h3>
                <p style="margin:0;font-size:20px;font-weight:300;line-height:1.48;color:var(--dim)">Aktivitas warga makin padat sehingga angkutan massal yang cepat dan terjadwal menjadi kunci agar jalan tidak penuh oleh kendaraan pribadi.</p>
              </div>
              <div class="glass-card" style="text-align:center">
                <span class="eyebrow">Tantangan Iklim Panas Surabaya</span>
                <h3 style="margin:8px 0 8px;font-size:25px;color:#ffffff">Halte Teduh &amp; Panel Surya Optimal</h3>
                <p style="margin:0;font-size:20px;font-weight:300;line-height:1.48;color:var(--dim)">Cuaca tropis menuntut halte serta trotoar berkanopi teduh, pepohonan, ventilasi nyaman, dan perawatan pendinginan panel surya agar awet.</p>
              </div>
            </div>
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 03: Masalah Transportasi di Surabaya Saat Ini ---------- */
  const masalahSlide = {
    id: 'masalah',
    chapter: CH.konteks,
    title: 'Permasalahan Transportasi di Surabaya',
    notes: `
      <p>Paparkan tujuh kendala utama yang mendorong ketergantungan pada motor dan mobil pribadi.</p>`,
    mount(container) {
      container.innerHTML = `
        ${plateHtml({
          title: 'Permasalahan Transportasi di Surabaya Saat Ini',
          sub: 'Tujuh kendala layanan yang membuat warga masih memilih kendaraan pribadi dibanding angkutan umum',
          num: '03'
        })}
        <div class="stage-body">
          <div class="rise" style="width:100%">
            <img class="table-fig" src="./assets/tables/tabel-permasalahan.png" alt="Tabel tujuh permasalahan utama transportasi publik dan dampaknya" style="max-height:575px" />
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 04: Konsep Ide Utama (Teks Lebih Besar) ---------- */
  const konsepIdeSlide = {
    id: 'konsep-ide',
    chapter: CH.konsep,
    title: 'Konsep Ide Utama',
    notes: `
      <p>Jelaskan dalam 1 slide bahwa Surabaya Solar BRT menyatukan 5 komponen utama dari rumah ke tujuan akhir.</p>`,
    mount(container) {
      const SUBS = [
        ['01', 'Electric BRT', './assets/bus/bus-hero.jpg', 'Bus listrik cepat berjalur khusus & prioritas simpang agar jadwal pasti.'],
        ['02', 'Feeder Penghubung', './assets/bus/bus-feeder.jpg', 'Angkutan listrik kecil menjemput warga dari permukiman, kampus, & RS.'],
        ['03', 'Solar Mobility Hub', './assets/bus/bus-solar-depot.jpg', 'Depo & terminal beratap panel surya, baterai BESS, charger, & PLN.'],
        ['04', 'Trotoar Teduh', './assets/bus/bus-station.jpg', 'Jalur pejalan kaki berkanopi teduh, ramp kursi roda, & jalur tunanetra.'],
        ['05', 'Smart Platform', './assets/bus/bus-interior.jpg', 'GPS armada, waktu tiba real-time (ETA), tiket terpadu, & pantau daya.']
      ];
      container.innerHTML = `
        ${plateHtml({
          title: 'Konsep Ide Utama: Surabaya Solar BRT',
          sub: 'Menyambungkan lima komponen utama menjadi satu rangkaian perjalanan dari pintu rumah hingga tujuan akhir',
          num: '04'
        })}
        <div class="stage-body">
          <div class="concept-5 rise">
            ${SUBS.map(
              ([no, name, img, desc]) => `
              <article class="concept-card">
                <div class="concept-thumb">
                  <img src="${img}" alt="${name}" />
                  <span class="concept-num">${no}</span>
                </div>
                <div class="concept-body">
                  <h3>${name}</h3>
                  <p>${desc}</p>
                </div>
              </article>`
            ).join('')}
          </div>
        </div>`;
    }
  };

  window.MBGDeck.slides.push(coverSlide, latarBelakangSlide, masalahSlide, konsepIdeSlide);
})();
