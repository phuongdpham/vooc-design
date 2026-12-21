import type { AnchorHTMLAttributes, HTMLAttributes } from 'react';
import { cn } from '../../lib/cn.js';

export type HeadingLevel = 1 | 2 | 3 | 4;

const headingSizeMap: Record<HeadingLevel, string> = {
  1: 'text-3xl sm:text-4xl font-bold tracking-[-0.025em]',
  2: 'text-2xl font-semibold tracking-[-0.02em]',
  3: 'text-lg font-semibold tracking-[-0.015em]',
  4: 'text-base font-semibold tracking-[-0.01em]',
};

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  level?: HeadingLevel;
}

export function Heading({ level = 2, className, ...props }: HeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag
      className={cn(
        'font-heading leading-[1.3] text-text-primary',
        headingSizeMap[level],
        className
      )}
      {...props}
    />
  );
}

export type TextSize = 'xs' | 'sm' | 'md' | 'lg';
export type TextTone = 'primary' | 'secondary' | 'muted' | 'accent' | 'success' | 'warning' | 'danger';

const textSizeMap: Record<TextSize, string> = {
  xs: 'text-xs leading-[1.5]',
  sm: 'text-sm leading-[1.55]',
  md: 'text-base leading-[1.6]',
  lg: 'text-lg leading-[1.6]',
};

const textToneMap: Record<TextTone, string> = {
  primary: 'text-text-primary',
  secondary: 'text-text-secondary',
  muted: 'text-text-muted',
  accent: 'text-text-accent',
  success: 'text-text-success',
  warning: 'text-text-warning',
  danger: 'text-text-danger',
};

export interface TextProps extends HTMLAttributes<HTMLElement> {
  as?: 'p' | 'span' | 'div';
  size?: TextSize;
  tone?: TextTone;
  weight?: 'regular' | 'medium' | 'semibold';
}

const weightMap = {
  regular: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
};

export function Text({
  as: Tag = 'p',
  size = 'md',
  tone = 'primary',
  weight = 'regular',
  className,
  ...props
}: TextProps) {
  return (
    <Tag
      className={cn('font-sans', textSizeMap[size], textToneMap[tone], weightMap[weight], className)}
      {...props}
    />
  );
}

export function Code({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return (
    <code
      className={cn(
        'rounded-xs border border-border-subtle bg-surface-sunken px-1.5 py-0.5 font-mono text-[0.875em] text-text-primary',
        className
      )}
      {...props}
    />
  );
}

export function Kbd({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return (
    <kbd
      className={cn(
        'inline-flex min-h-[22px] min-w-[22px] items-center justify-center rounded-xs border border-border-default bg-surface-raised px-1.5 font-mono text-[11px] font-medium text-text-secondary shadow-sm',
        className
      )}
      {...props}
    />
  );
}

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  tone?: 'accent' | 'subtle';
}

export function Link({ tone = 'accent', className, ...props }: LinkProps) {
  return (
    <a
      className={cn(
        'inline-flex items-center gap-1 underline-offset-4 transition-colors hover:underline',
        tone === 'accent'
          ? 'font-medium text-text-accent'
          : 'text-text-secondary hover:text-text-primary',
        className
      )}
      {...props}
    />
  );
}
