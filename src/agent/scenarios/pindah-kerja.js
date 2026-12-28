// Fixed scripts without an LLM. Every number comes from the A1 JSON or tax.js.
import { rupiah } from '../dom.js';
import { annualTax } from '../tax.js';

const READING_TIME = 3000;
const step = (aksi, argumen) => ({ aksi, argumen });
const explain = (target, teks) => [step('showCard', { target, teks }), step('wait', { ms: READING_TIME })];
const fill = (id, nilai) => step('fillField', { id, nilai });
// A label on the first step opens a group in the panel; the steps after it belong to that group.
const group = (label, [first, ...rest]) => [{ ...first, label }, ...rest];

const slipText = (slip) => `${slip.pemberi_kerja}, ${slip.masa_perolehan.awal} – ${slip.masa_perolehan.akhir}: bruto ${rupiah(slip.bruto)}, PPh 21 dipotong ${rupiah(slip.pph21_dipotong)}.`;

function checkSlips({ lama, baru }) {
  const previous = baru.neto_masa_sebelumnya === 0
    ? `Neto masa sebelumnya kosong: penghasilan dari ${lama.pemberi_kerja} belum ikut dihitung.`
    : `Neto masa sebelumnya sudah diisi ${rupiah(baru.neto_masa_sebelumnya)}.`;
  return [
    ...group('Ambil A1 kantor lama', [
      step('navigate', { halaman: 'dokumen-saya' }),
      step('highlight', { target: 'dok-a1-lama' }),
      ...explain('a1-lama', `${slipText(lama)} PTKP ${rupiah(lama.ptkp)} sudah dipakai di sini.`),
    ]),
    ...group('Ambil A1 kantor baru', [
      step('highlight', { target: 'dok-a1-baru' }),
      ...explain('a1-baru', `${slipText(baru)} ${previous}`),
    ]),
  ];
}

function fillReturn({ lama, baru }, total) {
  return [
    ...group('Isi SPT 1770 S', [
      step('navigate', { halaman: 'spt-1770s' }),
      ...explain('form-spt', 'Dua A1 digabung menjadi satu SPT. PTKP hanya boleh dikurangkan sekali setahun.'),
      fill('spt-bruto', total.bruto),
      fill('spt-biaya-jabatan', total.biayaJabatan),
      fill('spt-neto', total.neto),
      fill('spt-ptkp', total.ptkp),
      fill('spt-pkp', total.pkp),
    ]),
    ...group('Hitung selisih', [
      fill('spt-terutang', total.terutang),
      fill('spt-dipotong-lama', lama.pph21_dipotong),
      fill('spt-dipotong-baru', baru.pph21_dipotong),
      fill('spt-selisih', total.selisih),
    ]),
  ];
}

function summarize({ baru }, total) {
  const status = total.selisih > 0 ? 'Kurang bayar' : total.selisih < 0 ? 'Lebih bayar' : 'Nihil';
  const selisih = rupiah(Math.abs(total.selisih));
  return {
    judul: `${status} ${selisih}`,
    baris: [
      ['Total bruto setahun', rupiah(total.bruto)],
      ['PPh 21 terutang setahun', rupiah(total.terutang)],
      ['Sudah dipotong dua kantor', rupiah(total.dipotong)],
      [status, selisih],
    ],
    alasan: total.selisih > 0 && baru.neto_masa_sebelumnya === 0
      ? `PTKP ${rupiah(total.ptkp)} dihitung di dua kantor karena neto masa sebelumnya di A1 ${baru.pemberi_kerja} tidak diisi, jadi potongan sepanjang tahun terlalu kecil.`
      : 'Ini selisih antara PPh 21 terutang setahun dan total yang sudah dipotong dua kantor.',
  };
}

// Keyed by slash command.
export function buildScenarios(data) {
  const total = annualTax([data.lama, data.baru]);
  const ringkasan = summarize(data, total);
  return {
    '/pindah-kerja': { langkah: [...checkSlips(data), ...fillReturn(data, total)], ringkasan },
    '/cek-a1': { langkah: checkSlips(data) },
    '/hitung-spt': { langkah: fillReturn(data, total), ringkasan },
  };
}
