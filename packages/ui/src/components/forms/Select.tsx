import { Select as BaseSelect } from '@base-ui/react/select';
import { CheckIcon, ChevronsUpDownIcon } from '@phuongdpham/vooc-icons';
import { cn } from '../../lib/cn.js';
import { useLocale } from '../../providers/LocaleProvider.js';
import { useFieldContext } from './Field.js';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  id?: string;
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  className?: string;
  'aria-label'?: string;
}

export function Select({
  id,
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder,
  disabled,
  invalid,
  className,
  'aria-label': ariaLabel,
}: SelectProps) {
  const { t } = useLocale();
  const field = useFieldContext();
  const resolvedId = id ?? field?.id;
  const labelMap = new Map(options.map((o) => [o.value, o.label]));

  return (
    <BaseSelect.Root
      value={value}
      defaultValue={defaultValue}
      onValueChange={(v) => {
        if (typeof v === 'string') onValueChange?.(v);
      }}
      disabled={disabled}
    >
      <BaseSelect.Trigger
        id={resolvedId}
        aria-label={ariaLabel ?? (!resolvedId ? (placeholder ?? t('selectPlaceholder')) : undefined)}
        aria-invalid={invalid || undefined}
        className={cn(
          'vooc-control-focus flex min-h-[40px] w-full cursor-pointer items-center justify-between gap-2 rounded-md border bg-surface-raised px-3 py-2 text-left text-sm leading-[1.4] text-text-primary shadow-sm',
          invalid
            ? 'border-border-danger'
            : 'border-border-default hover:border-border-strong focus-visible:border-border-accent',
          'disabled:pointer-events-none disabled:opacity-55',
          className
        )}
      >
        <BaseSelect.Value className="truncate data-[placeholder]:text-text-muted">
          {(selected: string | null) =>
            selected && labelMap.has(selected)
              ? labelMap.get(selected)
              : (placeholder ?? t('selectPlaceholder'))
          }
        </BaseSelect.Value>
        <BaseSelect.Icon className="shrink-0 text-text-muted">
          <ChevronsUpDownIcon size={16} />
        </BaseSelect.Icon>
      </BaseSelect.Trigger>

      <BaseSelect.Portal>
        <BaseSelect.Positioner sideOffset={6} alignItemWithTrigger={false} className="z-50">
          <BaseSelect.Popup className="max-h-72 min-w-[var(--anchor-width)] overflow-y-auto rounded-lg border border-border-subtle bg-surface-overlay p-1 shadow-lg outline-none">
            <BaseSelect.List className="flex flex-col gap-0.5">
              {options.map((opt) => (
                <BaseSelect.Item
                  key={opt.value}
                  value={opt.value}
                  disabled={opt.disabled}
                  className={cn(
                    'flex min-h-[36px] cursor-pointer items-center justify-between gap-2 rounded-sm px-2.5 py-1.5 text-sm leading-[1.4] text-text-primary outline-none select-none',
                    'data-[highlighted]:bg-surface-interactive',
                    'data-[selected]:font-medium data-[selected]:text-text-accent',
                    'data-[disabled]:pointer-events-none data-[disabled]:opacity-45'
                  )}
                >
                  <BaseSelect.ItemText className="truncate">{opt.label}</BaseSelect.ItemText>
                  <BaseSelect.ItemIndicator className="shrink-0 text-text-accent">
                    <CheckIcon size={15} />
                  </BaseSelect.ItemIndicator>
                </BaseSelect.Item>
              ))}
            </BaseSelect.List>
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  );
}
