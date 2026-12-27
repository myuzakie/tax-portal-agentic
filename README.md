# PajakKu Demo — tax-portal-agentic

> **Demo hackathon, bukan situs DJP.** Portal pajak rekaan untuk Open Agentic Web Challenge (Cognizant). Tidak terhubung ke sistem pajak mana pun; semua data rekaan.

Portal pajak rekaan dengan alur mirip SPT 1770 S: form di kiri, **panel asisten** (agent pajak) di kanan. Agent pajak meminta bukti potong A1 ke situs HR rekaan (`hr-agentic-template`, dua deploy: kantor lama dan kantor baru), menggabungkannya, lalu menampilkan kartu ringkasan (nihil / kurang bayar / lebih bayar).

## Status

Kerangka saja (27 Des 2026). Belum ada kode fitur.

## Struktur

| Folder | Isi |
|---|---|
| `context/` | konteks pajak untuk agent (A1, SPT 1770 S, PPh 21, pindah kerja) |
| `agent/` | jaringan agent: `agent-manifest.json`, file jaringan `.json`, `site-actions.js` (MVP Profile 0.3) |
| `src/` | situs statis: HTML/CSS/JS tanpa build |

## Stack dan deploy

- Statis murni (HTML/CSS/JS, ES modules), tanpa backend. Vite vanilla hanya bila perlu.
- LLM memakai API key milik pengunjung, diisi di halaman pengaturan; tidak pernah disimpan di repo.
- Deploy: Cloudflare Workers static assets (`wrangler.jsonc`, aset dari `src/`), 1 Worker `tax-portal-agentic`, disambungkan ke GitHub oleh pemilik repo. Lokal: `npx wrangler dev`.
- Tenggat lomba: 11 Jan 2027 23:00 WIB.
