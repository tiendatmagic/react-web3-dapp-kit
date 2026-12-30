import { useEffect, useRef, useState, type DragEvent } from 'react';
import {
  CheckCircle2,
  CloudUpload,
  Eye,
  File as FileIcon,
  FileArchive,
  FileImage,
  FileText,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';
import { ICON_EXIT_MS, useAnimatedPresence } from '@/core/hooks/useAnimatedPresence';
import { Alert } from '@/shared/components/Alert';
import { Badge } from '@/shared/components/Badge';
import { Button } from '@/shared/components/Button';
import { ImageLightbox } from '@/shared/components/ImageLightbox';
import { ProgressBar } from '@/shared/components/ProgressBar';

export type UploadFileStatus = 'pending' | 'uploading' | 'completed' | 'error';

export interface UploadFileItem {
  id: string;
  file: File;
  name: string;
  size: number;
  type: string;
  previewUrl?: string;
  status?: UploadFileStatus;
  progress?: number;
  errorMessage?: string;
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
  onRetry?: (item: UploadFileItem) => void;
  onClearAll?: () => void;
  className?: string;
}

function matchesAccept(file: File, accept: string): boolean {
  const trimmed = accept.trim();
  if (!trimmed || trimmed === '*' || trimmed === '*/*') return true;
  const rules = trimmed
    .split(',')
    .map((r) => r.trim().toLowerCase())
    .filter(Boolean);
  if (rules.length === 0) return true;
  const fileType = file.type.toLowerCase();
  const fileName = file.name.toLowerCase();
  return rules.some((rule) => {
    if (rule === '*' || rule === '*/*') return true;
    if (rule.startsWith('.')) return fileName.endsWith(rule);
    if (rule.endsWith('/*')) return fileType.startsWith(rule.slice(0, -1));
    return fileType === rule;
  });
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function renderFileIcon(item: UploadFileItem) {
  const type = item.type.toLowerCase();
  const name = item.name.toLowerCase();
  if (type.startsWith('image/')) {
    return <FileImage className="h-4 w-4 text-sky-500" strokeWidth={2} />;
  }
  if (type.includes('zip') || type.includes('tar') || type.includes('rar') || /\.(zip|rar|7z|tar|gz)$/.test(name)) {
    return <FileArchive className="h-4 w-4 text-amber-500" strokeWidth={2} />;
  }
  if (type.includes('pdf') || type.startsWith('text/') || /\.(pdf|txt|md|csv|json|doc|docx)$/.test(name)) {
    return <FileText className="h-4 w-4 text-primary" strokeWidth={2} />;
  }
  return <FileIcon className="h-4 w-4 text-slate-500" strokeWidth={2} />;
}

function UploadCompletedIcon({ active }: { active: boolean }) {
  const { rendered, closing } = useAnimatedPresence(active, ICON_EXIT_MS);
  if (!rendered) return null;
  return (
    <CheckCircle2
      aria-hidden={closing || undefined}
      className={`h-3.5 w-3.5 text-emerald-500 ${
        closing ? 'animate-icon-pop-out pointer-events-none' : 'animate-icon-pop-in'
      }`}
      strokeWidth={2.2}
    />
  );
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
  onRetry,
  onClearAll,
  className = '',
}: FileUploadProps) {
  const { t } = useI18n();
  const inputRef = useRef<HTMLInputElement>(null);
  const urlsRef = useRef<Set<string>>(new Set());
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previewIndex, setPreviewIndex] = useState(0);
  const [previewOpen, setPreviewOpen] = useState(false);

  const imageItems = value.filter((f) => Boolean(f.previewUrl));
  const lightboxImages = imageItems.map((f) => ({
    src: f.previewUrl as string,
    title: f.name,
    subtitle: formatFileSize(f.size),
    downloadName: f.name,
  }));

  useEffect(() => {
    const activeUrls = new Set(value.map((f) => f.previewUrl).filter(Boolean) as string[]);
    for (const url of urlsRef.current) {
      if (!activeUrls.has(url)) {
        URL.revokeObjectURL(url);
        urlsRef.current.delete(url);
      }
    }
    if (previewOpen && imageItems.length === 0) {
      setPreviewOpen(false);
    }
  }, [imageItems.length, previewOpen, value]);

  function openPreviewFor(item: UploadFileItem) {
    const idx = imageItems.findIndex((img) => img.id === item.id);
    if (idx >= 0) {
      setPreviewIndex(idx);
      setPreviewOpen(true);
    }
  }

  useEffect(() => {
    const urls = urlsRef.current;
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
      urls.clear();
    };
  }, []);

  function processFiles(fileList: FileList | null) {
    try {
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
        if (!matchesAccept(file, accept)) {
          setError(t('upload.unsupported_type', { name: file.name, accept }));
          continue;
        }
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
    } finally {
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  function removeFile(id: string) {
    const target = value.find((f) => f.id === id);
    if (target?.previewUrl) {
      URL.revokeObjectURL(target.previewUrl);
      urlsRef.current.delete(target.previewUrl);
    }
    onChange(value.filter((f) => f.id !== id));
  }

  function handleClearAll() {
    value.forEach((item) => {
      if (item.previewUrl) {
        URL.revokeObjectURL(item.previewUrl);
        urlsRef.current.delete(item.previewUrl);
      }
    });
    onChange([]);
    onClearAll?.();
  }

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragging(false);
    processFiles(e.dataTransfer.files);
  }

  const avatarPreview = value[0]?.previewUrl;
  const totalSize = value.reduce((sum, item) => sum + item.size, 0);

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
            className="group relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-slate-300 bg-slate-100 text-slate-400 transition-[background-color,opacity] duration-150 hover:border-primary hover:text-primary disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900"
          >
            {avatarPreview ? (
              <>
                <img src={avatarPreview} alt="Preview" className="h-full w-full object-cover" />
                <span className="absolute inset-0 flex items-center justify-center bg-black/45 text-[11px] font-bold text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100">
                  {t('upload.browse')}
                </span>
              </>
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
          onDragLeave={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setDragging(false);
            }
          }}
          onDrop={handleDrop}
          onClick={() => !disabled && inputRef.current?.click()}
          className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed px-4 py-3 transition-[transform,scale,background-color,box-shadow] duration-150 ${
            disabled ? 'cursor-not-allowed opacity-55' : 'cursor-pointer'
          } ${
            dragging
              ? 'scale-[1.01] border-primary bg-primary/[0.06] ring-4 ring-primary/10'
              : 'border-slate-300 bg-slate-50/70 hover:border-primary/60 dark:border-slate-700 dark:bg-slate-900/50'
          }`}
        >
          <div className="flex min-w-0 items-center gap-3">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                dragging ? 'bg-primary text-white' : 'bg-primary/10 text-primary'
              }`}
            >
              <CloudUpload className="h-5 w-5" strokeWidth={2} />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                {title ?? t('upload.title')}
              </p>
              <p className="truncate text-xs font-medium text-slate-500 dark:text-slate-400">
                {subtitle ?? t('upload.subtitle', { max: maxSizeMB })}
                {accept && accept !== '*' ? ` · ${accept}` : ''}
              </p>
            </div>
          </div>

          <Button
            variant="secondary"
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
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            if (!disabled) setDragging(true);
          }}
          onDragLeave={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
              setDragging(false);
            }
          }}
          onDrop={handleDrop}
          onClick={() => !disabled && inputRef.current?.click()}
          className={`flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-5 py-8 text-center transition-[transform,scale,background-color,box-shadow] duration-150 ${
            disabled ? 'cursor-not-allowed opacity-55' : 'cursor-pointer'
          } ${
            dragging
              ? 'scale-[1.01] border-primary bg-primary/[0.06] ring-4 ring-primary/10'
              : 'border-slate-300/90 bg-slate-50/70 hover:border-primary/60 dark:border-slate-700 dark:bg-slate-900/40'
          }`}
        >
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-xl transition-[background-color] duration-150 ${
              dragging ? 'bg-primary text-white' : 'bg-primary/10 text-primary'
            }`}
          >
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
        <Alert
          type="error"
          variant="accent"
          size="sm"
          dismissible
          onClose={() => setError(null)}
        >
          {error}
        </Alert>
      )}

      {showFileList && value.length > 0 && variant !== 'avatar' && (
        <div className="space-y-2">
          {value.length > 1 && (
            <div className="flex items-center justify-between px-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <span>
                {value.length} · {t('upload.total_size')}:{' '}
                <strong className="tabular-nums text-slate-700 dark:text-slate-200">
                  {formatFileSize(totalSize)}
                </strong>
              </span>
              <button
                type="button"
                disabled={disabled}
                onClick={handleClearAll}
                className="cursor-pointer font-bold text-rose-500 hover:opacity-80 disabled:opacity-40"
              >
                {t('upload.clear_all')}
              </button>
            </div>
          )}

          <ul className="space-y-2">
            {value.map((item) => (
              <li
                key={item.id}
                className="space-y-2 rounded-xl border border-slate-200/70 bg-white px-3 py-2.5 dark:border-slate-800/70 dark:bg-slate-900/60"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    {item.previewUrl ? (
                      <button
                        type="button"
                        onClick={() => openPreviewFor(item)}
                        className="h-10 w-10 shrink-0 cursor-pointer overflow-hidden rounded-lg transition-[transform,scale] duration-150 hover:scale-105"
                        aria-label={t('upload.preview')}
                      >
                        <img
                          src={item.previewUrl}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ) : (
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800">
                        {renderFileIcon(item)}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
                        {item.name}
                      </p>
                      <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                        <Badge variant="neutral" size="sm">
                          {formatFileSize(item.size)}
                        </Badge>
                        <UploadCompletedIcon active={item.status === 'completed'} />
                        {item.status === 'error' && item.errorMessage && (
                          <span className="truncate text-[11px] font-semibold text-rose-500">
                            {item.errorMessage}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    {item.status === 'error' && onRetry && (
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        disabled={disabled}
                        onClick={() => onRetry(item)}
                        aria-label={t('upload.retry')}
                      >
                        <RotateCcw className="h-4 w-4 text-primary" strokeWidth={2} />
                      </Button>
                    )}
                    {item.previewUrl && (
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => openPreviewFor(item)}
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
                </div>

                {item.status === 'uploading' && item.progress !== undefined && (
                  <ProgressBar value={item.progress} size="xs" showValue valuePosition="right" />
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      <ImageLightbox
        open={previewOpen && lightboxImages.length > 0}
        onClose={() => setPreviewOpen(false)}
        images={lightboxImages}
        activeIndex={previewIndex}
        onActiveIndexChange={setPreviewIndex}
      />
    </div>
  );
}
