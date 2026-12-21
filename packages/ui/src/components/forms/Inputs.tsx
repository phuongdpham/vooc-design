import {
  forwardRef,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
} from 'react';
import { EyeIcon, EyeOffIcon, MinusIcon, PlusIcon } from '@phuongdpham/vooc-icons';
import { cn } from '../../lib/cn.js';
import { normalizeNFC } from '../../lib/i18n.js';
import { useFieldContext } from './Field.js';

export type ControlSize = 'sm' | 'md' | 'lg';

const inputHeightMap: Record<ControlSize, string> = {
  sm: 'min-h-[34px] px-2.5 text-sm',
  md: 'min-h-[40px] px-3 text-sm',
  lg: 'min-h-[46px] px-3.5 text-base',
};

export interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  size?: ControlSize;
  invalid?: boolean;
  leftAddon?: ReactNode;
  rightAddon?: ReactNode;
  normalizeUnicode?: boolean;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(function TextInput(
  {
    size = 'md',
    invalid = false,
    leftAddon,
    rightAddon,
    normalizeUnicode = true,
    type = 'text',
    onChange,
    className,
    ...props
  },
  ref
) {
  const field = useFieldContext();
  const resolvedId = props.id ?? field?.id;
  const resolvedInvalid = invalid || (field?.invalid ?? false);
  const resolvedDescribedBy = props['aria-describedby'] ?? field?.describedBy;
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const resolvedType = isPassword && showPassword ? 'text' : type;

  return (
    <div
      className={cn(
        'vooc-control-focus flex w-full items-center gap-2 rounded-md border bg-surface-raised text-text-primary shadow-sm',
        resolvedInvalid
          ? 'border-border-danger focus-within:ring-2 focus-within:ring-border-danger/30'
          : 'border-border-default hover:border-border-strong focus-within:border-border-accent focus-within:ring-2 focus-within:ring-focus-ring/25',
        props.disabled && 'pointer-events-none opacity-55',
        inputHeightMap[size],
        className
      )}
    >
      {leftAddon ? <span className="flex shrink-0 items-center text-text-muted">{leftAddon}</span> : null}
      <input
        ref={ref}
        type={resolvedType}
        aria-invalid={resolvedInvalid || undefined}
        onChange={(e) => {
          if (normalizeUnicode && typeof e.target.value === 'string') {
            const normalized = normalizeNFC(e.target.value);
            if (normalized !== e.target.value) e.target.value = normalized;
          }
          onChange?.(e);
        }}
        className="w-full min-w-0 bg-transparent py-1.5 leading-[1.45] text-text-primary placeholder:text-text-muted focus:outline-none"
        {...props}
        id={resolvedId}
        aria-describedby={resolvedDescribedBy}
      />
      {isPassword ? (
        <button
          type="button"
          onClick={() => setShowPassword((v) => !v)}
          aria-label={showPassword ? 'Hide password' : 'Show password'}
          className="flex shrink-0 cursor-pointer items-center rounded-xs p-0.5 text-text-muted hover:text-text-primary"
        >
          {showPassword ? <EyeOffIcon size={16} /> : <EyeIcon size={16} />}
        </button>
      ) : rightAddon ? (
        <span className="flex shrink-0 items-center text-text-muted">{rightAddon}</span>
      ) : null}
    </div>
  );
});

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
  normalizeUnicode?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { invalid = false, normalizeUnicode = true, rows = 3, onChange, className, ...props },
  ref
) {
  const field = useFieldContext();
  const resolvedId = props.id ?? field?.id;
  const resolvedInvalid = invalid || (field?.invalid ?? false);
  const resolvedDescribedBy = props['aria-describedby'] ?? field?.describedBy;

  return (
    <textarea
      ref={ref}
      rows={rows}
      aria-invalid={resolvedInvalid || undefined}
      onChange={(e) => {
        if (normalizeUnicode) {
          const normalized = normalizeNFC(e.target.value);
          if (normalized !== e.target.value) e.target.value = normalized;
        }
        onChange?.(e);
      }}
      className={cn(
        'vooc-control-focus w-full rounded-md border bg-surface-raised px-3 py-2 text-sm leading-[1.6] text-text-primary shadow-sm placeholder:text-text-muted focus:outline-none',
        resolvedInvalid
          ? 'border-border-danger focus:ring-2 focus:ring-border-danger/30'
          : 'border-border-default hover:border-border-strong focus:border-border-accent focus:ring-2 focus:ring-focus-ring/25',
        'disabled:pointer-events-none disabled:opacity-55',
        className
      )}
      {...props}
      id={resolvedId}
      aria-describedby={resolvedDescribedBy}
    />
  );
});

export interface NumberInputProps {
  id?: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  size?: ControlSize;
  disabled?: boolean;
  invalid?: boolean;
  'aria-label'?: string;
  className?: string;
}

export function NumberInput({
  id,
  value,
  onChange,
  min = -Infinity,
  max = Infinity,
  step = 1,
  size = 'md',
  disabled = false,
  invalid = false,
  'aria-label': ariaLabel,
  className,
}: NumberInputProps) {
  const field = useFieldContext();
  const resolvedId = id ?? field?.id;
  const clamp = (n: number) => Math.min(max, Math.max(min, n));

  return (
    <div
      className={cn(
        'vooc-control-focus inline-flex items-center overflow-hidden rounded-md border bg-surface-raised shadow-sm',
        invalid
          ? 'border-border-danger'
          : 'border-border-default hover:border-border-strong focus-within:border-border-accent focus-within:ring-2 focus-within:ring-focus-ring/25',
        disabled && 'pointer-events-none opacity-55',
        size === 'sm' ? 'min-h-[34px]' : size === 'lg' ? 'min-h-[46px]' : 'min-h-[40px]',
        className
      )}
    >
      <button
        type="button"
        disabled={disabled || value <= min}
        aria-label="Decrease"
        onClick={() => onChange(clamp(value - step))}
        className="flex h-full cursor-pointer items-center justify-center px-2.5 text-text-secondary hover:bg-surface-interactive hover:text-text-primary disabled:opacity-40"
      >
        <MinusIcon size={15} />
      </button>
      <input
        id={resolvedId}
        type="number"
        value={value}
        min={Number.isFinite(min) ? min : undefined}
        max={Number.isFinite(max) ? max : undefined}
        step={step}
        disabled={disabled}
        aria-label={ariaLabel}
        aria-invalid={invalid || undefined}
        onChange={(e) => {
          const parsed = Number(e.target.value);
          if (!Number.isNaN(parsed)) onChange(clamp(parsed));
        }}
        className="vooc-tabular w-20 bg-transparent px-2 text-center text-sm text-text-primary focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      />
      <button
        type="button"
        disabled={disabled || value >= max}
        aria-label="Increase"
        onClick={() => onChange(clamp(value + step))}
        className="flex h-full cursor-pointer items-center justify-center px-2.5 text-text-secondary hover:bg-surface-interactive hover:text-text-primary disabled:opacity-40"
      >
        <PlusIcon size={15} />
      </button>
    </div>
  );
}
