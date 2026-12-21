import { useMemo, useState } from 'react';
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from '@phuongdpham/vooc-icons';
import { cn } from '../../lib/cn.js';
import { localeToBcp47 } from '../../lib/i18n.js';
import { useLocale } from '../../providers/LocaleProvider.js';
import { useFieldContext } from './Field.js';

export interface DatePickerProps {
  id?: string;
  value?: Date | null;
  onChange?: (date: Date) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export function DatePicker({
  id,
  value = null,
  onChange,
  placeholder,
  disabled,
  className,
}: DatePickerProps) {
  const { locale, t, formatDate } = useLocale();
  const field = useFieldContext();
  const resolvedId = id ?? field?.id;
  const bcp47 = localeToBcp47(locale);
  const [open, setOpen] = useState(false);
  const [viewDate, setViewDate] = useState<Date>(() => value ?? new Date());

  const monthTitle = useMemo(
    () => new Intl.DateTimeFormat(bcp47, { month: 'long', year: 'numeric' }).format(viewDate),
    [bcp47, viewDate]
  );

  // Build localized short weekday headers starting Monday (ISO / Vietnam standard) or Sunday (en-US).
  const startOnMonday = locale === 'vi';
  const weekdays = useMemo(() => {
    const fmt = new Intl.DateTimeFormat(bcp47, { weekday: 'short' });
    // Jan 5, 2025 is a Sunday; Jan 6, 2025 is a Monday.
    const baseDay = startOnMonday ? 6 : 5;
    return Array.from({ length: 7 }, (_, i) => fmt.format(new Date(2025, 0, baseDay + i)));
  }, [bcp47, startOnMonday]);

  const calendarDays = useMemo(() => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const first = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const offset = startOnMonday ? (first.getDay() + 6) % 7 : first.getDay();
    const cells: Array<Date | null> = Array.from({ length: offset }, () => null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));
    return cells;
  }, [viewDate, startOnMonday]);

  const isSameDay = (a: Date | null, b: Date) =>
    Boolean(
      a &&
        a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate()
    );

  return (
    <div className={cn('relative inline-block w-full', className)}>
      <button
        id={resolvedId}
        type="button"
        disabled={disabled}
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((o) => !o)}
        className={cn(
          'vooc-control-focus flex min-h-[40px] w-full cursor-pointer items-center justify-between gap-2 rounded-md border border-border-default bg-surface-raised px-3 py-2 text-sm leading-[1.4] shadow-sm hover:border-border-strong',
          disabled && 'pointer-events-none opacity-55'
        )}
      >
        <span className={cn('vooc-tabular', value ? 'text-text-primary' : 'text-text-muted')}>
          {value ? formatDate(value) : (placeholder ?? t('datePlaceholder'))}
        </span>
        <CalendarIcon size={16} className="shrink-0 text-text-muted" />
      </button>

      {open ? (
        <div
          role="dialog"
          aria-label={monthTitle}
          className="absolute left-0 top-[calc(100%+6px)] z-50 w-72 rounded-lg border border-border-subtle bg-surface-overlay p-3 shadow-lg"
        >
          <div className="mb-2 flex items-center justify-between">
            <button
              type="button"
              aria-label={t('previous')}
              onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1))}
              className="flex size-8 cursor-pointer items-center justify-center rounded-md text-text-secondary hover:bg-surface-interactive hover:text-text-primary"
            >
              <ChevronLeftIcon size={16} />
            </button>
            <span className="font-heading text-sm font-semibold capitalize text-text-primary">
              {monthTitle}
            </span>
            <button
              type="button"
              aria-label={t('next')}
              onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1))}
              className="flex size-8 cursor-pointer items-center justify-center rounded-md text-text-secondary hover:bg-surface-interactive hover:text-text-primary"
            >
              <ChevronRightIcon size={16} />
            </button>
          </div>

          <div className="mb-1 grid grid-cols-7 text-center text-xs font-medium text-text-muted">
            {weekdays.map((wd) => (
              <div key={wd} className="py-1">
                {wd}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-0.5">
            {calendarDays.map((day, idx) =>
              day ? (
                <button
                  key={day.toISOString()}
                  type="button"
                  onClick={() => {
                    onChange?.(day);
                    setOpen(false);
                  }}
                  className={cn(
                    'vooc-tabular flex size-8 cursor-pointer items-center justify-center rounded-md text-sm transition-colors',
                    isSameDay(value, day)
                      ? 'bg-action-primary-bg font-semibold text-action-primary-fg'
                      : isSameDay(new Date(), day)
                        ? 'bg-action-primary-soft-bg font-medium text-action-primary-soft-fg'
                        : 'text-text-primary hover:bg-surface-interactive'
                  )}
                >
                  {day.getDate()}
                </button>
              ) : (
                <div key={`empty-${idx}`} />
              )
            )}
          </div>

          <div className="mt-2 flex justify-end border-t border-border-subtle pt-2">
            <button
              type="button"
              onClick={() => {
                const now = new Date();
                setViewDate(now);
                onChange?.(now);
                setOpen(false);
              }}
              className="cursor-pointer rounded-sm px-2 py-1 text-xs font-medium text-text-accent hover:bg-action-primary-soft-bg"
            >
              {t('today')}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export interface DateRange {
  start: Date | null;
  end: Date | null;
}

export interface DateRangePickerProps {
  value: DateRange;
  onChange: (range: DateRange) => void;
  className?: string;
}

export function DateRangePicker({ value, onChange, className }: DateRangePickerProps) {
  const { locale } = useLocale();
  const isVi = locale === 'vi';
  return (
    <div className={cn('grid grid-cols-1 gap-2 sm:grid-cols-2', className)}>
      <DatePicker
        value={value.start}
        placeholder={isVi ? 'Từ ngày' : 'Start date'}
        onChange={(start) => {
          const end = value.end && value.end < start ? start : value.end;
          onChange({ start, end });
        }}
      />
      <DatePicker
        value={value.end}
        placeholder={isVi ? 'Đến ngày' : 'End date'}
        onChange={(end) => {
          const start = value.start && end < value.start ? end : value.start;
          onChange({ start, end });
        }}
      />
    </div>
  );
}
