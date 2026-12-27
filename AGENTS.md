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

## Alur dan konteks

- Cerita dan alur: `context/README.md`. Konteks pajak diisi pemilik dari sumber resmi (URL + tanggal cek).
- Commit memakai email noreply GitHub pemilik repo. Push biasa, tanpa force.
