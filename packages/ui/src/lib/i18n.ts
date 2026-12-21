export type VoocLocale = 'en' | 'vi';

export const voocMessages = {
  en: {
    close: 'Close',
    cancel: 'Cancel',
    confirm: 'Confirm',
    save: 'Save',
    searchPlaceholder: 'Search...',
    selectPlaceholder: 'Select an option...',
    noResults: 'No matching results',
    emptyTitle: 'Nothing here yet',
    emptyDescription: 'Items you create will appear here.',
    loading: 'Loading...',
    optional: 'Optional',
    required: 'Required',
    previous: 'Previous',
    next: 'Next',
    pageOf: 'Page {page} of {total}',
    themeLight: 'Light',
    themeDark: 'Dark',
    themeSystem: 'System',
    switchTheme: 'Switch theme',
    switchLanguage: 'Switch language',
    commandPlaceholder: 'Type a command or search...',
    commandEmpty: 'No commands found.',
    dropFilesTitle: 'Drop files here or click to upload',
    dropFilesHint: 'Supports up to {maxMb} MB per file',
    removeFile: 'Remove file',
    datePlaceholder: 'Select a date',
    today: 'Today',
    sortAscending: 'Sorted ascending',
    sortDescending: 'Sorted descending',
  },
  vi: {
    close: 'Đóng',
    cancel: 'Hủy',
    confirm: 'Xác nhận',
    save: 'Lưu thay đổi',
    searchPlaceholder: 'Tìm kiếm...',
    selectPlaceholder: 'Chọn một mục...',
    noResults: 'Không tìm thấy kết quả phù hợp',
    emptyTitle: 'Chưa có dữ liệu',
    emptyDescription: 'Các mục bạn tạo mới sẽ hiển thị tại đây.',
    loading: 'Đang tải...',
    optional: 'Tùy chọn',
    required: 'Bắt buộc',
    previous: 'Trước',
    next: 'Tiếp',
    pageOf: 'Trang {page} / {total}',
    themeLight: 'Sáng',
    themeDark: 'Tối',
    themeSystem: 'Hệ thống',
    switchTheme: 'Đổi giao diện sáng/tối',
    switchLanguage: 'Đổi ngôn ngữ',
    commandPlaceholder: 'Nhập lệnh hoặc tìm kiếm...',
    commandEmpty: 'Không tìm thấy lệnh phù hợp.',
    dropFilesTitle: 'Kéo thả tệp vào đây hoặc nhấn để tải lên',
    dropFilesHint: 'Hỗ trợ tối đa {maxMb} MB mỗi tệp',
    removeFile: 'Xóa tệp',
    datePlaceholder: 'Chọn ngày',
    today: 'Hôm nay',
    sortAscending: 'Sắp xếp tăng dần',
    sortDescending: 'Sắp xếp giảm dần',
  },
} as const;

export type VoocMessageKey = keyof typeof voocMessages.en;

export function interpolateMessage(
  template: string,
  params?: Record<string, string | number>
): string {
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (_, k: string) =>
    params[k] !== undefined ? String(params[k]) : `{${k}}`
  );
}

// Enforce Unicode NFC so precomposed Vietnamese diacritics never split on input or search.
export function normalizeNFC(value: string): string {
  return value.normalize('NFC');
}

// Accent-insensitive folding for Vietnamese search ("quan ly" matches "Quản lý", "dong" matches "Đóng").
export function foldVietnamese(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}

// Grapheme-safe truncation so stacked Vietnamese diacritics are never sliced mid-character.
export function truncateGraphemes(value: string, maxLength: number, ellipsis = '…'): string {
  const normalized = normalizeNFC(value);
  if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
    const segments = Array.from(segmenter.segment(normalized), (s) => s.segment);
    if (segments.length <= maxLength) return normalized;
    return segments.slice(0, Math.max(0, maxLength - 1)).join('') + ellipsis;
  }
  const chars = Array.from(normalized);
  if (chars.length <= maxLength) return normalized;
  return chars.slice(0, Math.max(0, maxLength - 1)).join('') + ellipsis;
}

export function localeToBcp47(locale: VoocLocale): string {
  return locale === 'vi' ? 'vi-VN' : 'en-US';
}

export function createCollator(locale: VoocLocale): Intl.Collator {
  return new Intl.Collator(localeToBcp47(locale), { sensitivity: 'base', numeric: true });
}

export function formatNumber(
  value: number,
  locale: VoocLocale,
  options?: Intl.NumberFormatOptions
): string {
  return new Intl.NumberFormat(localeToBcp47(locale), options).format(value);
}

export function formatCurrency(
  value: number,
  locale: VoocLocale,
  currency?: string
): string {
  const resolvedCurrency = currency ?? (locale === 'vi' ? 'VND' : 'USD');
  const maxFrac = resolvedCurrency === 'VND' ? 0 : 2;
  return new Intl.NumberFormat(localeToBcp47(locale), {
    style: 'currency',
    currency: resolvedCurrency,
    maximumFractionDigits: maxFrac,
  }).format(value);
}

export function formatDate(
  date: Date | number,
  locale: VoocLocale,
  options: Intl.DateTimeFormatOptions = { day: '2-digit', month: '2-digit', year: 'numeric' }
): string {
  return new Intl.DateTimeFormat(localeToBcp47(locale), options).format(date);
}
