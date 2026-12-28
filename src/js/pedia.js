// All content is fictional demo text, not official tax guidance.
const articles = {
  'lapor-spt-orang-pribadi': {
    title: 'Lapor SPT Tahunan orang pribadi', views: 2040, important: true,
    question: 'Bagaimana cara melaporkan SPT Tahunan di PajakKu Demo?',
    intro: 'Ikuti langkah berikut. Semua data di demo ini rekaan, jadi jangan masukkan data asli.',
    prepare: ['Bukti potong A1 contoh dari setiap tempat kerja', 'Daftar harta dan utang rekaan', 'Data tanggungan rekaan'],
    steps: [
      ['Masuk ke dasbor', 'Gunakan akun contoh yang sudah terisi di halaman masuk.'],
      ['Buka menu SPT', 'Pilih Buat SPT Tahunan, lalu tahun pajak contoh.'],
      ['Periksa bukti potong', 'Cocokkan penghasilan dan pajak yang sudah dipotong.'],
      ['Tinjau ringkasan', 'Lihat hasilnya: nihil, kurang bayar, atau lebih bayar.'],
    ],
    table: [['Penghasilan neto', 'Diambil dari bukti potong contoh'], ['PPh terutang', 'Dihitung oleh sistem demo'], ['Kredit pajak', 'Pajak yang sudah dipotong pemberi kerja'], ['Kurang/lebih bayar', 'Selisih PPh terutang dan kredit pajak']],
  },
  'dua-bukti-potong': {
    title: 'Pindah kerja: menggabungkan dua bukti potong A1', views: 1610, important: true,
    question: 'Saya pindah kerja di tahun berjalan. Apa yang perlu disiapkan?',
    intro: 'Siapkan bukti potong A1 dari kantor lama dan kantor baru, lalu gabungkan sebelum mengisi SPT.',
    prepare: ['Bukti potong A1 kantor lama', 'Bukti potong A1 kantor baru'],
    steps: [['Minta dokumen', 'Hubungi HR rekaan di kedua kantor.'], ['Gabungkan angka', 'Jumlahkan penghasilan dan pajak yang dipotong.'], ['Periksa hasil', 'Selisih bisa membuat status menjadi kurang bayar.']],
  },
  'mengenal-bukti-potong': { title: 'Mengenal bukti potong A1', views: 980, important: true },
  'unduh-bukti-penerimaan': { title: 'Mengunduh bukti penerimaan SPT', views: 760 },
  'buat-kode-billing': { title: 'Membuat kode billing contoh', views: 640, important: true },
  'riwayat-pembayaran': { title: 'Melihat riwayat pembayaran', views: 420 },
  'daftar-akun-demo': { title: 'Mengenal akun demo', views: 530 },
  'ubah-data-profil': { title: 'Mengubah data profil contoh', views: 310 },
  'tanya-asisten': { title: 'Bertanya ke Asisten Pajak', views: 890 },
  'keamanan-akun': { title: 'Menjaga keamanan akun', views: 450, important: true },
  'dokumen-saya': { title: 'Menemukan dokumen di Portal Saya', views: 270 },
};

const menu = [
  ['Registrasi', ['daftar-akun-demo', 'ubah-data-profil']],
  ['Pelaporan SPT', [['Bukti Potong', ['mengenal-bukti-potong', 'dua-bukti-potong']], ['SPT', ['lapor-spt-orang-pribadi', 'unduh-bukti-penerimaan']]]],
  ['Pembayaran', ['buat-kode-billing', 'riwayat-pembayaran']],
  ['Layanan Perpajakan', ['tanya-asisten']],
  ['Lain-lain', ['keamanan-akun']],
  ['Berkas Digital', ['dokumen-saya']],
];

const main = document.querySelector('main');
const side = document.querySelector('aside nav');
const search = document.querySelector('.search input');

const group = ([label, items]) => `<details><summary class="small">${label}</summary>${items.map((item) =>
  Array.isArray(item) ? group(item) : `<a class="muted" href="#artikel/${item}">${articles[item].title}</a>`).join('')}</details>`;
