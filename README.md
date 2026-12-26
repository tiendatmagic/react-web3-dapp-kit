# React Web3 Wallet

Reusable starter kit for building modern Web3 dApps with **React 19**, **Vite 6**, **TypeScript**, **Tailwind CSS v4**, and **thirdweb v5**.

## Features

- **Wallet Onboarding (`thirdweb` v5):** MetaMask, Trust Wallet, Binance Web3 Wallet, OKX Wallet, Coinbase Wallet, and Google In-App Wallet.
- **Multi-Chain EVM Setup (7 networks):** Mainnet (Ethereum `1`, Arbitrum One `42161`, Avalanche C-Chain `43114`, BNB Smart Chain `56`) and Testnet (Arbitrum Sepolia `421614`, Avalanche Fuji `43113`, BSC Testnet `97`), toggleable via `VITE_ENABLE_TESTNET`.
- **RPC Auto-Fallback:** Automatic failover across healthy public RPC endpoints on timeout, network error, or HTTP 401/403/408/429/5xx.
- **Transaction Engine (`useExecuteContractTx`):** Double-click lock, auto network switch, instant `txHash` toast with explorer link, background receipt tracking, and standardized error mapping.
- **Chainlink Price Feed Hook (`useBnbUsdPrice`):** Real-time BNB/USD price directly from Chainlink on-chain feeds.
- **Design System:** `Quicksand` font, `#0d9488` / `#0284c7` palette, 12px max radius, GPU-safe transition whitelist, instant Light/Dark mode switching.
- **i18n (EN/VI):** Type-safe JSON dictionaries with `useI18n()`.
- **Sidebar + Header Layout & Component Catalog:** Collapsible sidebar (**Home** & **Web3 Demo**), searchable/filterable UI Components library on `/`, and dedicated `/components/:slug` demo routes with a **Show Code** tab displaying usage demo code.
- **56 Shared UI Components:** Imported cleanly from `@/shared/components` (including `CodeBlock`, `CommandPalette`, and `Kbd`).
- **Command Palette (Ctrl+K / ⌘K):** Global quick search for pages, components, theme/language toggles, and wallet disconnect, with `G H` / `G W` navigation shortcuts.

## Project Structure

```text
src/
├── core/
│   ├── config/      # app.config, chains.config, component-catalog.config, rpc-fallback, thirdweb.config, tokens.config
│   ├── contexts/    # command-palette, i18n, theme, toast, tx-modal providers
│   ├── hooks/       # useExecuteContractTx, useBnbUsdPrice
│   ├── i18n/        # en.json, vi.json, i18n.types.ts
│   └── utils/       # blockchain.utils, scroll-lock.utils, web3-error.utils
├── features/
│   ├── home/        # UI Components catalog with search, category filter & ComponentPreview cards
│   ├── web3-demo/   # Wallet dashboard, send native tx, sign message
│   └── components/  # ComponentDetailPage, ComponentDocShell & pages/ (48 standalone demo pages with Show Code)
└── shared/
    ├── components/  # 56 reusable UI & Web3 components (barrel index.ts)
    └── layout/      # Collapsible Sidebar (with mobile drawer) & sticky glass Header
```

## Getting Started

1. Copy `.env.example` to `.env` and fill in `VITE_THIRDWEB_CLIENT_ID` from the [thirdweb Dashboard](https://thirdweb.com/dashboard).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```
