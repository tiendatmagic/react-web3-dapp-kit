import { useState } from 'react';
import { useToast } from '@/core/contexts/toast.context';
import { Card, Carousel, Switch, type CarouselSlide } from '@/shared/components';
import type { ComponentDemoEntry } from '@/features/components/types';

const SLIDES: CarouselSlide[] = [
  {
    id: 'multi-chain',
    badge: 'Multi-Chain',
    title: '7 mạng EVM sẵn sàng hoạt động',
    subtitle: 'Chuyển nhanh Ethereum, BNB Chain, Arbitrum và Avalanche kèm RPC auto-fallback.',
    gradient: 'linear-gradient(135deg, #0d9488 0%, #0284c7 100%)',
    actionLabel: 'Khám phá ngay',
  },
  {
    id: 'security',
    badge: 'Smart UX',
    title: 'Bộ UI Components tối ưu 60–120fps',
    subtitle: 'Hơn 60 shared components viết thuần React + Tailwind v4, lazy-load theo route.',
    gradient: 'linear-gradient(135deg, #0284c7 0%, #4f46e5 100%)',
    actionLabel: 'Xem chi tiết',
  },
  {
    id: 'dark-mode',
    badge: 'Theme',
    title: 'Light / System / Dark tức thì',
    subtitle: 'Đồng bộ prefers-color-scheme của hệ điều hành không trễ màu.',
    gradient: 'linear-gradient(135deg, #0f766e 0%, #0369a1 100%)',
    actionLabel: 'Thử nghiệm',
  },
];

function CarouselDemo() {
  const { showToast } = useToast();
  const [autoplay, setAutoplay] = useState(true);
  const [loop, setLoop] = useState(true);

  return (
    <Card className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Interactive Carousel
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Hỗ trợ vuốt chuột/cảm ứng, phím ←/→, tự chạy kèm pauseOnHover và nút CTA.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Switch type="inline" checked={autoplay} onChange={setAutoplay} label="Autoplay" />
          <Switch type="inline" checked={loop} onChange={setLoop} label="Loop" />
        </div>
      </div>

      <Carousel
        slides={SLIDES}
        autoplay={autoplay}
        loop={loop}
        intervalMs={4000}
        onSlideAction={(slide) => showToast(`${slide.actionLabel}: ${slide.title}`, 'info')}
      />
    </Card>
  );
}

export const carouselDemoEntry: ComponentDemoEntry = {
  fileName: 'CarouselDemo.tsx',
  Demo: CarouselDemo,
  code: `import { Carousel, type CarouselSlide } from '@/shared/components';

const SLIDES: CarouselSlide[] = [
  { title: 'Slide 1', subtitle: 'Mô tả ngắn gọn', actionLabel: 'Xem thêm' },
  { title: 'Slide 2', subtitle: 'Mô tả ngắn gọn', actionLabel: 'Khám phá' },
];

export function CarouselDemo() {
  return <Carousel slides={SLIDES} autoplay loop intervalMs={4000} />;
}`,
};
