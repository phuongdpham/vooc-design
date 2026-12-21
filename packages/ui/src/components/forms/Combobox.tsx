import { useId, useMemo, useRef, useState } from 'react';
import { CheckIcon, ChevronsUpDownIcon, SearchIcon, XIcon } from '@phuongdpham/vooc-icons';
import { cn } from '../../lib/cn.js';
import { foldVietnamese } from '../../lib/i18n.js';
import { useLocale } from '../../providers/LocaleProvider.js';
import { useFieldContext } from './Field.js';

export interface ComboboxOption {
  value: string;
  label: string;
  description?: string;
}

export interface ComboboxProps {
  id?: string;
  options: ComboboxOption[];
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  className?: string;
}

// Searchable combobox with Vietnamese accent-insensitive matching ("quan ly" -> "Quản lý").
export function Combobox({
  id,
  options,
  value,
  onValueChange,
  placeholder,
  searchPlaceholder,
  disabled,
  invalid,
  className,
}: ComboboxProps) {
  const { t } = useLocale();
  const field = useFieldContext();
  const resolvedId = id ?? field?.id;
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const selected = options.find((o) => o.value === value);

  const filtered = useMemo(() => {
    const folded = foldVietnamese(query);
    if (!folded) return options;
    return options.filter(
      (opt) =>
        foldVietnamese(opt.label).includes(folded) ||
        (opt.description ? foldVietnamese(opt.description).includes(folded) : false)
    );
  }, [options, query]);

  const selectOption = (opt: ComboboxOption) => {
    onValueChange?.(opt.value);
    setOpen(false);
    setQuery('');
  };

  return (
    <div className={cn('relative w-full', className)}>
      <button
        id={resolvedId}
        type="button"
        role="combobox"
        aria-label={!resolvedId ? (placeholder ?? t('selectPlaceholder')) : undefined}
        aria-expanded={open}
        aria-controls={listId}
        aria-haspopup="listbox"
        aria-invalid={invalid || undefined}
        disabled={disabled}
        onClick={() => {
          setOpen((v) => !v);
          setActiveIndex(0);
          setTimeout(() => inputRef.current?.focus(), 0);
        }}
        className={cn(
          'vooc-control-focus flex min-h-[40px] w-full cursor-pointer items-center justify-between gap-2 rounded-md border bg-surface-raised px-3 py-2 text-left text-sm leading-[1.4] shadow-sm',
          invalid ? 'border-border-danger' : 'border-border-default hover:border-border-strong',
          disabled && 'pointer-events-none opacity-55'
        )}
      >
        <span className={cn('truncate', selected ? 'text-text-primary' : 'text-text-muted')}>
          {selected ? selected.label : (placeholder ?? t('selectPlaceholder'))}
        </span>
        <ChevronsUpDownIcon size={16} className="shrink-0 text-text-muted" />
      </button>

      {open ? (
        <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 rounded-lg border border-border-subtle bg-surface-overlay p-1.5 shadow-lg">
          <div className="mb-1.5 flex items-center gap-2 rounded-md border border-border-subtle bg-surface-sunken px-2.5 py-1.5">
            <SearchIcon size={15} className="shrink-0 text-text-muted" />
            <input
              ref={inputRef}
              value={query}
              placeholder={searchPlaceholder ?? t('searchPlaceholder')}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setOpen(false);
                } else if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  setActiveIndex((i) => Math.min(filtered.length - 1, i + 1));
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault();
                  setActiveIndex((i) => Math.max(0, i - 1));
                } else if (e.key === 'Enter' && filtered[activeIndex]) {
                  e.preventDefault();
                  selectOption(filtered[activeIndex]);
                }
              }}
              className="w-full bg-transparent text-sm leading-[1.4] text-text-primary placeholder:text-text-muted focus:outline-none"
            />
            {query ? (
              <button
                type="button"
                aria-label={t('close')}
                onClick={() => setQuery('')}
                className="cursor-pointer text-text-muted hover:text-text-primary"
              >
                <XIcon size={14} />
              </button>
            ) : null}
          </div>

          <ul id={listId} role="listbox" className="max-h-60 overflow-y-auto">
            {filtered.length === 0 ? (
              <li className="px-3 py-4 text-center text-sm text-text-muted">{t('noResults')}</li>
            ) : (
              filtered.map((opt, idx) => {
                const isSelected = opt.value === value;
                const isActive = idx === activeIndex;
                return (
                  <li
                    key={opt.value}
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => selectOption(opt)}
                    className={cn(
                      'flex min-h-[36px] cursor-pointer items-center justify-between gap-2 rounded-sm px-2.5 py-1.5 text-sm leading-[1.4]',
                      isActive && 'bg-surface-interactive',
                      isSelected ? 'font-medium text-text-accent' : 'text-text-primary'
                    )}
                  >
                    <div className="min-w-0">
                      <div className="truncate">{opt.label}</div>
                      {opt.description ? (
                        <div className="truncate text-xs text-text-muted">{opt.description}</div>
                      ) : null}
                    </div>
                    {isSelected ? <CheckIcon size={15} className="shrink-0 text-text-accent" /> : null}
                  </li>
                );
              })
            )}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
