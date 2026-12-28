# AGENTS.md — tax-portal-agentic

Aturan untuk agen yang bekerja di repo ini.

## Wajib: portal rekaan, bukan tiruan situs pemerintah

- Nama produk **PajakKu Demo**, dengan logo dan warna sendiri.
- **Dilarang** meniru Coretax, DJP, atau situs pemerintah mana pun: tanpa logo, merek, nama layanan, domain (`*.go.id`, `pajak.go.id`), tata letak, atau warna resmi mereka.
- Label **"Demo hackathon, bukan situs DJP"** wajib tampil di README dan di setiap halaman (header atau banner yang selalu terlihat).
- Form tidak boleh meminta data pribadi asli (NIK, NPWP, password, OTP, rekening). Isi contoh dan data uji selalu rekaan; tidak ada form login.
- Tidak ada pengiriman data ke pihak ketiga selain penyedia LLM yang dipilih pengunjung dan situs HR rekaan di `allowed_peers`.

## Teknis

- Statis murni: HTML/CSS/JS (ES modules), tanpa backend, tanpa build kecuali benar-benar perlu (Vite vanilla).
- Ikuti spesifikasi MVP Profile 0.3 (HTTPS, CORS, JavaScript modules, JSON Schema, `agent-manifest.json`); MCP opsional.
- Aksi situs lewat `agent/site-actions.js`. Agent memanggil agent HR lewat URL jaringan partner; situs HR hanya menerima peer di `allowed_peers`.
- API key LLM milik pengunjung, disimpan hanya di browser. Jangan commit key, token, atau `.env`.
- Karya asli: aset dan kode buatan sendiri, atau berlisensi bebas dengan lisensi dicatat.

## Struktur `src/`

- HTML di akar `src/` (`index.html` login, `dashboard.html`, `pedia.html`).
- `css/` satu file per halaman + `typography.css`; `js/` satu ES module per halaman. Tanpa `<style>`/`<script>` inline.
- `assets/images/` (poster di `posters/`), `assets/fonts/` beserta lisensinya.
- JS berupa ES module: buka lewat server (`npx wrangler dev`), bukan `file://`.

## Alur dan konteks

- Cerita dan alur: `context/README.md`. Konteks pajak diisi pemilik dari sumber resmi (URL + tanggal cek).
- Commit memakai email noreply GitHub pemilik repo. Push biasa, tanpa force.

## Typography

- Sumber tunggal: `src/css/typography.css`. Halaman memuatnya lewat `<link>` dan memakai kelasnya; jangan menulis `font-size`, `font-weight`, `line-height`, atau `letter-spacing` baru di halaman.
- Font: Plus Jakarta Sans lokal (`src/assets/fonts/`, SIL OFL). Tanpa Tailwind/React; skala ini terjemahan CSS dari shadcn-typography.

| Kelas | Dipakai untuk | Nilai |
|---|---|---|
| `.h1` | judul utama, satu per halaman | 36/40px, 800, tight, balance |
| `.h2` | judul bagian (bergaris bawah) | 30/36px, 600, tight |
| `.h3` | judul kartu besar | 24/32px, 600, tight |
| `.h4` | judul kartu kecil | 20/28px, 600, tight |
| `.p` | paragraf isi | leading 28px, jarak atas 24px |
| `.lead` | pengantar halaman/bagian | 20/28px, warna muted |
| `.large` | judul tab, judul kolom | 18/28px, 600 |
| `.small` | label, menu, judul item | 14px, leading 1, 500 |
| `.muted` | deskripsi, catatan | 14/20px, warna muted |
| `.code`, `.pre` | kode, tombol pintas | 14px mono, 600 |
| `.list`, `.quote`, `.table` (+ `.table-wrap`) | daftar, kutipan, tabel | lihat CSS |

- Pilih tag HTML sesuai struktur dokumen; kelas hanya mengatur tampilan (mis. `<h2 class="large">`).
- Pengecualian: glyph ikon.
- `index.html` belum memakai skala ini.