side.innerHTML = menu.map(group).join('');

const cards = (entries, note) => `<div class="cards">${entries.map(([slug, a]) =>
  `<a class="card" href="#artikel/${slug}"><strong class="large">${a.title} ›</strong><span class="muted">${note(a)}</span></a>`).join('')}</div>`;
const notice = '<p class="notice muted">ⓘ Isi laman ini contoh rekaan untuk demo, bukan ketentuan perpajakan resmi.</p>';

function home() {
  const all = Object.entries(articles);
  return `<h1 class="h3">Hai, selamat datang di PajakuPedia</h1>
    <p class="muted">Temukan panduan demo lewat menu di samping atau kolom pencarian di atas.</p>
    <h2 class="large">Informasi yang perlu diketahui</h2>${cards(all.filter(([, a]) => a.important), () => '☆ Penting')}
    <h2 class="large">Topik populer</h2>${cards(all.toSorted((a, b) => b[1].views - a[1].views).slice(0, 6), (a) => `${a.views.toLocaleString('id-ID')} dilihat (contoh)`)}
    ${notice}`;
}

function article(a) {
  const body = a.steps ? `
    <p class="small">T: ${a.question}</p>
    <p class="p">J: ${a.intro}</p>
    <h2 class="large">Yang perlu disiapkan</h2>
    <ul class="list">${a.prepare.map((item) => `<li>${item}</li>`).join('')}</ul>
    <h2 class="large">Langkah-langkah</h2>
    ${a.steps.map(([title, text], i) => `<h3 class="small">${i + 1}. ${title}</h3><p class="p">${text}</p>`).join('')}
    ${a.table ? `<div class="table-wrap"><table class="table muted"><thead><tr><th scope="col">Isian</th><th scope="col">Keterangan</th></tr></thead>
      <tbody>${a.table.map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('')}</tbody></table></div>` : ''}`
    : '<p class="p">Artikel contoh ini belum ditulis.</p>';
  return `<article>
      <div class="meta"><span class="large">Informasi</span><span class="muted">Diperbarui 28 Desember 2026</span></div>
      <h1 class="h3">${a.title}</h1>${body}
      <div class="help"><p class="h4">Butuh bantuan?</p><p class="muted">Tanya Asisten Pajak di dasbor (segera hadir).</p></div>
    </article>
    <div class="feedback">
      <div><p class="large">Apakah informasi ini membantu?</p><p class="muted" role="status">${a.views.toLocaleString('id-ID')} kali dilihat (contoh).</p></div>
      <div><button type="button">Membantu</button><button type="button">Tidak</button></div>
    </div>
    ${notice}`;
}

function route(scroll) {
  const slug = location.hash.replace('#artikel/', '');
  const found = Object.hasOwn(articles, slug) ? articles[slug] : null;
  main.innerHTML = found ? article(found) : home();
  for (const link of side.querySelectorAll('a')) {
    const current = link.getAttribute('href') === location.hash;
    link.toggleAttribute('aria-current', current);
    if (!current) continue;
    for (let el = link.closest('details'); el; el = el.parentElement.closest('details')) el.open = true;
  }
  if (scroll && found) document.querySelector('.layout').scrollIntoView();
}

document.querySelector('.search').addEventListener('submit', (event) => event.preventDefault());
search.addEventListener('input', () => {
  const term = search.value.trim().toLowerCase();
  if (!term) return route();
  const hits = Object.entries(articles).filter(([, a]) => a.title.toLowerCase().includes(term));
  main.innerHTML = `<h1 class="h3">Hasil pencarian</h1>${hits.length ? cards(hits, () => 'Artikel') : '<p class="muted">Tidak ada artikel yang cocok.</p>'}`;
});
// Feedback stays in the page; nothing is sent anywhere.
main.addEventListener('click', (event) => {
  if (event.target.closest('.feedback button')) main.querySelector('[role="status"]').textContent = 'Terima kasih atas masukannya.';
});
addEventListener('hashchange', () => { search.value = ''; route(true); });
route();
