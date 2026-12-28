import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { annualTax, progressiveTax, taxableIncome } from '../src/agent/tax.js';

const load = (name) => JSON.parse(readFileSync(new URL(`../src/data/${name}.json`, import.meta.url)));
const lama = load('a1-kantor-lama');
const baru = load('a1-kantor-baru');

test('progressive brackets', () => {
  assert.equal(progressiveTax(0), 0);
  assert.equal(progressiveTax(60e6), 3e6);
  assert.equal(progressiveTax(250e6), 31.5e6);
  assert.equal(progressiveTax(500e6), 94e6);
  assert.equal(progressiveTax(5e9), 1444e6);
  assert.equal(progressiveTax(6e9), 1794e6);
});

test('taxable income is never negative and rounds down to thousands', () => {
  assert.equal(taxableIncome(50e6, 54e6), 0);
  assert.equal(taxableIncome(54001999, 54e6), 1000);
});

test('sample slips are internally consistent', () => {
  for (const slip of [lama, baru]) {
    // Both slips cover six months; biaya jabatan is capped per month.
    assert.equal(slip.biaya_jabatan, Math.min(slip.bruto * 5 / 100, 6 * 500000));
    assert.equal(slip.neto, slip.bruto - slip.biaya_jabatan);
    assert.equal(slip.pkp, taxableIncome(slip.neto + slip.neto_masa_sebelumnya, slip.ptkp));
    assert.equal(slip.pph21_terutang, progressiveTax(slip.pkp));
    assert.equal(slip.pph21_dipotong, slip.pph21_terutang);
  }
});

test('two slips that both use PTKP end up underpaid', () => {
  const result = annualTax([lama, baru]);
  assert.equal(result.bruto, 162e6);
  assert.equal(result.pkp, 102e6);
  assert.equal(result.terutang, 9300000);
  assert.equal(result.dipotong, 2400000);
  assert.equal(result.selisih, 6900000);
});

test('nothing is due when the new employer counts the previous net income', () => {
  const withheld = progressiveTax(taxableIncome(baru.neto + lama.neto, baru.ptkp)) - lama.pph21_dipotong;
  assert.equal(annualTax([lama, { ...baru, pph21_dipotong: withheld }]).selisih, 0);
});
