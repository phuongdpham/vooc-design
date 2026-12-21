import { forwardRef, type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
import { ChevronDownIcon, LoaderCircleIcon } from '@phuongdpham/vooc-icons';
import { cn } from '../../lib/cn.js';

export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonVariant = 'solid' | 'soft' | 'outline' | 'ghost';
export type ButtonTone = 'accent' | 'neutral' | 'danger';

// Generous min-heights & line-height 1.4 prevent Vietnamese uppercase diacritic clipping.
const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-[34px] px-3 py-1.5 text-sm gap-1.5 rounded-md',
  md: 'min-h-[40px] px-4 py-2 text-sm gap-2 rounded-md',
  lg: 'min-h-[46px] px-5 py-2.5 text-base gap-2 rounded-lg',
};

const iconOnlySizes: Record<ButtonSize, string> = {
  sm: 'size-[34px] rounded-md',
  md: 'size-[40px] rounded-md',
  lg: 'size-[46px] rounded-lg',
};

const variantToneClasses: Record<ButtonVariant, Record<ButtonTone, string>> = {
  solid: {
    accent:
      'bg-action-primary-bg text-action-primary-fg hover:bg-action-primary-bg-hover border border-transparent shadow-sm',
    neutral:
      'bg-text-primary text-text-inverse hover:opacity-90 border border-transparent shadow-sm',
    danger:
      'bg-action-danger-bg text-action-danger-fg hover:bg-action-danger-bg-hover border border-transparent shadow-sm',
  },
  soft: {
    accent:
      'bg-action-primary-soft-bg text-action-primary-soft-fg hover:brightness-95 dark:hover:brightness-110 border border-transparent',
    neutral:
      'bg-surface-interactive text-text-primary hover:bg-surface-interactive-hover border border-transparent',
    danger:
      'bg-action-danger-soft-bg text-action-danger-soft-fg hover:brightness-95 dark:hover:brightness-110 border border-transparent',
  },
  outline: {
    accent:
      'bg-transparent text-text-accent border border-border-accent hover:bg-action-primary-soft-bg',
    neutral:
      'bg-surface-raised text-text-primary border border-border-default hover:bg-surface-interactive',
    danger:
      'bg-transparent text-text-danger border border-border-danger hover:bg-action-danger-soft-bg',
  },
  ghost: {
    accent: 'bg-transparent text-text-accent hover:bg-action-primary-soft-bg border border-transparent',
    neutral: 'bg-transparent text-text-secondary hover:text-text-primary hover:bg-surface-interactive border border-transparent',
    danger: 'bg-transparent text-text-danger hover:bg-action-danger-soft-bg border border-transparent',
  },
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: ButtonSize;
  variant?: ButtonVariant;
  tone?: ButtonTone;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    size = 'md',
    variant = 'solid',
    tone = 'accent',
    loading = false,
    leftIcon,
    rightIcon,
    fullWidth = false,
    disabled,
    type = 'button',
    className,
    children,
    ...props
  },
  ref
) {
  const isDisabled = disabled || loading;
  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={cn(
        'vooc-control-focus inline-flex shrink-0 cursor-pointer items-center justify-center font-medium leading-[1.4] select-none',
        'disabled:pointer-events-none disabled:opacity-50',
        sizeClasses[size],
        variantToneClasses[variant][tone],
        fullWidth && 'w-full',
        className
      )}
      {...props}
    >
      {loading ? (
        <LoaderCircleIcon size={16} className="animate-spin" />
      ) : (
        leftIcon
      )}
      <span className="truncate">{children}</span>
      {!loading ? rightIcon : null}
    </button>
  );
});

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  'aria-label': string;
  size?: ButtonSize;
  variant?: ButtonVariant;
  tone?: ButtonTone;
  loading?: boolean;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  {
    size = 'md',
    variant = 'ghost',
    tone = 'neutral',
    loading = false,
    disabled,
    type = 'button',
    className,
    children,
    ...props
  },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        'vooc-control-focus inline-flex shrink-0 cursor-pointer items-center justify-center select-none',
        'disabled:pointer-events-none disabled:opacity-50',
        iconOnlySizes[size],
        variantToneClasses[variant][tone],
        className
      )}
      {...props}
    >
      {loading ? <LoaderCircleIcon size={16} className="animate-spin" /> : children}
    </button>
  );
});

export function ButtonGroup({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      role="group"
      className={cn(
        'inline-flex items-center [&>*:not(:first-child)]:-ml-px [&>*:not(:first-child)]:rounded-l-none [&>*:not(:last-child)]:rounded-r-none',
        className
      )}
      {...props}
    />
  );
}

export interface ToggleButtonProps extends Omit<ButtonProps, 'variant'> {
  pressed: boolean;
  onPressedChange: (pressed: boolean) => void;
}

export const ToggleButton = forwardRef<HTMLButtonElement, ToggleButtonProps>(function ToggleButton(
  { pressed, onPressedChange, onClick, ...props },
  ref
) {
  return (
    <Button
      ref={ref}
      aria-pressed={pressed}
      variant={pressed ? 'soft' : 'outline'}
      tone={pressed ? 'accent' : 'neutral'}
      onClick={(e) => {
        onPressedChange(!pressed);
        onClick?.(e);
      }}
      {...props}
    />
  );
});

export interface SplitButtonProps {
  label: ReactNode;
  onPrimaryClick: () => void;
  onMenuClick: () => void;
  menuAriaLabel: string;
  size?: ButtonSize;
  variant?: ButtonVariant;
  tone?: ButtonTone;
  disabled?: boolean;
  className?: string;
}

export function SplitButton({
  label,
  onPrimaryClick,
  onMenuClick,
  menuAriaLabel,
  size = 'md',
  variant = 'solid',
  tone = 'accent',
  disabled,
  className,
}: SplitButtonProps) {
  return (
    <ButtonGroup className={className}>
      <Button size={size} variant={variant} tone={tone} disabled={disabled} onClick={onPrimaryClick}>
        {label}
      </Button>
      <IconButton
        size={size}
        variant={variant}
        tone={tone}
        disabled={disabled}
        aria-label={menuAriaLabel}
        onClick={onMenuClick}
        className={variant === 'solid' ? 'border-l border-white/20' : undefined}
      >
        <ChevronDownIcon size={15} />
      </IconButton>
    </ButtonGroup>
  );
}
