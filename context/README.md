# context/ — konteks agent pajak

Dibaca agent pajak sebagai konteks/prompt. **Kerangka saja; diisi pemilik** dari sumber resmi (cantumkan URL + tanggal cek). Tanpa data pribadi asli.

| Topik | File (rencana) | Isi | Status |
|---|---|---|---|
| Bukti potong A1 | `a1.md` | kolom A1, penerbit, masa perolehan (bulan awal–akhir) | belum diisi |
| SPT 1770 S | `spt-1770s.md` | bagian form yang diisi dari A1, urutan pengisian, harta dan utang | belum diisi |
| PPh 21 | `pph21.md` | PTKP, tarif progresif, cara pemberi kerja menghitung potongan | belum diisi |
| Pindah kerja | `pindah-kerja.md` | kenapa dua A1 bisa kurang bayar, contoh angka | belum diisi |

## Cerita demo: Budi pindah kerja

1. Budi (rekaan) mengetik "bantu lapor SPT" di PajakKu Demo.
2. Agent pajak meminta A1 ke agent HR kantor baru; A1 hanya 7 bulan.
3. Agent menanyakan kantor sebelumnya, lalu memanggil agent HR kantor lama untuk A1 kedua.
4. Dua A1 digabung → kurang bayar (PTKP terpakai dua kali, tarif progresif tidak atas penghasilan gabungan). Agent menjelaskan dan menghitung selisih.
5. Kartu ringkasan (nihil / kurang bayar / lebih bayar), Budi mengonfirmasi. Opsional: pengingat harta dan utang.
