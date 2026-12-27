import { useMemo, useRef } from 'react';
import { Download, Loader2, RefreshCw } from 'lucide-react';
import { APP_CONFIG } from '@/core/config/app.config';
import { useI18n } from '@/core/contexts/i18n.context';
import { Button } from '@/shared/components/Button';
import { CopyToClipboard } from '@/shared/components/CopyToClipboard';
import {
  generateQrMatrix,
  type QrErrorCorrectionLevel,
  type QrMatrix,
} from '@/shared/components/qr-encoder';

export type QrStatus = 'active' | 'loading' | 'expired';
export type QrDotStyle = 'square' | 'rounded';

export interface QRCodeProps {
  value: string;
  size?: number;
  level?: QrErrorCorrectionLevel;
  margin?: number;
  dotStyle?: QrDotStyle;
  fgColor?: string;
  bgColor?: string;
  centerLogoUrl?: string;
  showAppLogo?: boolean;
  status?: QrStatus;
  label?: string;
  downloadable?: boolean;
  copyable?: boolean;
  fileName?: string;
  onRefresh?: () => void;
  className?: string;
}

export function QRCode({
  value,
  size = 180,
  level = 'M',
  margin = 2,
  dotStyle = 'square',
  fgColor = '#0f172a',
  bgColor = '#ffffff',
  centerLogoUrl,
  showAppLogo = false,
  status = 'active',
  label,
  downloadable = false,
  copyable = false,
  fileName = 'qr-code',
  onRefresh,
  className = '',
}: QRCodeProps) {
  const { t } = useI18n();
  const svgRef = useRef<SVGSVGElement>(null);

  const effectiveLogo = centerLogoUrl || (showAppLogo ? APP_CONFIG.logoPath : '');

  const { matrix, error } = useMemo<{ matrix: QrMatrix | null; error: string | null }>(() => {
    if (!value) return { matrix: null, error: null };
    try {
      const m = generateQrMatrix(value, effectiveLogo ? 'H' : level);
      return { matrix: m, error: null };
    } catch (err) {
      return {
        matrix: null,
        error: err instanceof Error ? err.message : 'QR encode failed',
      };
    }
  }, [effectiveLogo, level, value]);

  const moduleCount = matrix ? matrix.size + margin * 2 : 0;
  const logoSize = Math.round(size * 0.22);

  function handleDownload() {
    const svgEl = svgRef.current;
    if (!svgEl || status !== 'active') return;
    let url = '';
    try {
      const serializer = new XMLSerializer();
      const svgString = serializer.serializeToString(svgEl);
      const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      url = URL.createObjectURL(svgBlob);
      const img = new Image();
      img.onload = () => {
        try {
          const scale = 2;
          const canvas = document.createElement('canvas');
          canvas.width = size * scale;
          canvas.height = size * scale;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.fillStyle = bgColor;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            const pngUrl = canvas.toDataURL('image/png');
            const link = document.createElement('a');
            link.href = pngUrl;
            link.download = `${fileName}.png`;
            link.click();
          }
        } finally {
          URL.revokeObjectURL(url);
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
      };
      img.src = url;
    } catch {
      if (url) URL.revokeObjectURL(url);
    }
  }

  return (
    <div className={`inline-flex flex-col items-center gap-3 ${className}`.trim()}>
      <div
        className="relative inline-flex items-center justify-center overflow-hidden rounded-xl border border-slate-200/70 p-2.5 shadow-xs dark:border-slate-800/70"
        style={{ backgroundColor: bgColor, width: size + 22, height: size + 22 }}
      >
        {matrix ? (
          <svg
            ref={svgRef}
            width={size}
            height={size}
            viewBox={`0 0 ${moduleCount} ${moduleCount}`}
            shapeRendering={dotStyle === 'square' ? 'crispEdges' : 'geometricPrecision'}
            role="img"
            aria-label={label || 'QR Code'}
          >
            <rect width={moduleCount} height={moduleCount} fill={bgColor} />
            {matrix.modules.map((row, rIdx) =>
              row.map((cell, cIdx) => {
                if (!cell) return null;
                const x = cIdx + margin;
                const y = rIdx + margin;
                if (dotStyle === 'rounded') {
                  return (
                    <rect
                      key={`${rIdx}-${cIdx}`}
                      x={x + 0.06}
                      y={y + 0.06}
                      width={0.88}
                      height={0.88}
                      rx={0.28}
                      fill={fgColor}
                    />
                  );
                }
                return (
                  <rect
                    key={`${rIdx}-${cIdx}`}
                    x={x}
                    y={y}
                    width={1}
                    height={1}
                    fill={fgColor}
                  />
                );
              }),
            )}
          </svg>
        ) : (
          <div className="flex h-full w-full items-center justify-center px-3 text-center text-xs font-semibold text-slate-500">
            {error || t('qr.empty')}
          </div>
        )}

        {matrix && effectiveLogo && status === 'active' && (
          <div
            className="pointer-events-none absolute flex items-center justify-center rounded-lg bg-white p-1 shadow-sm"
            style={{ width: logoSize, height: logoSize }}
          >
            <img
              src={effectiveLogo}
              alt="QR logo"
              className="h-full w-full rounded-md object-contain"
            />
          </div>
        )}

        {status === 'loading' && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/85 backdrop-blur-xs">
            <Loader2 className="h-7 w-7 animate-spin text-primary" strokeWidth={2.2} />
          </div>
        )}

        {status === 'expired' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-white/92 p-3 text-center backdrop-blur-xs">
            <span className="text-xs font-bold text-slate-700">{t('qr.expired')}</span>
            {onRefresh && (
              <Button variant="primary" size="sm" onClick={onRefresh}>
                <RefreshCw className="h-3.5 w-3.5" strokeWidth={2} />
                {t('common.refresh')}
              </Button>
            )}
          </div>
        )}
      </div>

      {label && (
        <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
          {label}
        </span>
      )}

      {(downloadable || copyable) && matrix && status === 'active' && (
        <div className="flex items-center gap-2">
          {copyable && <CopyToClipboard text={value} size="sm" title={t('common.copy')} />}
          {downloadable && (
            <Button variant="outline" size="sm" onClick={handleDownload}>
              <Download className="h-3.5 w-3.5" strokeWidth={2} />
              {t('common.download')}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
