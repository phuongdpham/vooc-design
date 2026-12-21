import { describe, expect, it } from 'vitest';
import {
  createCollator,
  foldVietnamese,
  formatCurrency,
  formatDate,
  formatNumber,
  normalizeNFC,
  truncateGraphemes,
} from './i18n.js';

describe('Vietnamese & English i18n utilities', () => {
  it('normalizes NFD combining sequences to NFC', () => {
    const nfd = 'Ti\u0065\u0302\u0301ng Vi\u0065\u0323\u0302t';
    const nfc = normalizeNFC(nfd);
    expect(nfc).toBe('Tiếng Việt');
    expect(nfc.length).toBeLessThan(nfd.length);
  });

  it('folds Vietnamese diacritics and đ/Đ for accent-insensitive search', () => {
    expect(foldVietnamese('Quản lý hệ thống Đồng bộ')).toBe('quan ly he thong dong bo');
    expect(foldVietnamese('ĐĂNG KÝ NGAY')).toBe('dang ky ngay');
  });

  it('truncates strings safely on grapheme boundaries', () => {
    const input = 'Cập nhật dữ liệu hệ thống';
    const out = truncateGraphemes(input, 9);
    expect(out).toBe('Cập nhật…');
    expect(out).toBe(out.normalize('NFC'));
  });

  it('sorts Vietnamese words in proper vi-VN collation order', () => {
    const collator = createCollator('vi');
    const sorted = ['Đà Nẵng', 'An Giang', 'Dũng', 'Ân Thi', 'Ăn'].sort(collator.compare);
    expect(sorted.indexOf('An Giang')).toBeLessThan(sorted.indexOf('Ăn'));
    expect(sorted.indexOf('Ăn')).toBeLessThan(sorted.indexOf('Ân Thi'));
    expect(sorted.indexOf('Dũng')).toBeLessThan(sorted.indexOf('Đà Nẵng'));
  });

  it('formats numbers, currencies, and dates per locale', () => {
    expect(formatNumber(12345.6, 'en')).toBe('12,345.6');
    expect(formatNumber(12345.6, 'vi')).toBe('12.345,6');

    expect(formatCurrency(125000, 'vi')).toContain('125.000');
    expect(formatCurrency(12.5, 'en')).toBe('$12.50');

    const date = new Date(2026, 11, 21); // Dec 21, 2026
    expect(formatDate(date, 'en')).toBe('12/21/2026');
    expect(formatDate(date, 'vi')).toBe('21/12/2026');
  });
});
