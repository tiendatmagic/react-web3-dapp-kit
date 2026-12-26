import { useMemo } from "react";
import {
  ConnectButton,
  darkTheme,
  lightTheme,
  useActiveWalletChain,
} from "thirdweb/react";
import {
  DEFAULT_CHAIN,
  SUPPORTED_CHAINS,
  getConfiguredChain,
} from "@/core/config/chains.config";
import {
  supportedWallets,
  thirdwebClient,
} from "@/core/config/thirdweb.config";
import { SUPPORTED_WALLET_TOKENS } from "@/core/config/tokens.config";
import { useTheme } from "@/core/contexts/theme.context";
import { useI18n } from "@/core/contexts/i18n.context";
import { APP_CONFIG } from "@/core/config/app.config";
import { buttonClasses } from "@/shared/components/Button";

interface ConnectWalletButtonProps {
  label?: string;
  className?: string;
}

const BRAND_PRIMARY = APP_CONFIG.brandPrimary;
const BRAND_SECONDARY = APP_CONFIG.brandSecondary;

export function ConnectWalletButton({
  label,
  className,
}: ConnectWalletButtonProps) {
  const { theme } = useTheme();
  const { lang, t } = useI18n();
  const activeChain = useActiveWalletChain();
  const targetChain = getConfiguredChain(activeChain?.id) ?? DEFAULT_CHAIN;

  const thirdwebTheme = useMemo(() => {
    const sharedColors = {
      primaryButtonBg: BRAND_PRIMARY,
      primaryButtonText: "#ffffff",
      accentButtonBg: BRAND_PRIMARY,
      accentButtonText: "#ffffff",
      accentText: BRAND_PRIMARY,
      selectedTextBg: "rgba(13, 148, 136, 0.12)",
      selectedTextColor: BRAND_PRIMARY,
      danger: "#f43f5e",
      success: "#10b981",
    };

    if (theme === "dark") {
      return darkTheme({
        fontFamily: "Quicksand, sans-serif",
        colors: {
          ...sharedColors,
          modalBg: "#0f172a",
          tertiaryBg: "rgba(2, 6, 23, 0.6)",
          borderColor: "rgba(30, 41, 59, 0.8)",
          separatorLine: "rgba(30, 41, 59, 0.8)",
          primaryText: "#f8fafc",
          secondaryText: "#94a3b8",
          secondaryButtonBg: "#1e293b",
          secondaryButtonHoverBg: "#334155",
          secondaryButtonText: "#f1f5f9",
          connectedButtonBg: "rgba(15, 23, 42, 0.6)",
          connectedButtonBgHover: "#1e293b",
          inputAutofillBg: "#0f172a",
          scrollbarBg: "#1e293b",
          skeletonBg: "#1e293b",
          tooltipBg: "#1e293b",
          tooltipText: "#f8fafc",
        },
      });
    }

    return lightTheme({
      fontFamily: "Quicksand, sans-serif",
      colors: {
        ...sharedColors,
        modalBg: "#ffffff",
        tertiaryBg: "#f1f5f9",
        borderColor: "rgba(226, 232, 240, 0.8)",
        separatorLine: "rgba(226, 232, 240, 0.8)",
        primaryText: "#0f172a",
        secondaryText: "#64748b",
        secondaryButtonBg: "#f1f5f9",
        secondaryButtonHoverBg: "#e2e8f0",
        secondaryButtonText: "#0f172a",
        connectedButtonBg: "#ffffff",
        connectedButtonBgHover: "#f1f5f9",
        inputAutofillBg: "#f1f5f9",
        scrollbarBg: "#e2e8f0",
        skeletonBg: "#e2e8f0",
        tooltipBg: "#0f172a",
        tooltipText: "#f8fafc",
      },
    });
  }, [theme]);

  return (
    <ConnectButton
      client={thirdwebClient}
      wallets={supportedWallets}
      chain={targetChain}
      chains={SUPPORTED_CHAINS}
      supportedTokens={SUPPORTED_WALLET_TOKENS}
      theme={thirdwebTheme}
      locale={lang === "vi" ? "vi_VN" : "en_US"}
      connectButton={{
        label: label ?? t("wallet.connect"),
        className: buttonClasses({ variant: "primary", className }),
        style: {
          backgroundImage: `linear-gradient(to right, ${BRAND_PRIMARY}, ${BRAND_SECONDARY})`,
          color: "#ffffff",
        },
      }}
      detailsButton={{
        className: buttonClasses({ variant: "outline" }),
      }}
      switchButton={{
        className: buttonClasses({ variant: "danger-light" }),
      }}
      connectModal={{
        size: "wide",
        title: t("wallet.modal_title"),
        showThirdwebBranding: false,
      }}
    />
  );
}
