interface ComponentPreviewProps {
  slug: string;
}

function renderArtwork(slug: string) {
  switch (slug) {
    case 'web3-demo':
      return (
        <div className="relative w-44 space-y-2 rounded-xl border border-slate-200/70 bg-white p-3 shadow-sm dark:border-slate-700/70 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="h-2 w-12 rounded-full bg-slate-200 dark:bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </div>
          <div className="h-4 w-28 rounded-md bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] opacity-90" />
          <div className="flex gap-1.5 pt-0.5">
            <span className="h-4 flex-1 rounded-md bg-slate-100 dark:bg-slate-800" />
            <span className="h-4 w-10 rounded-md bg-[var(--color-primary)]/20" />
          </div>
        </div>
      );
    case 'action-stepper':
      return (
        <div className="relative flex w-44 items-center justify-between">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-primary)] text-[10px] font-black text-white shadow-xs">
            1
          </span>
          <span className="mx-1 h-0.5 flex-1 bg-[var(--color-primary)]" />
          <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[var(--color-primary)] bg-white text-[10px] font-black text-[var(--color-primary)] ring-4 ring-[var(--color-primary)]/15 dark:bg-slate-900">
            2
          </span>
          <span className="mx-1 h-0.5 flex-1 bg-slate-300 dark:bg-slate-700" />
          <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-slate-300 bg-white text-[10px] font-bold text-slate-400 dark:border-slate-700 dark:bg-slate-900">
            3
          </span>
        </div>
      );
    case 'qr-code':
      return (
        <div className="relative grid h-20 w-20 grid-cols-5 gap-1 rounded-xl border border-slate-200/80 bg-white p-2.5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          {[1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1].map(
            (filled, idx) => (
              <span
                key={idx}
                className={`rounded-[2px] ${
                  filled ? 'bg-slate-800 dark:bg-white' : 'bg-slate-200/70 dark:bg-slate-800'
                }`}
              />
            ),
          )}
        </div>
      );
    case 'wallet-controls':
      return (
        <div className="relative flex flex-col items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="flex h-7 items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white px-2.5 shadow-xs dark:border-slate-700 dark:bg-slate-900">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="h-1.5 w-8 rounded-full bg-slate-400 dark:bg-slate-500" />
            </span>
            <span className="h-7 w-12 rounded-lg border border-slate-200/80 bg-white shadow-xs dark:border-slate-700 dark:bg-slate-900" />
          </div>
          <span className="flex h-7 w-32 items-center justify-center rounded-lg bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] shadow-sm">
            <span className="h-1.5 w-16 rounded-full bg-white/85" />
          </span>
        </div>
      );
    case 'input-otp':
      return (
        <div className="relative flex items-center gap-1.5">
          {[5, 8, 2].map((d) => (
            <span
              key={d}
              className="flex h-8 w-7 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-xs font-black text-slate-700 shadow-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              {d}
            </span>
          ))}
          <span className="h-0.5 w-2 rounded-full bg-slate-400" />
          {[9, 1].map((d) => (
            <span
              key={d}
              className="flex h-8 w-7 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-xs font-black text-slate-700 shadow-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              {d}
            </span>
          ))}
          <span className="flex h-8 w-7 items-center justify-center rounded-lg border border-[var(--color-primary)] bg-[var(--color-primary)]/10 ring-2 ring-[var(--color-primary)]/25">
            <span className="h-4 w-0.5 rounded-full bg-[var(--color-primary)]" />
          </span>
        </div>
      );
    case 'form-inputs':
      return (
        <div className="relative w-40 space-y-2">
          <div className="flex h-7 items-center rounded-lg border border-slate-200/80 bg-white px-2.5 dark:border-slate-700 dark:bg-slate-900">
            <span className="h-2 w-16 rounded-full bg-slate-300 dark:bg-slate-600" />
          </div>
          <div className="flex h-7 items-center rounded-lg border border-[var(--color-primary)] bg-white px-2.5 ring-2 ring-[var(--color-primary)]/20 dark:bg-slate-900">
            <span className="h-2 w-20 rounded-full bg-slate-400 dark:bg-slate-500" />
          </div>
          <div className="flex gap-1.5">
            <span className="h-6 flex-1 rounded-lg bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)]" />
            <span className="h-6 w-12 rounded-lg border border-slate-200/80 bg-white dark:border-slate-700 dark:bg-slate-900" />
          </div>
        </div>
      );
    case 'button-group':
      return (
        <div className="relative flex overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <span className="flex h-8 w-12 items-center justify-center bg-[var(--color-primary)]/15 text-[11px] font-extrabold text-[var(--color-primary)]">
            7D
          </span>
          <span className="flex h-8 w-12 items-center justify-center border-l border-slate-200/70 text-[11px] font-bold text-slate-500 dark:border-slate-700">
            30D
          </span>
          <span className="flex h-8 w-12 items-center justify-center border-l border-slate-200/70 text-[11px] font-bold text-slate-500 dark:border-slate-700">
            90D
          </span>
        </div>
      );
    case 'select':
      return (
        <div className="relative w-36 space-y-1.5">
          <div className="flex h-7 items-center justify-between rounded-lg border border-[var(--color-primary)] bg-white px-2.5 shadow-xs dark:bg-slate-900">
            <span className="h-2 w-16 rounded-full bg-slate-400 dark:bg-slate-500" />
            <span className="-mt-1 h-2 w-2 rotate-45 border-r-2 border-b-2 border-slate-400" />
          </div>
          <div className="space-y-1 rounded-lg border border-slate-200/80 bg-white p-1.5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <div className="flex h-3.5 items-center rounded bg-[var(--color-primary)]/15 px-1.5">
              <span className="h-1.5 w-14 rounded-full bg-[var(--color-primary)]/70" />
            </div>
            <div className="flex h-3.5 items-center rounded px-1.5">
              <span className="h-1.5 w-16 rounded-full bg-slate-200 dark:bg-slate-700" />
            </div>
            <div className="flex h-3.5 items-center rounded px-1.5">
              <span className="h-1.5 w-12 rounded-full bg-slate-200 dark:bg-slate-700" />
            </div>
          </div>
        </div>
      );
    case 'search-input':
      return (
        <div className="relative flex h-9 w-40 items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-3 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <span className="h-3.5 w-3.5 shrink-0 rounded-full border-2 border-[var(--color-primary)]" />
          <span className="h-2 flex-1 rounded-full bg-slate-200 dark:bg-slate-700" />
          <span className="h-4 w-4 rounded-full bg-slate-100 dark:bg-slate-800" />
        </div>
      );
    case 'autocomplete':
      return (
        <div className="relative w-40 space-y-1.5">
          <div className="flex h-7 items-center gap-1.5 rounded-lg border border-[var(--color-primary)] bg-white px-2.5 dark:bg-slate-900">
            <span className="h-2.5 w-2.5 rounded-full border-2 border-slate-400" />
            <span className="h-2 w-12 rounded-full bg-slate-400 dark:bg-slate-500" />
            <span className="h-3.5 w-0.5 bg-[var(--color-primary)]" />
          </div>
          <div className="space-y-1 rounded-lg border border-slate-200/80 bg-white p-1.5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center justify-between rounded bg-[var(--color-primary)]/12 px-1.5 py-1">
              <span className="h-1.5 w-16 rounded-full bg-[var(--color-primary)]" />
              <span className="h-2 w-6 rounded bg-emerald-500/60" />
            </div>
            <div className="flex items-center justify-between rounded px-1.5 py-1">
              <span className="h-1.5 w-14 rounded-full bg-slate-300 dark:bg-slate-600" />
              <span className="h-2 w-5 rounded bg-slate-200 dark:bg-slate-700" />
            </div>
          </div>
        </div>
      );
    case 'chip-input':
      return (
        <div className="relative flex w-44 flex-wrap items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white p-2 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <span className="rounded-md bg-[var(--color-primary)]/15 px-2 py-0.5 text-[10px] font-bold text-[var(--color-primary)]">
            BSC ×
          </span>
          <span className="rounded-md bg-[var(--color-secondary)]/15 px-2 py-0.5 text-[10px] font-bold text-[var(--color-secondary)]">
            ETH ×
          </span>
          <span className="h-2 w-10 rounded-full bg-slate-200 dark:bg-slate-700" />
        </div>
      );
    case 'switch':
      return (
        <div className="relative flex items-center gap-3">
          <div className="flex h-6.5 w-12 items-center rounded-full bg-slate-300 p-1 dark:bg-slate-700">
            <span className="h-4.5 w-4.5 rounded-full bg-white shadow-xs" />
          </div>
          <div className="flex h-6.5 w-12 items-center justify-end rounded-full bg-[var(--color-primary)] p-1 shadow-sm">
            <span className="h-4.5 w-4.5 rounded-full bg-white shadow-xs" />
          </div>
        </div>
      );
    case 'radio':
      return (
        <div className="relative w-32 space-y-2">
          <div className="flex items-center gap-2">
            <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full border-2 border-[var(--color-primary)] bg-white dark:bg-slate-900">
              <span className="h-2 w-2 rounded-full bg-[var(--color-primary)]" />
            </span>
            <span className="h-2 flex-1 rounded-full bg-slate-400 dark:bg-slate-500" />
          </div>
          <div className="flex items-center gap-2">
            <span className="h-4.5 w-4.5 rounded-full border-2 border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900" />
            <span className="h-2 w-16 rounded-full bg-slate-300 dark:bg-slate-700" />
          </div>
          <div className="flex items-center gap-2">
            <span className="h-4.5 w-4.5 rounded-full border-2 border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900" />
            <span className="h-2 w-20 rounded-full bg-slate-300 dark:bg-slate-700" />
          </div>
        </div>
      );
    case 'checkbox':
      return (
        <div className="relative w-32 space-y-2">
          <div className="flex items-center gap-2">
            <span className="flex h-4.5 w-4.5 items-center justify-center rounded-md bg-[var(--color-primary)] shadow-xs">
              <svg viewBox="0 0 16 16" className="h-3 w-3 text-white" fill="none">
                <path
                  d="M3.5 8.5L6.5 11.5L12.5 4.5"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="h-2 flex-1 rounded-full bg-slate-400 dark:bg-slate-500" />
          </div>
          <div className="flex items-center gap-2">
            <span className="h-4.5 w-4.5 rounded-md border-2 border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900" />
            <span className="h-2 w-16 rounded-full bg-slate-300 dark:bg-slate-700" />
          </div>
        </div>
      );
    case 'slider':
      return (
        <div className="relative w-40 space-y-3">
          <div className="relative h-2 rounded-full bg-white shadow-inner dark:bg-slate-900">
            <div className="absolute inset-y-0 left-0 w-2/3 rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)]" />
            <span className="absolute top-1/2 left-2/3 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--color-primary)] bg-white shadow-md" />
          </div>
          <div className="relative h-2 rounded-full bg-white shadow-inner dark:bg-slate-900">
            <div className="absolute inset-y-0 left-0 w-2/5 rounded-full bg-[var(--color-secondary)]/80" />
            <span className="absolute top-1/2 left-2/5 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--color-secondary)] bg-white shadow-sm" />
          </div>
        </div>
      );
    case 'date-picker':
      return (
        <div className="relative w-32 rounded-xl border border-slate-200/80 bg-white p-2 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="h-1.5 w-10 rounded-full bg-slate-400" />
            <span className="h-1.5 w-4 rounded-full bg-[var(--color-primary)]" />
          </div>
          <div className="grid grid-cols-5 gap-1">
            {Array.from({ length: 15 }).map((_, i) => (
              <span
                key={i}
                className={`h-2.5 rounded-[3px] ${
                  i === 7 ? 'bg-[var(--color-primary)]' : 'bg-slate-200/80 dark:bg-slate-800'
                }`}
              />
            ))}
          </div>
        </div>
      );
    case 'date-time-range':
      return (
        <div className="relative w-40 rounded-xl border border-slate-200/80 bg-white p-2.5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <div className="mb-2 flex items-center gap-1.5">
            <span className="h-2 w-12 rounded-full bg-slate-300 dark:bg-slate-700" />
            <span className="h-0.5 w-2 bg-slate-400" />
            <span className="h-2 w-12 rounded-full bg-[var(--color-primary)]/70" />
          </div>
          <div className="grid grid-cols-6 gap-1">
            {Array.from({ length: 12 }).map((_, i) => (
              <span
                key={i}
                className={`h-2.5 rounded-[3px] ${
                  i === 2 || i === 8
                    ? 'bg-[var(--color-primary)]'
                    : i > 2 && i < 8
                      ? 'bg-[var(--color-primary)]/25'
                      : 'bg-slate-200/70 dark:bg-slate-800'
                }`}
              />
            ))}
          </div>
        </div>
      );
    case 'time-picker':
      return (
        <div className="relative flex w-32 items-center justify-center gap-2 rounded-xl border border-slate-200/80 bg-white px-3 py-2.5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <span className="rounded-lg bg-[var(--color-primary)]/15 px-2 py-1 font-mono text-sm font-black text-[var(--color-primary)]">
            09
          </span>
          <span className="font-mono text-sm font-black text-slate-400">:</span>
          <span className="rounded-lg bg-slate-100 px-2 py-1 font-mono text-sm font-black text-slate-700 dark:bg-slate-800 dark:text-slate-200">
            30
          </span>
        </div>
      );
    case 'file-upload':
      return (
        <div className="relative flex h-20 w-40 flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-[var(--color-primary)]/50 bg-white/80 dark:bg-slate-900/80">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--color-primary)]/15 text-[var(--color-primary)]">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 16V4m0 0l-4 4m4-4l4 4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="h-1.5 w-20 rounded-full bg-slate-300 dark:bg-slate-700" />
        </div>
      );
    case 'avatar':
      return (
        <div className="relative flex -space-x-2.5">
          {['bg-[var(--color-primary)]', 'bg-[var(--color-secondary)]', 'bg-slate-500'].map((bg, i) => (
            <span
              key={i}
              className={`flex h-10 w-10 items-center justify-center rounded-full border-2 border-white text-xs font-black text-white shadow-sm dark:border-slate-900 ${bg}`}
            >
              {['RW', 'TS', '+5'][i]}
            </span>
          ))}
        </div>
      );
    case 'badge':
      return (
        <div className="relative flex flex-wrap items-center justify-center gap-1.5 px-2">
          <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
            Active
          </span>
          <span className="rounded-full bg-[var(--color-primary)]/15 px-2.5 py-0.5 text-[10px] font-bold text-[var(--color-primary)]">
            Mainnet
          </span>
          <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-400">
            Pending
          </span>
        </div>
      );
    case 'card':
      return (
        <div className="relative w-40 space-y-2 rounded-xl border border-slate-200/80 bg-white p-3 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <span className="block h-2.5 w-20 rounded-full bg-slate-700 dark:bg-slate-200" />
          <span className="block h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-700" />
          <span className="block h-1.5 w-4/5 rounded-full bg-slate-200 dark:bg-slate-700" />
          <span className="mt-1 block h-5 w-16 rounded-md bg-[var(--color-primary)]/20" />
        </div>
      );
    case 'code-block':
      return (
        <div className="relative w-44 overflow-hidden rounded-xl border border-slate-200/80 bg-white p-2.5 font-mono text-[9px] leading-relaxed shadow-sm dark:border-slate-700/60 dark:bg-slate-900">
          <div className="mb-1.5 flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
            <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </div>
          <div className="text-slate-700 dark:text-slate-200">
            <span className="tok-keyword">const</span>{' '}
            <span className="tok-attr">demo</span>{' '}
            <span className="tok-punct">=</span>{' '}
            <span className="tok-string">&apos;ok&apos;</span>;
          </div>
          <div className="text-slate-500 dark:text-slate-400">
            <span className="tok-punct">&lt;</span>
            <span className="tok-tag">Button</span>{' '}
            <span className="tok-punct">/&gt;</span>
          </div>
        </div>
      );
    case 'empty-state':
      return (
        <div className="relative flex flex-col items-center gap-1.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white shadow-xs dark:border-slate-700 dark:bg-slate-900">
            <span className="h-4 w-4 rounded-full border-2 border-dashed border-slate-300 dark:border-slate-600" />
          </span>
          <span className="h-2 w-16 rounded-full bg-slate-400 dark:bg-slate-500" />
          <span className="h-1.5 w-24 rounded-full bg-slate-300 dark:bg-slate-700" />
        </div>
      );
    case 'key-value-list':
      return (
        <div className="relative w-44 space-y-2 rounded-xl border border-slate-200/80 bg-white p-3 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          {[1, 2, 3].map((row) => (
            <div key={row} className="flex items-center justify-between">
              <span className="h-1.5 w-12 rounded-full bg-slate-300 dark:bg-slate-600" />
              <span className="h-1.5 w-14 rounded-full bg-slate-700 dark:bg-slate-300" />
            </div>
          ))}
        </div>
      );
    case 'stat-card':
      return (
        <div className="relative w-40 space-y-1.5 rounded-xl border border-slate-200/80 bg-white p-3 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <span className="h-1.5 w-12 rounded-full bg-slate-300 dark:bg-slate-600" />
            <span className="h-4 w-4 rounded-md bg-[var(--color-primary)]/15" />
          </div>
          <div className="text-lg font-black text-slate-900 dark:text-white">$24.8K</div>
          <span className="inline-block h-1.5 w-10 rounded-full bg-emerald-500" />
        </div>
      );
    case 'table':
      return (
        <div className="relative w-44 overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <div className="grid grid-cols-3 gap-1 border-b border-slate-200/70 bg-slate-100 p-1.5 dark:border-slate-800 dark:bg-slate-800">
            <span className="h-1.5 rounded-full bg-slate-400" />
            <span className="h-1.5 rounded-full bg-slate-400" />
            <span className="h-1.5 rounded-full bg-slate-400" />
          </div>
          {[0, 1, 2].map((r) => (
            <div key={r} className="grid grid-cols-3 gap-1 p-1.5">
              <span className="h-1.5 rounded-full bg-slate-300 dark:bg-slate-700" />
              <span className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800" />
              <span className="h-1.5 rounded-full bg-[var(--color-primary)]/50" />
            </div>
          ))}
        </div>
      );
    case 'timeline':
      return (
        <div className="relative w-36 space-y-2.5 pl-4">
          <span className="absolute top-1.5 bottom-1.5 left-1.5 w-0.5 bg-slate-300 dark:bg-slate-700" />
          {[true, false, false].map((active, i) => (
            <div key={i} className="relative flex items-center gap-2">
              <span
                className={`absolute -left-3.5 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-slate-900 ${
                  active ? 'bg-[var(--color-primary)]' : 'bg-slate-300 dark:bg-slate-600'
                }`}
              />
              <span className="h-2 w-24 rounded-full bg-slate-300 dark:bg-slate-700" />
            </div>
          ))}
        </div>
      );
    case 'alert':
      return (
        <div className="relative flex w-44 items-center gap-2.5 rounded-xl border border-slate-200/80 border-l-4 border-l-[var(--color-primary)] bg-white p-2.5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <span className="h-6 w-6 shrink-0 rounded-full bg-[var(--color-primary)]/15" />
          <div className="flex-1 space-y-1.5">
            <span className="block h-2 w-20 rounded-full bg-slate-600 dark:bg-slate-300" />
            <span className="block h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-700" />
          </div>
        </div>
      );
    case 'drawer':
      return (
        <div className="relative flex h-20 w-44 overflow-hidden rounded-xl border border-slate-200/80 bg-slate-300/60 shadow-sm dark:border-slate-700 dark:bg-slate-800/80">
          <div className="flex-1" />
          <div className="w-16 space-y-1.5 bg-white p-2 shadow-md dark:bg-slate-900">
            <span className="block h-2 w-8 rounded-full bg-[var(--color-primary)]" />
            <span className="block h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-700" />
            <span className="block h-1.5 w-4/5 rounded-full bg-slate-200 dark:bg-slate-700" />
          </div>
        </div>
      );
    case 'dropdown-menu':
      return (
        <div className="relative w-36 space-y-1 rounded-xl border border-slate-200/80 bg-white p-1.5 shadow-md dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center gap-2 rounded-lg bg-[var(--color-primary)]/12 px-2 py-1">
            <span className="h-2 w-2 rounded-full bg-[var(--color-primary)]" />
            <span className="h-1.5 w-14 rounded-full bg-[var(--color-primary)]/80" />
          </div>
          <div className="flex items-center gap-2 px-2 py-1">
            <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-600" />
            <span className="h-1.5 w-16 rounded-full bg-slate-300 dark:bg-slate-600" />
          </div>
          <div className="flex items-center gap-2 px-2 py-1">
            <span className="h-2 w-2 rounded-full bg-rose-400" />
            <span className="h-1.5 w-12 rounded-full bg-rose-300/80" />
          </div>
        </div>
      );
    case 'modal':
      return (
        <div className="relative w-36 space-y-2 rounded-xl border border-slate-200/80 bg-white p-3 shadow-lg dark:border-slate-700 dark:bg-slate-900">
          <span className="block h-2 w-16 rounded-full bg-slate-700 dark:bg-slate-200" />
          <span className="block h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-700" />
          <div className="flex justify-end gap-1 pt-1">
            <span className="h-4 w-8 rounded bg-slate-200 dark:bg-slate-700" />
            <span className="h-4 w-10 rounded bg-[var(--color-primary)]" />
          </div>
        </div>
      );
    case 'popover':
      return (
        <div className="relative flex flex-col items-center gap-1.5">
          <div className="w-32 space-y-1 rounded-xl border border-slate-200/80 bg-white p-2 shadow-md dark:border-slate-700 dark:bg-slate-900">
            <span className="block h-1.5 w-16 rounded-full bg-slate-600 dark:bg-slate-300" />
            <span className="block h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-700" />
          </div>
          <span className="h-5 w-16 rounded-lg bg-[var(--color-primary)]/20" />
        </div>
      );
    case 'progress-bar':
      return (
        <div className="relative w-40 space-y-2.5">
          <div className="h-2.5 overflow-hidden rounded-full bg-white shadow-inner dark:bg-slate-900">
            <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)]" />
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-white shadow-inner dark:bg-slate-900">
            <div className="h-full w-2/5 rounded-full bg-emerald-500" />
          </div>
        </div>
      );
    case 'skeleton':
      return (
        <div className="relative flex w-40 items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white p-2.5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <span className="h-8 w-8 shrink-0 rounded-full bg-slate-200 dark:bg-slate-700" />
          <div className="flex-1 space-y-1.5">
            <span className="block h-2 w-20 rounded-full bg-slate-200 dark:bg-slate-700" />
            <span className="block h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800" />
          </div>
        </div>
      );
    case 'toast':
      return (
        <div className="relative flex w-44 items-center gap-2 rounded-xl border border-emerald-500/30 bg-white p-2.5 shadow-md dark:bg-slate-900">
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-black text-white">
            ✓
          </span>
          <span className="h-2 flex-1 rounded-full bg-slate-400 dark:bg-slate-500" />
        </div>
      );
    case 'tooltip':
      return (
        <div className="relative flex flex-col items-center gap-1.5">
          <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-[10px] font-bold text-white shadow-md dark:bg-slate-100 dark:text-slate-900">
            Hint text
          </span>
          <span className="h-6 w-20 rounded-lg border border-slate-200/80 bg-white shadow-xs dark:border-slate-700 dark:bg-slate-900" />
        </div>
      );
    case 'breadcrumb':
      return (
        <div className="relative flex items-center gap-1.5 rounded-xl border border-slate-200/80 bg-white px-3 py-2 shadow-xs dark:border-slate-700 dark:bg-slate-900">
          <span className="h-2 w-8 rounded-full bg-slate-300 dark:bg-slate-600" />
          <span className="text-[10px] text-slate-400">›</span>
          <span className="h-2 w-10 rounded-full bg-slate-300 dark:bg-slate-600" />
          <span className="text-[10px] text-slate-400">›</span>
          <span className="h-2 w-12 rounded-full bg-[var(--color-primary)]" />
        </div>
      );
    case 'copy-to-clipboard':
      return (
        <div className="relative flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-3 py-2 font-mono text-[10px] font-bold text-slate-600 shadow-xs dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
          <span>0x71C...89A</span>
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[var(--color-primary)]/15 text-[var(--color-primary)]">
            <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.5">
              <rect x="9" y="9" width="13" height="13" rx="2" />
              <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
            </svg>
          </span>
        </div>
      );
    case 'pagination':
      return (
        <div className="relative flex items-center gap-1.5">
          {['‹', '1', '2', '3', '›'].map((label, i) => (
            <span
              key={label}
              className={`flex h-7 w-7 items-center justify-center rounded-lg text-[11px] font-bold shadow-xs ${
                i === 2
                  ? 'bg-[var(--color-primary)] text-white'
                  : 'border border-slate-200/80 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-900'
              }`}
            >
              {label}
            </span>
          ))}
        </div>
      );
    case 'speed-dial':
      return (
        <div className="relative flex flex-col items-center gap-1.5">
          <span className="h-5 w-5 rounded-full border border-slate-200/80 bg-white shadow-xs dark:border-slate-700 dark:bg-slate-900" />
          <span className="h-6 w-6 rounded-full border border-slate-200/80 bg-white shadow-xs dark:border-slate-700 dark:bg-slate-900" />
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] text-sm font-black text-white shadow-md">
            +
          </span>
        </div>
      );
    case 'tab-group':
      return (
        <div className="relative flex items-center gap-1 rounded-xl border border-slate-200/80 bg-slate-100 p-1 shadow-xs dark:border-slate-700 dark:bg-slate-900">
          <span className="rounded-lg bg-white px-3 py-1 text-[10px] font-black text-[var(--color-primary)] shadow-xs dark:bg-slate-800">
            Tab 1
          </span>
          <span className="px-3 py-1 text-[10px] font-bold text-slate-400">Tab 2</span>
          <span className="px-3 py-1 text-[10px] font-bold text-slate-400">Tab 3</span>
        </div>
      );
    case 'accordion':
      return (
        <div className="relative w-44 space-y-1.5">
          <div className="space-y-1.5 rounded-xl border border-slate-200/80 bg-white p-2.5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <span className="h-2 w-16 rounded-full bg-[var(--color-primary)]" />
              <span className="h-2 w-2 rotate-225 border-r-2 border-b-2 border-[var(--color-primary)]" />
            </div>
            <span className="block h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-700" />
          </div>
          <div className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-2.5 py-2 shadow-xs dark:border-slate-700 dark:bg-slate-900">
            <span className="h-1.5 w-14 rounded-full bg-slate-300 dark:bg-slate-600" />
            <span className="h-1.5 w-1.5 rotate-45 border-r-2 border-b-2 border-slate-400" />
          </div>
        </div>
      );
    case 'divider':
      return (
        <div className="relative flex w-44 items-center gap-2">
          <span className="h-px flex-1 bg-slate-400/60" />
          <span className="text-[10px] font-bold text-slate-500">OR</span>
          <span className="h-px flex-1 bg-slate-400/60" />
        </div>
      );
    case 'page-headers':
      return (
        <div className="relative w-44 space-y-1.5 overflow-hidden rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] p-3 shadow-sm">
          <span className="block h-2.5 w-20 rounded-full bg-white/90" />
          <span className="block h-1.5 w-32 rounded-full bg-white/60" />
          <span className="mt-1 block h-4 w-14 rounded-md bg-white/25" />
        </div>
      );
    case 'ripple':
      return (
        <div className="relative flex h-16 w-40 items-center justify-center overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <span className="h-12 w-12 rounded-full bg-[var(--color-primary)]/15" />
          <span className="absolute h-7 w-7 rounded-full bg-[var(--color-primary)]/25" />
          <span className="absolute h-2.5 w-2.5 rounded-full bg-[var(--color-primary)]" />
        </div>
      );
    case 'command-palette':
      return (
        <div className="relative w-44 overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center justify-between border-b border-slate-200/70 px-2.5 py-2 dark:border-slate-800">
            <span className="h-2 w-20 rounded-full bg-slate-300 dark:bg-slate-600" />
            <span className="rounded border border-slate-200 bg-slate-100 px-1 py-0.5 font-mono text-[8px] font-bold text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
              Esc
            </span>
          </div>
          <div className="space-y-1 p-1.5">
            <div className="flex items-center gap-1.5 rounded-lg bg-[var(--color-primary)]/15 px-2 py-1.5">
              <span className="h-2.5 w-2.5 rounded bg-[var(--color-primary)]/70" />
              <span className="h-2 w-20 rounded-full bg-[var(--color-primary)]" />
            </div>
            <div className="flex items-center gap-1.5 rounded-lg px-2 py-1.5">
              <span className="h-2.5 w-2.5 rounded bg-slate-200 dark:bg-slate-700" />
              <span className="h-2 w-16 rounded-full bg-slate-300 dark:bg-slate-600" />
            </div>
          </div>
        </div>
      );
    case 'kbd':
      return (
        <div className="relative flex items-center gap-2">
          <span className="inline-flex min-h-[28px] min-w-[38px] items-center justify-center rounded-md border border-slate-200 bg-white px-2 font-mono text-[11px] font-bold text-slate-700 shadow-[0_2px_0_0_rgba(148,163,184,0.65)] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:shadow-[0_2px_0_0_rgba(2,6,23,0.9)]">
            Ctrl
          </span>
          <span className="text-xs font-bold text-slate-400">+</span>
          <span className="inline-flex min-h-[28px] min-w-[28px] items-center justify-center rounded-md border border-slate-200 bg-white px-2 font-mono text-[11px] font-bold text-slate-700 shadow-[0_2px_0_0_rgba(148,163,184,0.65)] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:shadow-[0_2px_0_0_rgba(2,6,23,0.9)]">
            K
          </span>
          <span className="inline-flex min-h-[28px] min-w-[28px] items-center justify-center rounded-md border border-[var(--color-primary)]/40 bg-[var(--color-primary)]/10 px-2 font-mono text-[11px] font-bold text-[var(--color-primary)] shadow-[0_2px_0_0_rgba(13,148,136,0.35)]">
            ⇧
          </span>
        </div>
      );
    case 'scroll-reveal':
      return (
        <div className="relative flex items-end gap-2">
          <span className="h-6 w-8 rounded-lg bg-[var(--color-primary)]/30" />
          <span className="h-10 w-8 rounded-lg bg-[var(--color-primary)]/60" />
          <span className="flex h-14 w-8 items-center justify-center rounded-lg bg-[var(--color-primary)] text-[10px] font-black text-white">
            99
          </span>
        </div>
      );
    case 'popconfirm':
      return (
        <div className="relative flex flex-col items-center gap-1.5">
          <div className="w-32 space-y-2 rounded-xl border border-slate-200/80 bg-white p-2.5 shadow-md dark:border-slate-700 dark:bg-slate-900">
            <div className="flex items-center gap-1.5">
              <span className="h-3.5 w-3.5 rounded-md bg-rose-500/20" />
              <span className="h-2 flex-1 rounded-full bg-slate-300 dark:bg-slate-600" />
            </div>
            <div className="flex justify-end gap-1">
              <span className="h-3.5 w-7 rounded bg-slate-200 dark:bg-slate-700" />
              <span className="h-3.5 w-7 rounded bg-rose-500" />
            </div>
          </div>
          <span className="h-5 w-14 rounded-lg bg-rose-500/15 border border-rose-500/30" />
        </div>
      );
    case 'rating':
      return (
        <div className="relative flex items-center gap-1.5">
          {[1, 2, 3, 4, 5].map((n) => (
            <span
              key={n}
              className={`h-6 w-6 rounded-md ${
                n <= 4
                  ? 'bg-amber-400 shadow-xs'
                  : 'bg-slate-300/70 dark:bg-slate-700'
              }`}
              style={{
                clipPath:
                  'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
              }}
            />
          ))}
        </div>
      );
    case 'image-lightbox':
      return (
        <div className="relative flex w-44 flex-col items-center gap-2 rounded-xl bg-slate-900 p-2.5 shadow-md">
          <div className="h-14 w-full rounded-lg bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] opacity-90" />
          <div className="flex gap-1.5">
            <span className="h-3 w-5 rounded border border-white/70 bg-white/30" />
            <span className="h-3 w-5 rounded bg-white/15" />
            <span className="h-3 w-5 rounded bg-white/15" />
          </div>
        </div>
      );
    case 'tree-view':
      return (
        <div className="relative w-40 space-y-1.5 rounded-xl border border-slate-200/80 bg-white p-3 shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded bg-[var(--color-primary)]/40" />
            <span className="h-2 w-16 rounded-full bg-slate-400 dark:bg-slate-500" />
          </div>
          <div className="flex items-center gap-1.5 pl-4">
            <span className="h-2.5 w-2.5 rounded bg-[var(--color-primary)]" />
            <span className="h-2 w-14 rounded-full bg-[var(--color-primary)]/60" />
          </div>
          <div className="flex items-center gap-1.5 pl-4">
            <span className="h-2.5 w-2.5 rounded bg-slate-200 dark:bg-slate-700" />
            <span className="h-2 w-12 rounded-full bg-slate-300 dark:bg-slate-600" />
          </div>
        </div>
      );
    case 'carousel':
      return (
        <div className="relative flex h-20 w-44 flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] p-3 shadow-md">
          <div className="space-y-1.5">
            <span className="block h-2 w-10 rounded-full bg-white/35" />
            <span className="block h-2.5 w-24 rounded-full bg-white/85" />
          </div>
          <div className="flex items-center justify-center gap-1">
            <span className="h-1.5 w-4 rounded-full bg-white" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/45" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/45" />
          </div>
        </div>
      );
    default:
      return (
        <div className="relative h-14 w-28 rounded-xl border border-slate-200/80 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900" />
      );
  }
}

export function ComponentPreview({ slug }: ComponentPreviewProps) {
  return (
    <div className="pointer-events-none relative flex h-36 w-full items-center justify-center overflow-hidden rounded-t-xl bg-slate-200/70 p-4 select-none dark:bg-slate-800/70">
      <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent dark:from-white/5 dark:to-transparent" />
      {renderArtwork(slug)}
    </div>
  );
}
