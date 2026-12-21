import { ContextMenu as BaseContextMenu } from '@base-ui/react/context-menu';
import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { Menu as BaseMenu } from '@base-ui/react/menu';
import { Popover as BasePopover } from '@base-ui/react/popover';
import { PreviewCard as BasePreviewCard } from '@base-ui/react/preview-card';
import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip';
import { XIcon } from '@phuongdpham/vooc-icons';
import type { ReactElement, ReactNode } from 'react';
import { cn } from '../../lib/cn.js';
import { useLocale } from '../../providers/LocaleProvider.js';

export interface DialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: ReactElement;
  title: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
}

const dialogWidth = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
};

export function Dialog({
  open,
  onOpenChange,
  trigger,
  title,
  description,
  footer,
  size = 'md',
  children,
}: DialogProps) {
  const { t } = useLocale();
  return (
    <BaseDialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger ? <BaseDialog.Trigger render={trigger} /> : null}
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] transition-opacity" />
        <BaseDialog.Popup
          className={cn(
            'fixed left-1/2 top-1/2 z-[60] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-border-subtle bg-surface-overlay p-6 shadow-lg outline-none',
            dialogWidth[size]
          )}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <BaseDialog.Title className="font-heading text-lg font-semibold leading-[1.3] text-text-primary">
                {title}
              </BaseDialog.Title>
              {description ? (
                <BaseDialog.Description className="mt-1 text-sm leading-[1.55] text-text-secondary">
                  {description}
                </BaseDialog.Description>
              ) : null}
            </div>
            <BaseDialog.Close
              aria-label={t('close')}
              className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-text-muted hover:bg-surface-interactive hover:text-text-primary"
            >
              <XIcon size={16} />
            </BaseDialog.Close>
          </div>
          <div className="mt-4">{children}</div>
          {footer ? (
            <div className="mt-6 flex items-center justify-end gap-2 border-t border-border-subtle pt-4">
              {footer}
            </div>
          ) : null}
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}

export interface DrawerProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: ReactElement;
  side?: 'left' | 'right';
  title: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}

export function Drawer({
  open,
  onOpenChange,
  trigger,
  side = 'right',
  title,
  description,
  footer,
  children,
}: DrawerProps) {
  const { t } = useLocale();
  return (
    <BaseDialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger ? <BaseDialog.Trigger render={trigger} /> : null}
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px]" />
        <BaseDialog.Popup
          className={cn(
            'fixed bottom-0 top-0 z-[60] flex w-full max-w-md flex-col border-border-subtle bg-surface-overlay shadow-lg outline-none',
            side === 'right' ? 'right-0 border-l' : 'left-0 border-r'
          )}
        >
          <div className="flex items-start justify-between gap-4 border-b border-border-subtle px-6 py-4">
            <div>
              <BaseDialog.Title className="font-heading text-base font-semibold leading-[1.35] text-text-primary">
                {title}
              </BaseDialog.Title>
              {description ? (
                <BaseDialog.Description className="mt-0.5 text-sm text-text-secondary">
                  {description}
                </BaseDialog.Description>
              ) : null}
            </div>
            <BaseDialog.Close
              aria-label={t('close')}
              className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-text-muted hover:bg-surface-interactive hover:text-text-primary"
            >
              <XIcon size={16} />
            </BaseDialog.Close>
          </div>
          <div className="flex-1 overflow-y-auto px-6 py-4">{children}</div>
          {footer ? (
            <div className="flex items-center justify-end gap-2 border-t border-border-subtle px-6 py-4">
              {footer}
            </div>
          ) : null}
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}

export interface PopoverProps {
  trigger: ReactElement;
  children: ReactNode;
  align?: 'start' | 'center' | 'end';
  className?: string;
}

export function Popover({ trigger, children, align = 'center', className }: PopoverProps) {
  return (
    <BasePopover.Root>
      <BasePopover.Trigger render={trigger} />
      <BasePopover.Portal>
        <BasePopover.Positioner sideOffset={8} align={align} className="z-[70]">
          <BasePopover.Popup
            className={cn(
              'min-w-56 rounded-lg border border-border-subtle bg-surface-overlay p-4 text-sm text-text-primary shadow-lg outline-none',
              className
            )}
          >
            {children}
          </BasePopover.Popup>
        </BasePopover.Positioner>
      </BasePopover.Portal>
    </BasePopover.Root>
  );
}

export interface TooltipProps {
  content: ReactNode;
  children: ReactElement;
  side?: 'top' | 'bottom' | 'left' | 'right';
}

