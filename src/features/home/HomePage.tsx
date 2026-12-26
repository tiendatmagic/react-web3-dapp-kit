import {
  ArrowRight,
  Cpu,
  Globe,
  Layers,
  Palette,
  RefreshCw,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { useActiveWalletChain } from 'thirdweb/react';
import { DEFAULT_CHAIN, getChainLabel } from '@/core/config/chains.config';
import { useI18n } from '@/core/contexts/i18n.context';
import { useBnbUsdPrice } from '@/core/hooks/useBnbUsdPrice';
import {
  Button,
  Card,
  PageHeroBanner,
  ScrollReveal,
  SectionHeader,
  Timeline,
  type PageHeroMetric,
  type TimelineItem,
} from '@/shared/components';
import type { AppRoute } from '@/shared/layout/Header';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { t } = useI18n();
  const activeChain = useActiveWalletChain();
  const targetChainId = activeChain?.id ?? DEFAULT_CHAIN.id;
  const { priceUsd, isLoading: isPriceLoading } = useBnbUsdPrice(targetChainId);

  const heroMetrics: PageHeroMetric[] = [
    {
      key: 'network',
      label: t('home.metric_network'),
      value: getChainLabel(targetChainId),
      sub: t('home.metric_network_sub'),
    },
    {
      key: 'bnb-price',
      label: t('home.metric_bnb_price'),
      value:
        priceUsd !== null
          ? `$${priceUsd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
          : isPriceLoading
            ? '...'
            : '—',
      sub: priceUsd !== null ? t('home.metric_bnb_sub_live') : t('home.metric_bnb_sub_loading'),
    },
    {
      key: 'components',
      label: t('home.metric_components'),
      value: '36',
      sub: t('home.metric_components_sub'),
    },
  ];

  const features = [
    {
      key: 'f1',
      icon: Wallet,
      title: t('home.f1_title'),
      desc: t('home.f1_desc'),
    },
    {
      key: 'f2',
      icon: RefreshCw,
      title: t('home.f2_title'),
      desc: t('home.f2_desc'),
    },
    {
      key: 'f3',
      icon: ShieldCheck,
      title: t('home.f3_title'),
      desc: t('home.f3_desc'),
    },
    {
      key: 'f4',
      icon: Palette,
      title: t('home.f4_title'),
      desc: t('home.f4_desc'),
    },
    {
      key: 'f5',
      icon: Globe,
      title: t('home.f5_title'),
      desc: t('home.f5_desc'),
    },
    {
      key: 'f6',
      icon: Layers,
      title: t('home.f6_title'),
      desc: t('home.f6_desc'),
    },
  ];

  const quickStartItems: TimelineItem[] = [
    {
      id: 'qs1',
      title: t('home.qs1_title'),
      description: t('home.qs1_desc'),
      time: t('home.qs1_time'),
      status: 'success',
    },
    {
      id: 'qs2',
      title: t('home.qs2_title'),
      description: t('home.qs2_desc'),
      time: t('home.qs2_time'),
      status: 'primary',
      active: true,
    },
    {
      id: 'qs3',
      title: t('home.qs3_title'),
      description: t('home.qs3_desc'),
      time: t('home.qs3_time'),
      status: 'neutral',
    },
  ];

  return (
    <div className="space-y-8">
      <PageHeroBanner
        icon={<Cpu className="h-6 w-6" strokeWidth={2} />}
        eyebrow={t('home.eyebrow')}
        title={t('home.title')}
        description={t('home.subtitle')}
        metrics={heroMetrics}
        actions={
          <>
            <Button variant="primary" onClick={() => onNavigate('web3-demo')}>
              <Wallet className="h-4 w-4" strokeWidth={2} />
              {t('home.cta_demo')}
            </Button>
            <Button variant="outline" onClick={() => onNavigate('components')}>
              {t('home.cta_components')}
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Button>
          </>
        }
      />

      <ScrollReveal>
        <section className="space-y-4">
          <SectionHeader
            eyebrow={t('home.features_eyebrow')}
            title={t('home.features_title')}
            description={t('home.features_subtitle')}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ key, icon: Icon, title, desc }) => (
              <Card key={key} className="flex flex-col gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary dark:bg-primary/15">
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    {title}
                  </h3>
                  <p className="text-xs leading-relaxed font-medium text-slate-500 sm:text-sm dark:text-slate-400">
                    {desc}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal delayMs={80}>
        <section className="space-y-4">
          <SectionHeader
            eyebrow={t('home.quickstart_eyebrow')}
            title={t('home.quickstart_title')}
            description={t('home.quickstart_subtitle')}
          />

          <Card>
            <Timeline items={quickStartItems} />
          </Card>
        </section>
      </ScrollReveal>
    </div>
  );
}
