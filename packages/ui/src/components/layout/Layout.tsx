import type { HTMLAttributes } from 'react';
import { cn } from '../../lib/cn.js';

export type SurfaceLevel = 'canvas' | 'raised' | 'sunken' | 'overlay';
export type SpacingSize = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '8';

const surfaceMap: Record<SurfaceLevel, string> = {
  canvas: 'bg-surface-canvas',
  raised: 'bg-surface-raised border border-border-subtle shadow-sm',
  sunken: 'bg-surface-sunken border border-border-subtle',
  overlay: 'bg-surface-overlay border border-border-subtle shadow-lg',
};

const padMap: Record<SpacingSize, string> = {
  '0': 'p-0',
  '1': 'p-1',
  '2': 'p-2',
  '3': 'p-3',
  '4': 'p-4',
  '5': 'p-5',
  '6': 'p-6',
  '8': 'p-8',
};

const gapMap: Record<SpacingSize, string> = {
  '0': 'gap-0',
  '1': 'gap-1',
  '2': 'gap-2',
  '3': 'gap-3',
  '4': 'gap-4',
  '5': 'gap-5',
  '6': 'gap-6',
  '8': 'gap-8',
};

export interface SurfaceProps extends HTMLAttributes<HTMLDivElement> {
  level?: SurfaceLevel;
  padding?: SpacingSize;
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
}

const radiusMap = {
  none: 'rounded-none',
  sm: 'rounded-sm',
  md: 'rounded-md',
  lg: 'rounded-lg',
  xl: 'rounded-xl',
};

export function Surface({
  level = 'raised',
  padding = '4',
  rounded = 'lg',
  className,
  ...props
}: SurfaceProps) {
  return (
    <div
      className={cn(surfaceMap[level], padMap[padding], radiusMap[rounded], className)}
      {...props}
    />
  );
}

export interface StackProps extends HTMLAttributes<HTMLDivElement> {
  direction?: 'row' | 'col';
  gap?: SpacingSize;
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline';
  justify?: 'start' | 'center' | 'end' | 'between';
  wrap?: boolean;
}

const alignMap = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  stretch: 'items-stretch',
  baseline: 'items-baseline',
};

const justifyMap = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
  between: 'justify-between',
};

export function Stack({
  direction = 'col',
  gap = '3',
  align = 'stretch',
  justify = 'start',
  wrap = false,
  className,
  ...props
}: StackProps) {
  return (
    <div
      className={cn(
        'flex',
        direction === 'row' ? 'flex-row' : 'flex-col',
        gapMap[gap],
        alignMap[align],
        justifyMap[justify],
        wrap && 'flex-wrap',
        className
      )}
      {...props}
    />
  );
}

export function HStack(props: Omit<StackProps, 'direction'>) {
  return <Stack direction="row" align="center" {...props} />;
}

export function VStack(props: Omit<StackProps, 'direction'>) {
  return <Stack direction="col" {...props} />;
}

export interface GridProps extends HTMLAttributes<HTMLDivElement> {
  cols?: 1 | 2 | 3 | 4;
  gap?: SpacingSize;
}

const gridColsMap = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
};

export function Grid({ cols = 2, gap = '4', className, ...props }: GridProps) {
  return <div className={cn('grid', gridColsMap[cols], gapMap[gap], className)} {...props} />;
}

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const containerMap = {
  sm: 'max-w-2xl',
  md: 'max-w-4xl',
  lg: 'max-w-6xl',
  xl: 'max-w-7xl',
};

export function Container({ size = 'lg', className, ...props }: ContainerProps) {
  return <div className={cn('mx-auto w-full px-4 sm:px-6', containerMap[size], className)} {...props} />;
}

export interface DividerProps extends HTMLAttributes<HTMLHRElement> {
  orientation?: 'horizontal' | 'vertical';
}

export function Divider({ orientation = 'horizontal', className, ...props }: DividerProps) {
  if (orientation === 'vertical') {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        className={cn('h-full w-px shrink-0 bg-border-subtle', className)}
      />
    );
  }
  return <hr className={cn('w-full border-0 border-t border-border-subtle', className)} {...props} />;
}

export function VisuallyHidden({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn('sr-only', className)} {...props} />;
}
