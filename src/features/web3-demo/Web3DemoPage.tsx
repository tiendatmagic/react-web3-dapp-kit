import { Wallet } from 'lucide-react';
import { useActiveAccount } from 'thirdweb/react';
import { useI18n } from '@/core/contexts/i18n.context';
import {
  Breadcrumb,
  Card,
  ConnectWalletButton,
  EmptyState,
  PageHeader,
} from '@/shared/components';
import type { AppRoute } from '@/shared/layout/Header';
import { SendTransactionCard } from './components/SendTransactionCard';
import { SignMessageCard } from './components/SignMessageCard';
import { WalletInfoCard } from './components/WalletInfoCard';

interface Web3DemoPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function Web3DemoPage({ onNavigate }: Web3DemoPageProps) {
  const { t } = useI18n();
  const account = useActiveAccount();

  return (
    <div className="space-y-6">
      <Breadcrumb
        items={[{ label: t('nav.web3_demo') }]}
        onHomeClick={() => onNavigate('home')}
      />

      <PageHeader
        title={t('web3_demo.title')}
        description={t('web3_demo.subtitle')}
      />

      {!account ? (
        <Card className="mx-auto max-w-2xl py-8">
          <EmptyState
            icon={<Wallet className="h-7 w-7" strokeWidth={2} />}
            title={t('wallet.not_connected_title')}
            description={t('wallet.not_connected_desc')}
          >
            <div className="mt-4">
              <ConnectWalletButton />
            </div>
          </EmptyState>
        </Card>
      ) : (
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <WalletInfoCard />
          </div>
          <div className="space-y-6 lg:col-span-7">
            <SendTransactionCard />
            <SignMessageCard />
          </div>
        </div>
      )}
    </div>
  );
}
