import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import {
  CircleAlertIcon,
  CircleCheckIcon,
  InfoIcon,
  LoaderCircleIcon,
  TriangleAlertIcon,
  XIcon,
} from '@phuongdpham/vooc-icons';
import { cn } from '../../lib/cn.js';
import { useLocale } from '../../providers/LocaleProvider.js';

export type StatusTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

const alertToneMap: Record<StatusTone, string> = {
  neutral: 'bg-surface-sunken text-text-primary border-border-default',
  info: 'bg-status-info-bg text-status-info-fg border-status-info-border',
  success: 'bg-status-success-bg text-status-success-fg border-status-success-border',
  warning: 'bg-status-warning-bg text-status-warning-fg border-status-warning-border',
  danger: 'bg-status-danger-bg text-status-danger-fg border-status-danger-border',
};

const toneIconMap: Record<StatusTone, ReactNode> = {
  neutral: <InfoIcon size={18} />,
  info: <InfoIcon size={18} />,
  success: <CircleCheckIcon size={18} />,
  warning: <TriangleAlertIcon size={18} />,
  danger: <CircleAlertIcon size={18} />,
};

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  tone?: StatusTone;
  title?: ReactNode;
  onDismiss?: () => void;
}

export function Alert({
  tone = 'info',
  title,
  onDismiss,
  className,
  children,
  ...props
}: AlertProps) {
  const { t } = useLocale();
  return (
    <div
      role={tone === 'danger' ? 'alert' : 'status'}
      className={cn(
        'flex items-start gap-3 rounded-lg border px-4 py-3 text-sm leading-[1.55]',
        alertToneMap[tone],
        className
      )}
      {...props}
    >
      <span className="mt-0.5 shrink-0">{toneIconMap[tone]}</span>
      <div className="min-w-0 flex-1">
        {title ? <div className="font-heading font-semibold leading-[1.35]">{title}</div> : null}
        {children ? <div className={title ? 'mt-0.5 opacity-90' : undefined}>{children}</div> : null}
      </div>
      {onDismiss ? (
        <button
          type="button"
          aria-label={t('close')}
          onClick={onDismiss}
          className="shrink-0 cursor-pointer rounded-xs p-0.5 opacity-75 hover:opacity-100"
        >
          <XIcon size={16} />
        </button>
      ) : null}
    </div>
  );
}

const badgeToneMap: Record<StatusTone, string> = {
  neutral: 'bg-surface-interactive text-text-secondary border-border-subtle',
  info: 'bg-status-info-bg text-status-info-fg border-status-info-border',
  success: 'bg-status-success-bg text-status-success-fg border-status-success-border',
  warning: 'bg-status-warning-bg text-status-warning-fg border-status-warning-border',
  danger: 'bg-status-danger-bg text-status-danger-fg border-status-danger-border',
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: StatusTone;
  dot?: boolean;
}

export function Badge({ tone = 'neutral', dot = false, className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex min-h-[24px] items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium leading-[1.4]',
        badgeToneMap[tone],
        className
      )}
      {...props}
    >
      {dot ? <span className="size-1.5 rounded-full bg-current" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: StatusTone;
  onRemove?: () => void;
}

export function Tag({ tone = 'neutral', onRemove, className, children, ...props }: TagProps) {
  const { t } = useLocale();
  return (
    <span
      className={cn(
        'inline-flex min-h-[26px] items-center gap-1 rounded-md border px-2 py-0.5 text-xs font-medium leading-[1.4]',
        badgeToneMap[tone],
        className
      )}
      {...props}
    >
      <span>{children}</span>
      {onRemove ? (
        <button
          type="button"
          aria-label={t('close')}
          onClick={onRemove}
          className="cursor-pointer rounded-xs p-0.5 opacity-75 hover:opacity-100"
        >
          <XIcon size={12} />
        </button>
      ) : null}
    </span>
  );
}

export interface ProgressProps {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  className?: string;
}

