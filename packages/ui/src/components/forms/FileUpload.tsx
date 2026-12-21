import { useRef, useState } from 'react';
import { FileTextIcon, UploadIcon, XIcon } from '@phuongdpham/vooc-icons';
import { cn } from '../../lib/cn.js';
import { useLocale } from '../../providers/LocaleProvider.js';

export interface FileUploadProps {
  accept?: string;
  multiple?: boolean;
  maxMb?: number;
  files?: File[];
  onFilesChange?: (files: File[]) => void;
  disabled?: boolean;
  className?: string;
}

export function FileUpload({
  accept,
  multiple = true,
  maxMb = 10,
  files: controlledFiles,
  onFilesChange,
  disabled,
  className,
}: FileUploadProps) {
  const { t, formatNumber } = useLocale();
  const inputRef = useRef<HTMLInputElement>(null);
  const [internalFiles, setInternalFiles] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);

  const files = controlledFiles ?? internalFiles;

  const updateFiles = (next: File[]) => {
    if (!controlledFiles) setInternalFiles(next);
    onFilesChange?.(next);
  };

  const addFileList = (list: FileList | null) => {
    if (!list) return;
    const valid = Array.from(list).filter((f) => f.size <= maxMb * 1024 * 1024);
    updateFiles(multiple ? [...files, ...valid] : valid.slice(0, 1));
  };

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(e) => {
          if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          if (!disabled) addFileList(e.dataTransfer.files);
        }}
        className={cn(
          'vooc-control-focus flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed px-6 py-8 text-center',
          dragging
            ? 'border-border-accent bg-action-primary-soft-bg'
            : 'border-border-default bg-surface-sunken hover:border-border-strong',
          disabled && 'pointer-events-none opacity-55'
        )}
      >
        <div className="flex size-10 items-center justify-center rounded-full border border-border-subtle bg-surface-raised text-text-secondary">
          <UploadIcon size={18} />
        </div>
        <div className="text-sm font-medium leading-[1.45] text-text-primary">{t('dropFilesTitle')}</div>
        <div className="text-xs text-text-muted">{t('dropFilesHint', { maxMb })}</div>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          className="hidden"
          onChange={(e) => addFileList(e.target.files)}
        />
      </div>

      {files.length > 0 ? (
        <ul className="flex flex-col gap-1.5">
          {files.map((file, i) => (
            <li
              key={`${file.name}-${i}`}
              className="flex items-center justify-between gap-3 rounded-md border border-border-subtle bg-surface-raised px-3 py-2 text-sm"
            >
              <div className="flex min-w-0 items-center gap-2">
                <FileTextIcon size={16} className="shrink-0 text-text-muted" />
                <span className="truncate font-medium text-text-primary">{file.name}</span>
                <span className="vooc-tabular shrink-0 text-xs text-text-muted">
                  {formatNumber(Math.max(0.1, file.size / 1024), { maximumFractionDigits: 1 })} KB
                </span>
              </div>
              <button
                type="button"
                aria-label={t('removeFile')}
                onClick={() => updateFiles(files.filter((_, idx) => idx !== i))}
                className="cursor-pointer rounded-xs p-1 text-text-muted hover:bg-surface-interactive hover:text-text-primary"
              >
                <XIcon size={14} />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
