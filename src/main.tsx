import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ThirdwebProvider } from 'thirdweb/react';
import { installRpcFallback } from '@/core/config/rpc-fallback';
import { CommandPaletteProvider } from '@/core/contexts/command-palette.context';
import { I18nProvider } from '@/core/contexts/i18n.context';
import { NetworkProvider } from '@/core/contexts/network.context';
import { ThemeProvider } from '@/core/contexts/theme.context';
import { ToastProvider } from '@/core/contexts/toast.context';
import { TxModalProvider } from '@/core/contexts/tx-modal.context';
import App from '@/App';
import '@/index.css';

installRpcFallback();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider>
      <ThemeProvider>
        <ThirdwebProvider>
          <NetworkProvider>
            <ToastProvider>
              <TxModalProvider>
                <CommandPaletteProvider>
                  <App />
                </CommandPaletteProvider>
              </TxModalProvider>
            </ToastProvider>
          </NetworkProvider>
        </ThirdwebProvider>
      </ThemeProvider>
    </I18nProvider>
  </StrictMode>,
);
