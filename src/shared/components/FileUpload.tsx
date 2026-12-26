import { useEffect, useRef, useState, type DragEvent } from 'react';
import { CloudUpload, Eye, FileText, Trash2 } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';
import { Alert } from '@/shared/components/Alert';
import { Badge } from '@/shared/components/Badge';
import { Button } from '@/shared/components/Button';
import { Modal } from '@/shared/components/Modal';

export interface UploadFileItem {
  id: string;
  file: File;
  name: string;
  size: number;
  type: string;
  previewUrl?: string;
}

export interface FileUploadProps {
  value: UploadFileItem[];
  onChange: (files: UploadFileItem[]) => void;
  variant?: 'dropzone' | 'horizontal' | 'avatar';
  accept?: string;
  multiple?: boolean;
  maxSizeMB?: number;
  maxFiles?: number;
  disabled?: boolean;
  showFileList?: boolean;
  title?: string;
  subtitle?: string;
  buttonText?: string;
  className?: string;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function FileUpload({
  value,
  onChange,
  variant = 'dropzone',
  accept = '*',
  multiple = true,
  maxSizeMB = 10,
  maxFiles = 10,
  disabled = false,
  showFileList = true,
  title,
  subtitle,
  buttonText,
  className = '',
}: FileUploadProps) {
  const { t } = useI18n();
  const inputRef = useRef<HTMLInputElement>(null);
  const urlsRef = useRef<Set<string>>(new Set());
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previewFile, setPreviewFile] = useState<UploadFileItem | null>(null);

