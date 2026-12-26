import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ThirdwebProvider } from 'thirdweb/react';
import { installBscRpcFallback } from '@/core/config/rpc-fallback';
import { I18nProvider } from '@/core/contexts/i18n.context';
import { ThemeProvider } from '@/core/contexts/theme.context';
import { ToastProvider } from '@/core/contexts/toast.context';
import { TxModalProvider } from '@/core/contexts/tx-modal.context';
import App from '@/App';
import '@/index.css';

installBscRpcFallback();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider>
      <ThemeProvider>
        <ThirdwebProvider>
          <ToastProvider>
            <TxModalProvider>
              <App />
            </TxModalProvider>
          </ToastProvider>
        </ThirdwebProvider>
      </ThemeProvider>
    </I18nProvider>
  </StrictMode>,
);
