import { createContext, useContext, useId, type ReactNode } from 'react';
import { cn } from '../../lib/cn.js';
import { useLocale } from '../../providers/LocaleProvider.js';

interface FieldContextValue {
  id: string;
  describedBy?: string;
  invalid: boolean;
}

const FieldContext = createContext<FieldContextValue | null>(null);

export function useFieldContext() {
  return useContext(FieldContext);
}

export interface FieldProps {
  label?: ReactNode;
  htmlFor?: string;
  hint?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  optional?: boolean;
  className?: string;
  children: ReactNode | ((ids: { id: string; describedBy?: string; invalid: boolean }) => ReactNode);
}

export function Field({
  label,
  htmlFor,
  hint,
  error,
  required,
  optional,
  className,
  children,
}: FieldProps) {
  const autoId = useId();
  const id = htmlFor ?? autoId;
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined;
  const invalid = Boolean(error);
  const { t } = useLocale();

  return (
    <FieldContext.Provider value={{ id, describedBy, invalid }}>
      <div className={cn('flex flex-col gap-1.5', className)}>
        {label ? (
          <div className="flex items-baseline justify-between gap-2">
            <label
              htmlFor={id}
              className="text-sm font-medium leading-[1.4] text-text-primary"
            >
              {label}
              {required ? (
                <span className="ml-0.5 text-text-danger" aria-hidden="true">
                  *
                </span>
              ) : null}
            </label>
            {optional ? (
              <span className="text-xs text-text-muted">{t('optional')}</span>
            ) : null}
          </div>
        ) : null}

        {typeof children === 'function' ? children({ id, describedBy, invalid }) : children}

        {error ? (
          <p id={errorId} role="alert" className="text-xs font-medium leading-[1.45] text-text-danger">
            {error}
          </p>
        ) : hint ? (
          <p id={hintId} className="text-xs leading-[1.45] text-text-muted">
            {hint}
          </p>
        ) : null}
      </div>
    </FieldContext.Provider>
  );
}
