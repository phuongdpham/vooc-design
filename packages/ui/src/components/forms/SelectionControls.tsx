import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import { Radio as BaseRadio } from '@base-ui/react/radio';
import { RadioGroup as BaseRadioGroup } from '@base-ui/react/radio-group';
import { Slider as BaseSlider } from '@base-ui/react/slider';
import { Switch as BaseSwitch } from '@base-ui/react/switch';
import { CheckIcon, MinusIcon } from '@vooc/icons';
import type { ReactNode } from 'react';
import { cn } from '../../lib/cn.js';

export interface CheckboxProps {
  checked?: boolean;
  defaultChecked?: boolean;
  indeterminate?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  label?: ReactNode;
  description?: ReactNode;
  className?: string;
}

export function Checkbox({
  checked,
  defaultChecked,
  indeterminate,
  onCheckedChange,
  disabled,
  label,
  description,
  className,
}: CheckboxProps) {
  return (
    <label
      className={cn(
        'inline-flex cursor-pointer items-start gap-2.5 select-none',
        disabled && 'pointer-events-none opacity-55',
        className
      )}
    >
      <BaseCheckbox.Root
        checked={checked}
        defaultChecked={defaultChecked}
        indeterminate={indeterminate}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
        className={cn(
          'vooc-control-focus mt-0.5 flex size-[18px] shrink-0 items-center justify-center rounded-[5px] border border-border-strong bg-surface-raised text-action-primary-fg',
          'data-[checked]:border-action-primary-bg data-[checked]:bg-action-primary-bg',
          'data-[indeterminate]:border-action-primary-bg data-[indeterminate]:bg-action-primary-bg'
        )}
      >
        <BaseCheckbox.Indicator className="flex items-center justify-center">
          {indeterminate ? <MinusIcon size={12} strokeWidth={2.5} /> : <CheckIcon size={12} strokeWidth={2.5} />}
        </BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
      {label || description ? (
        <span className="flex flex-col gap-0.5">
          {label ? <span className="text-sm font-medium leading-[1.4] text-text-primary">{label}</span> : null}
          {description ? <span className="text-xs leading-[1.5] text-text-muted">{description}</span> : null}
        </span>
      ) : null}
    </label>
  );
}

export interface CheckboxGroupOption {
  value: string;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
}

export interface CheckboxGroupProps {
  options: CheckboxGroupOption[];
  value: string[];
  onValueChange: (value: string[]) => void;
  orientation?: 'vertical' | 'horizontal';
  className?: string;
}

export function CheckboxGroup({
  options,
  value,
  onValueChange,
  orientation = 'vertical',
  className,
}: CheckboxGroupProps) {
  const toggle = (optValue: string, checked: boolean) => {
    const next = checked
      ? Array.from(new Set([...value, optValue]))
      : value.filter((v) => v !== optValue);
    onValueChange(next);
  };

  return (
    <div
      role="group"
      className={cn(
        'flex gap-3',
        orientation === 'vertical' ? 'flex-col' : 'flex-row flex-wrap',
        className
      )}
    >
      {options.map((opt) => (
        <Checkbox
          key={opt.value}
          checked={value.includes(opt.value)}
          disabled={opt.disabled}
          label={opt.label}
          description={opt.description}
          onCheckedChange={(checked) => toggle(opt.value, checked)}
        />
      ))}
    </div>
  );
}

export interface RadioOption {
  value: string;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
}

export interface RadioGroupProps {
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  orientation?: 'vertical' | 'horizontal';
  className?: string;
  'aria-label'?: string;
}

export function RadioGroup({
  options,
  value,
  defaultValue,
  onValueChange,
  orientation = 'vertical',
  className,
  'aria-label': ariaLabel,
}: RadioGroupProps) {
  return (
    <BaseRadioGroup
      value={value}
      defaultValue={defaultValue}
      aria-label={ariaLabel}
      onValueChange={(v) => {
        if (typeof v === 'string') onValueChange?.(v);
      }}
      className={cn(
        'flex gap-3',
        orientation === 'vertical' ? 'flex-col' : 'flex-row flex-wrap',
        className
      )}
    >
      {options.map((opt) => (
        <label
          key={opt.value}
          className={cn(
            'inline-flex cursor-pointer items-start gap-2.5 select-none',
            opt.disabled && 'pointer-events-none opacity-55'
          )}
        >
          <BaseRadio.Root
            value={opt.value}
            disabled={opt.disabled}
            className={cn(
              'vooc-control-focus mt-0.5 flex size-[18px] shrink-0 items-center justify-center rounded-full border border-border-strong bg-surface-raised',
              'data-[checked]:border-action-primary-bg data-[checked]:bg-action-primary-bg'
            )}
          >
            <BaseRadio.Indicator className="size-2 rounded-full bg-action-primary-fg" />
          </BaseRadio.Root>
          <span className="flex flex-col gap-0.5">
            <span className="text-sm font-medium leading-[1.4] text-text-primary">{opt.label}</span>
            {opt.description ? (
              <span className="text-xs leading-[1.5] text-text-muted">{opt.description}</span>
            ) : null}
          </span>
        </label>
      ))}
    </BaseRadioGroup>
  );
}

export interface SwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  label?: ReactNode;
  description?: ReactNode;
  className?: string;
}

export function Switch({
  checked,
  defaultChecked,
  onCheckedChange,
  disabled,
  label,
  description,
  className,
}: SwitchProps) {
  return (
    <label
      className={cn(
        'inline-flex cursor-pointer items-center gap-3 select-none',
        disabled && 'pointer-events-none opacity-55',
        className
      )}
    >
      <BaseSwitch.Root
        checked={checked}
        defaultChecked={defaultChecked}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
        className={cn(
          'vooc-control-focus relative inline-flex h-6 w-10 shrink-0 items-center rounded-full border border-border-default bg-surface-sunken p-0.5',
          'data-[checked]:border-action-primary-bg data-[checked]:bg-action-primary-bg'
        )}
      >
        <BaseSwitch.Thumb
          className={cn(
            'block size-[18px] rounded-full bg-surface-raised shadow-sm transition-transform duration-150',
            'data-[checked]:translate-x-4 data-[checked]:bg-action-primary-fg'
          )}
        />
      </BaseSwitch.Root>
      {label || description ? (
        <span className="flex flex-col gap-0.5">
          {label ? <span className="text-sm font-medium leading-[1.4] text-text-primary">{label}</span> : null}
          {description ? <span className="text-xs leading-[1.5] text-text-muted">{description}</span> : null}
        </span>
      ) : null}
    </label>
  );
}

export interface SliderProps {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  'aria-label'?: string;
  className?: string;
}

export function Slider({
  value,
  defaultValue = 50,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  disabled,
  'aria-label': ariaLabel,
  className,
}: SliderProps) {
  return (
    <BaseSlider.Root
      value={value}
      defaultValue={defaultValue}
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      onValueChange={(v) => {
        if (typeof v === 'number') onValueChange?.(v);
      }}
      className={cn('relative flex w-full touch-none items-center py-2 select-none', disabled && 'opacity-50', className)}
    >
      <BaseSlider.Control className="flex w-full items-center">
        <BaseSlider.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-surface-sunken">
          <BaseSlider.Indicator className="h-full rounded-full bg-action-primary-bg" />
          <BaseSlider.Thumb
            aria-label={ariaLabel}
            className="size-4 rounded-full border-2 border-action-primary-bg bg-surface-raised shadow-sm transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-focus-ring"
          />
        </BaseSlider.Track>
      </BaseSlider.Control>
    </BaseSlider.Root>
  );
}