export function Progress({ value, max = 100, label, showValue = false, className }: ProgressProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label || showValue ? (
        <div className="flex items-center justify-between text-xs text-text-secondary">
          <span>{label}</span>
          {showValue ? <span className="vooc-tabular font-medium">{Math.round(pct)}%</span> : null}
        </div>
      ) : null}
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={label}
        className="h-2 w-full overflow-hidden rounded-full bg-surface-sunken"
      >
        <div
          className="h-full rounded-full bg-action-primary-bg transition-all duration-200"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function Spinner({ size = 20, className }: { size?: number; className?: string }) {
  const { t } = useLocale();
  return (
    <span role="status" aria-label={t('loading')} className={cn('inline-flex items-center', className)}>
      <LoaderCircleIcon size={size} className="animate-spin text-text-accent" />
    </span>
  );
}

export interface CircularProgressProps {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
  className?: string;
}

export function CircularProgress({
  value,
  max = 100,
  size = 44,
  strokeWidth = 4,
  label,
  className,
}: CircularProgressProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - pct / 100);

  return (
    <div
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-label={label}
      className={cn('relative inline-flex items-center justify-center', className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--vooc-surface-sunken)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--vooc-action-primary-bg)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
        />
      </svg>
      <span className="vooc-tabular absolute text-[11px] font-semibold text-text-primary">
        {Math.round(pct)}%
      </span>
    </div>
  );
}

export function Skeleton({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden="true"
      className={cn('animate-pulse rounded-md bg-surface-interactive', className)}
      {...props}
    />
  );
}

export interface EmptyStateProps {
  icon?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  const { t } = useLocale();
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-xl border border-dashed border-border-default bg-surface-sunken/50 px-6 py-12 text-center',
        className
      )}
    >
      {icon ? (
        <div className="mb-3 flex size-12 items-center justify-center rounded-full border border-border-subtle bg-surface-raised text-text-muted">
          {icon}
        </div>
      ) : null}
      <h3 className="font-heading text-base font-semibold leading-[1.35] text-text-primary">
        {title ?? t('emptyTitle')}
      </h3>
      <p className="mt-1 max-w-sm text-sm leading-[1.6] text-text-muted">
        {description ?? t('emptyDescription')}
      </p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

// --- Toast notification system ---
export interface ToastItem {
  id: string;
  tone?: StatusTone;
  title: string;
  description?: string;
  durationMs?: number;
}

interface ToastContextValue {
  toast: (item: Omit<ToastItem, 'id'>) => string;
  dismiss: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const { t } = useLocale();

  const dismiss = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback(
    (item: Omit<ToastItem, 'id'>) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setItems((prev) => [...prev, { ...item, id }]);
      const duration = item.durationMs ?? 4000;
      if (duration > 0) {
        setTimeout(() => dismiss(id), duration);
      }
      return id;
    },
    [dismiss]
  );

  const value = useMemo(() => ({ toast, dismiss }), [toast, dismiss]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        aria-relevant="additions removals"
        className="pointer-events-none fixed bottom-4 right-4 z-[80] flex w-full max-w-sm flex-col gap-2 p-2"
      >
        {items.map((item) => (
          <div
            key={item.id}
            role={item.tone === 'danger' ? 'alert' : 'status'}
            className="pointer-events-auto flex items-start gap-3 rounded-lg border border-border-subtle bg-surface-overlay p-3.5 text-text-primary shadow-lg"
          >
            <span className="mt-0.5 shrink-0 text-text-accent">
              {toneIconMap[item.tone ?? 'info']}
            </span>
            <div className="min-w-0 flex-1">
              <div className="font-heading text-sm font-semibold leading-[1.35]">{item.title}</div>
              {item.description ? (
                <div className="mt-0.5 text-xs leading-[1.5] text-text-secondary">
                  {item.description}
                </div>
              ) : null}
            </div>
            <button
              type="button"
              aria-label={t('close')}
              onClick={() => dismiss(item.id)}
              className="shrink-0 cursor-pointer rounded-xs p-0.5 text-text-muted hover:text-text-primary"
            >
              <XIcon size={15} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    return {
      toast: () => '',
      dismiss: () => {},
    };
  }
  return ctx;
}
