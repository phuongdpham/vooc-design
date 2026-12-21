import { Accordion as BaseAccordion } from '@base-ui/react/accordion';
import { ArrowDownIcon, ArrowUpIcon, ChevronDownIcon } from '@phuongdpham/vooc-icons';
import { useMemo, useState, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../lib/cn.js';
import { useLocale } from '../../providers/LocaleProvider.js';
import { EmptyState, Skeleton } from '../feedback/Feedback.js';

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  footer?: ReactNode;
}

export function Card({
  title,
  description,
  action,
  footer,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'flex flex-col rounded-xl border border-border-subtle bg-surface-raised shadow-sm',
        className
      )}
      {...props}
    >
      {title || description || action ? (
        <div className="flex items-start justify-between gap-4 border-b border-border-subtle px-5 py-4">
          <div className="min-w-0">
            {title ? (
              <h3 className="font-heading text-base font-semibold leading-[1.35] text-text-primary">
                {title}
              </h3>
            ) : null}
            {description ? (
              <p className="mt-0.5 text-sm leading-[1.5] text-text-secondary">{description}</p>
            ) : null}
          </div>
          {action ? <div className="shrink-0">{action}</div> : null}
        </div>
      ) : null}
      <div className="p-5">{children}</div>
      {footer ? (
        <div className="border-t border-border-subtle px-5 py-3.5">{footer}</div>
      ) : null}
    </div>
  );
}

export interface DataColumn<T> {
  key: string;
  header: ReactNode;
  sortable?: boolean;
  align?: 'left' | 'right';
  accessor: (row: T) => string | number;
  render?: (row: T) => ReactNode;
}

export interface DataTableProps<T> {
  rows: T[];
  columns: DataColumn<T>[];
  rowKey: (row: T) => string;
  density?: 'comfortable' | 'compact';
  loading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  className?: string;
}

