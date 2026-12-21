import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import {
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  LanguagesIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
} from '@phuongdpham/vooc-icons';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { cn } from '../../lib/cn.js';
import { foldVietnamese } from '../../lib/i18n.js';
import { useLocale } from '../../providers/LocaleProvider.js';
import { useTheme } from '../../providers/ThemeProvider.js';
import { IconButton } from '../actions/Button.js';
import { Dialog } from '../overlays/Overlays.js';

export interface TabItem {
  value: string;
  label: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  className?: string;
}

export function Tabs({ items, value, defaultValue, onValueChange, className }: TabsProps) {
  return (
    <BaseTabs.Root
      value={value}
      defaultValue={defaultValue ?? items[0]?.value}
      onValueChange={(v) => {
        if (typeof v === 'string') onValueChange?.(v);
      }}
      className={cn('flex flex-col gap-4', className)}
    >
      <BaseTabs.List className="inline-flex w-fit flex-wrap items-center gap-1 rounded-lg border border-border-subtle bg-surface-sunken p-1">
        {items.map((item) => (
          <BaseTabs.Tab
            key={item.value}
            value={item.value}
            disabled={item.disabled}
            className={cn(
              'vooc-control-focus min-h-[34px] cursor-pointer rounded-md px-3.5 py-1.5 text-sm font-medium leading-[1.4] text-text-secondary outline-none',
              'hover:text-text-primary',
              'data-[selected]:bg-surface-raised data-[selected]:text-text-primary data-[selected]:shadow-sm',
              'data-[disabled]:pointer-events-none data-[disabled]:opacity-45'
            )}
          >
            {item.label}
          </BaseTabs.Tab>
        ))}
      </BaseTabs.List>
      {items.map((item) => (
        <BaseTabs.Panel key={item.value} value={item.value} className="outline-none">
          {item.content}
        </BaseTabs.Panel>
      ))}
    </BaseTabs.Root>
  );
}

export interface BreadcrumbItem {
  label: ReactNode;
  href?: string;
  onClick?: () => void;
}