  useEffect(() => {
    const urls = urlsRef.current;
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
      urls.clear();
    };
  }, []);

  function processFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0 || disabled) return;
    setError(null);

    const maxBytes = maxSizeMB * 1024 * 1024;
    const incoming = Array.from(fileList);
    const remainingSlots = multiple ? Math.max(0, maxFiles - value.length) : 1;

    if (multiple && incoming.length > remainingSlots) {
      setError(t('upload.max_files_error', { max: maxFiles }));
    }

    const accepted: UploadFileItem[] = [];
    for (const file of incoming.slice(0, remainingSlots)) {
      if (file.size > maxBytes) {
        setError(t('upload.max_size_error', { name: file.name, max: maxSizeMB }));
        continue;
      }
      const isImage = file.type.startsWith('image/');
      const previewUrl = isImage ? URL.createObjectURL(file) : undefined;
      if (previewUrl) urlsRef.current.add(previewUrl);
      accepted.push({
        id: `${file.name}-${file.size}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        file,
        name: file.name,
        size: file.size,
        type: file.type,
        previewUrl,
      });
    }

    if (accepted.length === 0) return;

    if (multiple) {
      onChange([...value, ...accepted]);
    } else {
      value.forEach((old) => {
        if (old.previewUrl) {
          URL.revokeObjectURL(old.previewUrl);
          urlsRef.current.delete(old.previewUrl);
        }
      });
      onChange(accepted.slice(0, 1));
    }

    if (inputRef.current) inputRef.current.value = '';
  }

  function removeFile(id: string) {
    const target = value.find((f) => f.id === id);
    if (target?.previewUrl) {
      URL.revokeObjectURL(target.previewUrl);
      urlsRef.current.delete(target.previewUrl);
    }
    onChange(value.filter((f) => f.id !== id));
  }

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragging(false);
    processFiles(e.dataTransfer.files);
  }

  const avatarPreview = value[0]?.previewUrl;

  return (
    <div className={`space-y-3 ${className}`.trim()}>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        className="hidden"
        onChange={(e) => processFiles(e.target.files)}
      />

      {variant === 'avatar' ? (
        <div className="flex items-center gap-4">
          <button
            type="button"
            disabled={disabled}
            onClick={() => inputRef.current?.click()}
            className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-slate-300 bg-slate-100 text-slate-400 transition-[background-color,opacity] duration-150 hover:border-primary hover:text-primary disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900"
          >
            {avatarPreview ? (
              <img src={avatarPreview} alt="Preview" className="h-full w-full object-cover" />
            ) : (
              <CloudUpload className="h-6 w-6" strokeWidth={2} />
            )}
          </button>
          <div className="space-y-1.5">
            <div className="text-sm font-bold text-slate-900 dark:text-white">
              {title ?? t('upload.title')}
            </div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {subtitle ?? t('upload.subtitle', { max: maxSizeMB })}
            </p>
            <Button
              variant="outline"
              size="sm"
              disabled={disabled}
              onClick={() => inputRef.current?.click()}
            >
              {buttonText ?? t('upload.browse')}
            </Button>
          </div>
        </div>
      ) : variant === 'horizontal' ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            if (!disabled) setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed px-4 py-3 transition-[background-color,box-shadow] duration-150 ${
            dragging
              ? 'border-primary bg-primary/[0.06]'
              : 'border-slate-300 bg-slate-50/70 dark:border-slate-700 dark:bg-slate-900/50'
          }`}
        >
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <CloudUpload className="h-5 w-5" strokeWidth={2} />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                {title ?? t('upload.title')}
              </p>
              <p className="truncate text-xs font-medium text-slate-500 dark:text-slate-400">
                {subtitle ?? t('upload.subtitle', { max: maxSizeMB })}
              </p>
            </div>
          </div>

          <Button
            variant="secondary"
            size="sm"
            disabled={disabled}
            onClick={() => inputRef.current?.click()}
          >
            {buttonText ?? t('upload.browse')}
          </Button>
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            if (!disabled) setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => !disabled && inputRef.current?.click()}
          className={`flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-5 py-8 text-center transition-[background-color,box-shadow] duration-150 ${
            disabled ? 'cursor-not-allowed opacity-55' : 'cursor-pointer'
          } ${
            dragging
              ? 'border-primary bg-primary/[0.06]'
              : 'border-slate-300/90 bg-slate-50/70 hover:border-primary/60 dark:border-slate-700 dark:bg-slate-900/40'
          }`}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <CloudUpload className="h-6 w-6" strokeWidth={2} />
          </div>
          <div className="space-y-0.5">
            <p className="text-sm font-extrabold text-slate-900 dark:text-white">
              {title ?? t('upload.title')}
            </p>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {subtitle ?? t('upload.subtitle', { max: maxSizeMB })}
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            disabled={disabled}
            onClick={(e) => {
              e.stopPropagation();
              inputRef.current?.click();
            }}
          >
            {buttonText ?? t('upload.browse')}
          </Button>
        </div>
      )}

      {error && (
        <Alert type="error" variant="accent" size="sm">
          {error}
        </Alert>
      )}

      {showFileList && value.length > 0 && variant !== 'avatar' && (
        <ul className="space-y-2">
          {value.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/70 bg-white px-3 py-2.5 dark:border-slate-800/70 dark:bg-slate-900/60"
            >
              <div className="flex min-w-0 items-center gap-3">
                {item.previewUrl ? (
                  <img
                    src={item.previewUrl}
                    alt={item.name}
                    className="h-10 w-10 shrink-0 rounded-lg object-cover"
                  />
                ) : (
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500 dark:bg-slate-800">
                    <FileText className="h-4 w-4" strokeWidth={2} />
                  </div>
                )}
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
                    {item.name}
                  </p>
                  <Badge variant="neutral" size="sm">
                    {formatFileSize(item.size)}
                  </Badge>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                {item.previewUrl && (
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => setPreviewFile(item)}
                    aria-label={t('upload.preview')}
                  >
                    <Eye className="h-4 w-4" strokeWidth={2} />
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="icon-sm"
                  disabled={disabled}
                  onClick={() => removeFile(item.id)}
                  aria-label={t('common.remove')}
                >
                  <Trash2 className="h-4 w-4 text-rose-500" strokeWidth={2} />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <Modal
        open={Boolean(previewFile?.previewUrl)}
        onClose={() => setPreviewFile(null)}
        title={previewFile?.name}
        size="lg"
      >
        {previewFile?.previewUrl && (
          <img
            src={previewFile.previewUrl}
            alt={previewFile.name}
            className="mx-auto max-h-[65vh] rounded-xl object-contain"
          />
        )}
      </Modal>
    </div>
  );
}
