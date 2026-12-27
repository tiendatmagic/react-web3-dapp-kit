import { useState } from 'react';
import { Card, ImageLightbox, type LightboxImage } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

function makeSvgDataUri(title: string, c1: string, c2: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs>
    <rect width="800" height="500" fill="url(#g)"/>
    <circle cx="640" cy="120" r="140" fill="rgba(255,255,255,0.14)"/>
    <circle cx="150" cy="400" r="180" fill="rgba(255,255,255,0.08)"/>
    <text x="60" y="255" font-family="sans-serif" font-size="44" font-weight="700" fill="#fff">${title}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const DEMO_IMAGES: LightboxImage[] = [
  {
    src: makeSvgDataUri('DeFi Portfolio UI', '#0d9488', '#0284c7'),
    title: 'DeFi Portfolio UI',
    subtitle: 'Dashboard Overview · 800 × 500',
    downloadName: 'defi-portfolio.svg',
  },
  {
    src: makeSvgDataUri('Cross-Chain Bridge', '#0284c7', '#4f46e5'),
    title: 'Cross-Chain Bridge',
    subtitle: 'Multi-Chain Flow · 800 × 500',
    downloadName: 'cross-chain-bridge.svg',
  },
  {
    src: makeSvgDataUri('Staking Vault Card', '#0f766e', '#0369a1'),
    title: 'Staking Vault Card',
    subtitle: 'Yield Analytics · 800 × 500',
    downloadName: 'staking-vault.svg',
  },
];

function ImageLightboxDemo() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  return (
    <Card className="space-y-4">
      <div>
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Fullscreen Gallery Lightbox
        </h2>
        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
          Bấm vào ảnh bất kỳ để mở gallery. Hỗ trợ phím tắt ←/→, +/-, 0, R, Escape và lăn chuột zoom.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {DEMO_IMAGES.map((img, idx) => (
          <button
            key={img.title}
            type="button"
            onClick={() => {
              setIndex(idx);
              setOpen(true);
            }}
            className="group relative aspect-[16/10] cursor-pointer overflow-hidden rounded-xl border border-slate-200/70 shadow-xs transition-[transform,scale,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800/70"
          >
            <img
              src={img.src}
              alt={img.title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      <ImageLightbox
        open={open}
        onClose={() => setOpen(false)}
        images={DEMO_IMAGES}
        activeIndex={index}
        onActiveIndexChange={setIndex}
        footerMeta="Phím tắt: ← / → chuyển ảnh · + / - zoom · R xoay · 0 đặt lại · Esc đóng"
      />
    </Card>
  );
}

export const imageLightboxDemoEntry: ComponentDemoEntry = {
  fileName: 'ImageLightboxDemo.tsx',
  Demo: ImageLightboxDemo,
  code: `import { useState } from 'react';
import { Button, ImageLightbox } from '@/shared/components';

const IMAGES = [
  { src: '/img-1.png', title: 'Ảnh 1', subtitle: 'Mô tả' },
  { src: '/img-2.png', title: 'Ảnh 2', subtitle: 'Mô tả' },
];

export function ImageLightboxDemo() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Mở Gallery</Button>
      <ImageLightbox
        open={open}
        onClose={() => setOpen(false)}
        images={IMAGES}
        activeIndex={index}
        onActiveIndexChange={setIndex}
      />
    </>
  );
}`,
};