// Sortable table with locale-aware Vietnamese/English collation (Intl.Collator).
export function DataTable<T>({
  rows,
  columns,
  rowKey,
  density = 'comfortable',
  loading = false,
  emptyTitle,
  emptyDescription,
  className,
}: DataTableProps<T>) {
  const { collator, t } = useLocale();
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  const sortedRows = useMemo(() => {
    if (!sortKey) return rows;
    const col = columns.find((c) => c.key === sortKey);
    if (!col) return rows;
    const copy = [...rows];
    copy.sort((a, b) => {
      const va = col.accessor(a);
      const vb = col.accessor(b);
      const cmp =
        typeof va === 'number' && typeof vb === 'number'
          ? va - vb
          : collator.compare(String(va), String(vb));
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return copy;
  }, [rows, columns, sortKey, sortDir, collator]);

  const toggleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col gap-2 rounded-xl border border-border-subtle bg-surface-raised p-4">
        <Skeleton className="h-9 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>
    );
  }

  if (rows.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} className={className} />;
  }

  const rowPad = density === 'compact' ? 'py-2' : 'py-3';

  return (
    <div
      className={cn(
        'overflow-x-auto rounded-xl border border-border-subtle bg-surface-raised shadow-sm',
        className
      )}
    >
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-border-subtle bg-surface-sunken text-xs font-semibold uppercase tracking-wider text-text-muted">
            {columns.map((col) => {
              const isSorted = sortKey === col.key;
              return (
                <th
                  key={col.key}
                  aria-sort={
                    col.sortable
                      ? isSorted
                        ? sortDir === 'asc'
                          ? 'ascending'
                          : 'descending'
                        : 'none'
                      : undefined
                  }
                  className={cn(
                    'sticky top-0 px-4 py-3',
                    col.align === 'right' && 'text-right'
                  )}
                >
                  {col.sortable ? (
                    <button
                      type="button"
                      onClick={() => toggleSort(col.key)}
                      title={
                        isSorted
                          ? sortDir === 'asc'
                            ? t('sortAscending')
                            : t('sortDescending')
                          : undefined
                      }
                      className={cn(
                        'inline-flex cursor-pointer items-center gap-1 hover:text-text-primary',
                        col.align === 'right' && 'flex-row-reverse'
                      )}
                    >
                      <span>{col.header}</span>
                      {isSorted ? (
                        sortDir === 'asc' ? (
                          <ArrowUpIcon size={13} />
                        ) : (
                          <ArrowDownIcon size={13} />
                        )
                      ) : null}
                    </button>
                  ) : (
                    col.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody className="divide-y divide-border-subtle">
          {sortedRows.map((row) => (
            <tr key={rowKey(row)} className="transition-colors hover:bg-surface-sunken/60">
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={cn(
                    'px-4 leading-[1.5] text-text-primary',
                    rowPad,
                    col.align === 'right' && 'vooc-tabular text-right'
                  )}
                >
                  {col.render ? col.render(row) : col.accessor(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export interface AccordionItem {
  value: string;
  title: ReactNode;
  content: ReactNode;
}

export function Accordion({ items, className }: { items: AccordionItem[]; className?: string }) {
  return (
    <BaseAccordion.Root
      className={cn(
        'divide-y divide-border-subtle rounded-xl border border-border-subtle bg-surface-raised',
        className
      )}
    >
      {items.map((item) => (
        <BaseAccordion.Item key={item.value} value={item.value}>
          <BaseAccordion.Header>
            <BaseAccordion.Trigger className="group flex min-h-[46px] w-full cursor-pointer items-center justify-between gap-4 px-4 py-3 text-left font-heading text-sm font-semibold leading-[1.4] text-text-primary hover:bg-surface-sunken/60">
              <span>{item.title}</span>
              <ChevronDownIcon
                size={16}
                className="shrink-0 text-text-muted transition-transform duration-150 group-data-[panel-open]:rotate-180"
              />
            </BaseAccordion.Trigger>
          </BaseAccordion.Header>
          <BaseAccordion.Panel className="px-4 pb-4 text-sm leading-[1.6] text-text-secondary">
            {item.content}
          </BaseAccordion.Panel>
        </BaseAccordion.Item>
      ))}
    </BaseAccordion.Root>
  );
}

export interface AvatarProps {
  name: string;
  src?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const avatarSizes = {
  sm: 'size-8 text-xs',
  md: 'size-10 text-sm',
  lg: 'size-12 text-base',
};

export function Avatar({ name, src, size = 'md', className }: AvatarProps) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <span
      aria-label={name}
      className={cn(
        'inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-border-subtle bg-action-primary-soft-bg font-heading font-semibold text-action-primary-soft-fg select-none',
        avatarSizes[size],
        className
      )}
    >
      {src ? <img src={src} alt={name} className="size-full object-cover" /> : initials}
    </span>
  );
}

export function AvatarGroup({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('flex items-center -space-x-2', className)}>{children}</div>;
}

export interface DescriptionItem {
  label: ReactNode;
  value: ReactNode;
}

export function DescriptionList({
  items,
  className,
}: {
  items: DescriptionItem[];
  className?: string;
}) {
  return (
    <dl className={cn('divide-y divide-border-subtle rounded-lg border border-border-subtle bg-surface-raised', className)}>
      {items.map((item, idx) => (
        <div key={idx} className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-3 sm:gap-4">
          <dt className="text-sm font-medium text-text-secondary">{item.label}</dt>
          <dd className="text-sm leading-[1.55] text-text-primary sm:col-span-2">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export interface StatCardProps {
  label: ReactNode;
  value: ReactNode;
  delta?: ReactNode;
  tone?: 'neutral' | 'success' | 'danger';
  className?: string;
}

export function StatCard({ label, value, delta, tone = 'neutral', className }: StatCardProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-1.5 rounded-xl border border-border-subtle bg-surface-raised p-5 shadow-sm',
        className
      )}
    >
      <span className="text-xs font-medium uppercase tracking-wider text-text-muted">{label}</span>
      <span className="vooc-tabular font-heading text-2xl font-bold leading-[1.25] text-text-primary">
        {value}
      </span>
      {delta ? (
        <span
          className={cn(
            'text-xs font-medium',
            tone === 'success'
              ? 'text-text-success'
              : tone === 'danger'
                ? 'text-text-danger'
                : 'text-text-muted'
          )}
        >
          {delta}
        </span>
      ) : null}
    </div>
  );
}

export interface ListItem {
  id: string;
  title: ReactNode;
  subtitle?: ReactNode;
  leading?: ReactNode;
  trailing?: ReactNode;
  onClick?: () => void;
}

export function List({ items, className }: { items: ListItem[]; className?: string }) {
  return (
    <ul
      className={cn(
        'divide-y divide-border-subtle rounded-xl border border-border-subtle bg-surface-raised',
        className
      )}
    >
      {items.map((item) => {
        const inner = (
          <>
            {item.leading ? <span className="shrink-0">{item.leading}</span> : null}
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-medium leading-[1.4] text-text-primary">
                {item.title}
              </span>
              {item.subtitle ? (
                <span className="block truncate text-xs leading-[1.45] text-text-muted">
                  {item.subtitle}
                </span>
              ) : null}
            </span>
            {item.trailing ? <span className="shrink-0">{item.trailing}</span> : null}
          </>
        );
        return (
          <li key={item.id}>
            {item.onClick ? (
              <button
                type="button"
                onClick={item.onClick}
                className="flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-surface-sunken/70"
              >
                {inner}
              </button>
            ) : (
              <div className="flex items-center gap-3 px-4 py-3">{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
