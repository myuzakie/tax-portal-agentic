// Annual income tax from A1 slips. Pure functions, no DOM; tested in test/tax.test.mjs.
// Upper limit of each bracket and its rate in percent.
const BRACKETS = [[60e6, 5], [250e6, 15], [500e6, 25], [5e9, 30], [Infinity, 35]];

// Taxable income is rounded down to whole thousands.
export const taxableIncome = (neto, ptkp) => Math.floor(Math.max(0, neto - ptkp) / 1000) * 1000;

export function progressiveTax(pkp) {
  let tax = 0;
  let floor = 0;
  for (const [limit, rate] of BRACKETS) {
    tax += Math.max(0, Math.min(pkp, limit) - floor) * rate / 100;
    floor = limit;
  }
  return Math.round(tax);
}

// Combines every slip of one person in one year; PTKP counts once.
export function annualTax(slips) {
  const sum = (key) => slips.reduce((total, slip) => total + slip[key], 0);
  const neto = sum('neto');
  const ptkp = Math.max(...slips.map((slip) => slip.ptkp));
  const pkp = taxableIncome(neto, ptkp);
  const terutang = progressiveTax(pkp);
  const dipotong = sum('pph21_dipotong');
  // selisih > 0: underpaid, < 0: overpaid.
  return { bruto: sum('bruto'), biayaJabatan: sum('biaya_jabatan'), neto, ptkp, pkp, terutang, dipotong, selisih: terutang - dipotong };
}