export function Tooltip({ content, children, side = 'top' }: TooltipProps) {
  return (
    <BaseTooltip.Root>
      <BaseTooltip.Trigger render={children} />
      <BaseTooltip.Portal>
        <BaseTooltip.Positioner side={side} sideOffset={6} className="z-[90]">
          <BaseTooltip.Popup className="rounded-md bg-text-primary px-2.5 py-1.5 text-xs font-medium leading-[1.4] text-text-inverse shadow-md">
            {content}
          </BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  );
}

export interface MenuItem {
  id: string;
  label: ReactNode;
  icon?: ReactNode;
  shortcut?: string;
  tone?: 'default' | 'danger';
  disabled?: boolean;
  onSelect: () => void;
}

export interface DropdownMenuProps {
  trigger: ReactElement;
  items: MenuItem[];
  align?: 'start' | 'end';
}

export function DropdownMenu({ trigger, items, align = 'end' }: DropdownMenuProps) {
  return (
    <BaseMenu.Root>
      <BaseMenu.Trigger render={trigger} />
      <BaseMenu.Portal>
        <BaseMenu.Positioner sideOffset={6} align={align} className="z-[70]">
          <BaseMenu.Popup className="min-w-48 rounded-lg border border-border-subtle bg-surface-overlay p-1 shadow-lg outline-none">
            {items.map((item) => (
              <BaseMenu.Item
                key={item.id}
                disabled={item.disabled}
                onClick={item.onSelect}
                className={cn(
                  'flex min-h-[36px] cursor-pointer items-center justify-between gap-3 rounded-sm px-2.5 py-1.5 text-sm leading-[1.4] outline-none select-none',
                  'data-[highlighted]:bg-surface-interactive',
                  'data-[disabled]:pointer-events-none data-[disabled]:opacity-45',
                  item.tone === 'danger' ? 'text-text-danger' : 'text-text-primary'
                )}
              >
                <span className="flex items-center gap-2">
                  {item.icon ? <span className="text-current opacity-80">{item.icon}</span> : null}
                  <span>{item.label}</span>
                </span>
                {item.shortcut ? (
                  <span className="font-mono text-xs text-text-muted">{item.shortcut}</span>
                ) : null}
              </BaseMenu.Item>
            ))}
          </BaseMenu.Popup>
        </BaseMenu.Positioner>
      </BaseMenu.Portal>
    </BaseMenu.Root>
  );
}

export interface ContextMenuProps {
  children: ReactNode;
  items: MenuItem[];
}

export function ContextMenu({ children, items }: ContextMenuProps) {
  return (
    <BaseContextMenu.Root>
      <BaseContextMenu.Trigger className="outline-none">{children}</BaseContextMenu.Trigger>
      <BaseContextMenu.Portal>
        <BaseContextMenu.Positioner className="z-[70]">
          <BaseContextMenu.Popup className="min-w-48 rounded-lg border border-border-subtle bg-surface-overlay p-1 shadow-lg outline-none">
            {items.map((item) => (
              <BaseContextMenu.Item
                key={item.id}
                disabled={item.disabled}
                onClick={item.onSelect}
                className={cn(
                  'flex min-h-[36px] cursor-pointer items-center justify-between gap-3 rounded-sm px-2.5 py-1.5 text-sm leading-[1.4] outline-none select-none',
                  'data-[highlighted]:bg-surface-interactive',
                  'data-[disabled]:pointer-events-none data-[disabled]:opacity-45',
                  item.tone === 'danger' ? 'text-text-danger' : 'text-text-primary'
                )}
              >
                <span className="flex items-center gap-2">
                  {item.icon ? <span className="text-current opacity-80">{item.icon}</span> : null}
                  <span>{item.label}</span>
                </span>
                {item.shortcut ? (
                  <span className="font-mono text-xs text-text-muted">{item.shortcut}</span>
                ) : null}
              </BaseContextMenu.Item>
            ))}
          </BaseContextMenu.Popup>
        </BaseContextMenu.Positioner>
      </BaseContextMenu.Portal>
    </BaseContextMenu.Root>
  );
}

export interface HoverCardProps {
  trigger: ReactElement;
  children: ReactNode;
  className?: string;
}

export function HoverCard({ trigger, children, className }: HoverCardProps) {
  return (
    <BasePreviewCard.Root>
      <BasePreviewCard.Trigger render={trigger} />
      <BasePreviewCard.Portal>
        <BasePreviewCard.Positioner sideOffset={8} className="z-[70]">
          <BasePreviewCard.Popup
            className={cn(
              'w-72 rounded-lg border border-border-subtle bg-surface-overlay p-4 text-sm text-text-primary shadow-lg outline-none',
              className
            )}
          >
            {children}
          </BasePreviewCard.Popup>
        </BasePreviewCard.Positioner>
      </BasePreviewCard.Portal>
    </BasePreviewCard.Root>
  );
}