export function Breadcrumb({ items, className }: { items: BreadcrumbItem[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={cn('flex items-center', className)}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-text-muted">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={idx} className="inline-flex items-center gap-1.5">
              {idx > 0 ? <ChevronRightIcon size={14} className="opacity-60" /> : null}
              {isLast ? (
                <span aria-current="page" className="font-medium text-text-primary">
                  {item.label}
                </span>
              ) : item.href ? (
                <a href={item.href} className="hover:text-text-primary hover:underline">
                  {item.label}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={item.onClick}
                  className="cursor-pointer hover:text-text-primary hover:underline"
                >
                  {item.label}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({ page, totalPages, onPageChange, className }: PaginationProps) {
  const { t } = useLocale();
  return (
    <nav
      aria-label="Pagination"
      className={cn('flex items-center justify-between gap-3 text-sm', className)}
    >
      <span className="vooc-tabular text-text-secondary">
        {t('pageOf', { page, total: totalPages })}
      </span>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-md border border-border-default bg-surface-raised px-3 text-sm font-medium text-text-primary hover:bg-surface-interactive disabled:pointer-events-none disabled:opacity-45"
        >
          <ChevronLeftIcon size={15} />
          <span>{t('previous')}</span>
        </button>
        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-md border border-border-default bg-surface-raised px-3 text-sm font-medium text-text-primary hover:bg-surface-interactive disabled:pointer-events-none disabled:opacity-45"
        >
          <span>{t('next')}</span>
          <ChevronRightIcon size={15} />
        </button>
      </div>
    </nav>
  );
}

export interface SidebarNavItem {
  id: string;
  label: ReactNode;
  icon?: ReactNode;
  badge?: ReactNode;
  active?: boolean;
  onClick?: () => void;
}

export function SidebarNav({ items, className }: { items: SidebarNavItem[]; className?: string }) {
  return (
    <nav className={cn('flex flex-col gap-1', className)}>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-current={item.active ? 'page' : undefined}
          onClick={item.onClick}
          className={cn(
            'vooc-control-focus flex min-h-[38px] w-full cursor-pointer items-center justify-between gap-2.5 rounded-md px-3 py-1.5 text-left text-sm font-medium leading-[1.4]',
            item.active
              ? 'bg-action-primary-soft-bg text-action-primary-soft-fg'
              : 'text-text-secondary hover:bg-surface-interactive hover:text-text-primary'
          )}
        >
          <span className="flex min-w-0 items-center gap-2.5">
            {item.icon ? <span className="shrink-0">{item.icon}</span> : null}
            <span className="truncate">{item.label}</span>
          </span>
          {item.badge ? <span className="shrink-0">{item.badge}</span> : null}
        </button>
      ))}
    </nav>
  );
}

export interface StepperItem {
  id: string;
  label: ReactNode;
  description?: ReactNode;
}

export function Stepper({
  steps,
  currentStep,
  className,
}: {
  steps: StepperItem[];
  currentStep: number;
  className?: string;
}) {
  return (
    <ol className={cn('flex flex-wrap items-center gap-4', className)}>
      {steps.map((step, idx) => {
        const isDone = idx < currentStep;
        const isActive = idx === currentStep;
        return (
          <li key={step.id} className="flex items-center gap-2.5">
            <span
              className={cn(
                'vooc-tabular flex size-7 shrink-0 items-center justify-center rounded-full border text-xs font-semibold',
                isDone
                  ? 'border-action-primary-bg bg-action-primary-bg text-action-primary-fg'
                  : isActive
                    ? 'border-border-accent bg-action-primary-soft-bg text-action-primary-soft-fg'
                    : 'border-border-default bg-surface-raised text-text-muted'
              )}
            >
              {isDone ? <CheckIcon size={14} /> : idx + 1}
            </span>
            <div className="min-w-0">
              <div
                className={cn(
                  'text-sm font-medium leading-[1.35]',
                  isActive || isDone ? 'text-text-primary' : 'text-text-muted'
                )}
              >
                {step.label}
              </div>
              {step.description ? (
                <div className="text-xs text-text-muted">{step.description}</div>
              ) : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export interface CommandItem {
  id: string;
  label: string;
  group?: string;
  shortcut?: string;
  icon?: ReactNode;
  onSelect: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: CommandItem[];
  bindShortcut?: boolean;
}

export function CommandPalette({
  open,
  onOpenChange,
  items,
  bindShortcut = true,
}: CommandPaletteProps) {
  const { t } = useLocale();
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!bindShortcut) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bindShortcut, open, onOpenChange]);

  const filtered = useMemo(() => {
    const folded = foldVietnamese(query);
    if (!folded) return items;
    return items.filter(
      (i) =>
        foldVietnamese(i.label).includes(folded) ||
        (i.group ? foldVietnamese(i.group).includes(folded) : false)
    );
  }, [items, query]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange} title={t('commandPlaceholder')} size="md">
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2 rounded-md border border-border-default bg-surface-sunken px-3 py-2">
          <SearchIcon size={16} className="shrink-0 text-text-muted" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('commandPlaceholder')}
            className="w-full bg-transparent text-sm text-text-primary placeholder:text-text-muted focus:outline-none"
          />
        </div>

        <ul role="listbox" className="max-h-72 overflow-y-auto">
          {filtered.length === 0 ? (
            <li className="py-8 text-center text-sm text-text-muted">{t('commandEmpty')}</li>
          ) : (
            filtered.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    item.onSelect();
                    onOpenChange(false);
                    setQuery('');
                  }}
                  className="flex min-h-[40px] w-full cursor-pointer items-center justify-between gap-3 rounded-md px-3 py-2 text-left text-sm text-text-primary hover:bg-surface-interactive"
                >
                  <span className="flex items-center gap-2.5">
                    {item.icon ? <span className="text-text-muted">{item.icon}</span> : null}
                    <span>{item.label}</span>
                  </span>
                  {item.shortcut ? (
                    <span className="font-mono text-xs text-text-muted">{item.shortcut}</span>
                  ) : null}
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </Dialog>
  );
}

// Ergonomic Theme & Bilingual Language Switchers for app headers.
export function ThemeSwitcher() {
  const { resolvedTheme, toggleTheme } = useTheme();
  const { t } = useLocale();
  return (
    <IconButton
      variant="outline"
      tone="neutral"
      size="sm"
      aria-label={t('switchTheme')}
      onClick={toggleTheme}
    >
      {resolvedTheme === 'dark' ? <SunIcon size={16} /> : <MoonIcon size={16} />}
    </IconButton>
  );
}

export function LanguageSwitcher() {
  const { locale, toggleLocale, t } = useLocale();
  return (
    <button
      type="button"
      aria-label={t('switchLanguage')}
      onClick={toggleLocale}
      className="vooc-control-focus inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-md border border-border-default bg-surface-raised px-2.5 text-xs font-semibold uppercase tracking-wide text-text-primary hover:bg-surface-interactive"
    >
      <LanguagesIcon size={15} className="text-text-muted" />
      <span>{locale === 'vi' ? 'VI' : 'EN'}</span>
    </button>
  );
}
