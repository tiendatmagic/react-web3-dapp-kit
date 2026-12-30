import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Copy, FileCode, WrapText } from 'lucide-react';
import { useI18n } from '@/core/contexts/i18n.context';
import { TabGroup, type TabOption } from './TabGroup';
import { Tooltip } from './Tooltip';

export interface CodeFile {
  name: string;
  language?: string;
  code: string;
  highlightLines?: number[];
}

export interface CodeBlockProps {
  code?: string;
  language?: string;
  fileName?: string;
  files?: CodeFile[];
  showLineNumbers?: boolean;
  highlightLines?: number[];
  showCopyButton?: boolean;
  collapsible?: boolean;
  maxHeight?: string;
  wrapLines?: boolean;
  className?: string;
}

interface TokenState {
  inTag: boolean;
  inBlockComment: boolean;
  inHtmlComment: boolean;
}

const SCRIPT_KEYWORDS = new Set([
  'const',
  'let',
  'var',
  'function',
  'return',
  'if',
  'else',
  'for',
  'while',
  'import',
  'export',
  'from',
  'class',
  'interface',
  'type',
  'public',
  'private',
  'protected',
  'readonly',
  'async',
  'await',
  'new',
  'this',
  'extends',
  'implements',
  'switch',
  'case',
  'default',
  'try',
  'catch',
  'finally',
  'throw',
  'typeof',
  'instanceof',
  'true',
  'false',
  'null',
  'undefined',
  'boolean',
  'string',
  'number',
  'void',
  'unknown',
  'any',
  'as',
  'in',
  'of',
  'get',
  'set',
]);

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function wrapToken(text: string, type: string): string {
  const safe = escapeHtml(text);
  if (!type || type === 'plain') return safe;
  return `<span class="tok-${type}">${safe}</span>`;
}

function highlightHtmlLine(line: string, state: TokenState): string {
  const out: string[] = [];
  const len = line.length;
  let i = 0;

  while (i < len) {
    if (state.inHtmlComment) {
      const end = line.indexOf('-->', i);
      if (end === -1) {
        out.push(wrapToken(line.slice(i), 'comment'));
        break;
      }
      out.push(wrapToken(line.slice(i, end + 3), 'comment'));
      state.inHtmlComment = false;
      i = end + 3;
      continue;
    }

    if (!state.inTag && line.startsWith('<!--', i)) {
      const end = line.indexOf('-->', i + 4);
      if (end === -1) {
        out.push(wrapToken(line.slice(i), 'comment'));
        state.inHtmlComment = true;
        break;
      }
      out.push(wrapToken(line.slice(i, end + 3), 'comment'));
      i = end + 3;
      continue;
    }

    if (!state.inTag && line[i] === '<' && (line[i + 1] === '/' || /[a-zA-Z!]/.test(line[i + 1] || ''))) {
      const isClosing = line[i + 1] === '/';
      out.push(wrapToken(isClosing ? '</' : '<', 'punct'));
      i += isClosing ? 2 : 1;

      let j = i;
      while (j < len && /[a-zA-Z0-9_:.-]/.test(line[j])) j++;
      if (j > i) {
        out.push(wrapToken(line.slice(i, j), 'tag'));
        i = j;
      }
      state.inTag = true;
      continue;
    }

    if (state.inTag) {
      if (line.startsWith('/>', i)) {
        out.push(wrapToken('/>', 'punct'));
        state.inTag = false;
        i += 2;
        continue;
      }
      if (line[i] === '>') {
        out.push(wrapToken('>', 'punct'));
        state.inTag = false;
        i++;
        continue;
      }
      if (line[i] === '"' || line[i] === "'") {
        const quote = line[i];
        let j = i + 1;
        while (j < len && line[j] !== quote) j++;
        if (j < len) j++;
        out.push(wrapToken(line.slice(i, j), 'string'));
        i = j;
        continue;
      }
      if (line[i] === '=') {
        out.push(wrapToken('=', 'punct'));
        i++;
        continue;
      }
      if (/\s/.test(line[i])) {
        let j = i;
        while (j < len && /\s/.test(line[j])) j++;
        out.push(escapeHtml(line.slice(i, j)));
        i = j;
        continue;
      }
      const attrMatch = /^[a-zA-Z_:][a-zA-Z0-9_:.-]*/.exec(line.slice(i));
      if (attrMatch) {
        out.push(wrapToken(attrMatch[0], 'attr'));
        i += attrMatch[0].length;
        continue;
      }
      out.push(wrapToken(line[i], 'plain'));
      i++;
      continue;
    }

    out.push(escapeHtml(line[i]));
    i++;
  }

  return out.join('');
}

function highlightStyleLine(line: string, state: TokenState): string {
  const out: string[] = [];
  const len = line.length;
  let i = 0;

  while (i < len) {
    if (state.inBlockComment) {
      const end = line.indexOf('*/', i);
      if (end === -1) {
        out.push(wrapToken(line.slice(i), 'comment'));
        break;
      }
      out.push(wrapToken(line.slice(i, end + 2), 'comment'));
      state.inBlockComment = false;
      i = end + 2;
      continue;
    }
    if (line.startsWith('/*', i)) {
      const end = line.indexOf('*/', i + 2);
      if (end === -1) {
        out.push(wrapToken(line.slice(i), 'comment'));
        state.inBlockComment = true;
        break;
      }
      out.push(wrapToken(line.slice(i, end + 2), 'comment'));
      i = end + 2;
      continue;
    }
    if (line.startsWith('//', i)) {
      out.push(wrapToken(line.slice(i), 'comment'));
      break;
    }
    if (line[i] === '"' || line[i] === "'") {
      const quote = line[i];
      let j = i + 1;
      while (j < len) {
        if (line[j] === quote) {
          let slashes = 0;
          let k = j - 1;
          while (k >= i && line[k] === '\\') {
            slashes++;
            k--;
          }
          if (slashes % 2 === 0) break;
        }
        j++;
      }
      if (j < len) j++;
      out.push(wrapToken(line.slice(i, j), 'string'));
      i = j;
      continue;
    }
    if (line[i] === '@') {
      const match = /^@[a-zA-Z-]+/.exec(line.slice(i));
      if (match) {
        out.push(wrapToken(match[0], 'decorator'));
        i += match[0].length;
        continue;
      }
    }
    if (line[i] === '#') {
      const hexMatch = /^#[0-9a-fA-F]{3,8}\b/.exec(line.slice(i));
      if (hexMatch) {
        out.push(wrapToken(hexMatch[0], 'keyword'));
        i += hexMatch[0].length;
        continue;
      }
    }
    const propMatch = /^(--?[a-zA-Z-][a-zA-Z0-9-]*)(?=\s*:)/.exec(line.slice(i));
    if (propMatch) {
      out.push(wrapToken(propMatch[1], 'attr'));
      i += propMatch[1].length;
      continue;
    }
    if (line[i] === '.') {
      const selMatch = /^\.[a-zA-Z_-][a-zA-Z0-9_-]*/.exec(line.slice(i));
      if (selMatch) {
        out.push(wrapToken(selMatch[0], 'tag'));
        i += selMatch[0].length;
        continue;
      }
    }
    if (/[0-9]/.test(line[i])) {
      const numMatch = /^[0-9]+(?:\.[0-9]+)?(?:px|rem|em|%|vh|vw|ms|s|deg|fr)?/.exec(line.slice(i));
      if (numMatch) {
        out.push(wrapToken(numMatch[0], 'number'));
        i += numMatch[0].length;
        continue;
      }
    }
    out.push(escapeHtml(line[i]));
    i++;
  }

  return out.join('');
}

function highlightScriptLine(line: string, state: TokenState): string {
  const out: string[] = [];
  let i = 0;
  const len = line.length;

  while (i < len) {
    if (state.inBlockComment) {
      const end = line.indexOf('*/', i);
      if (end === -1) {
        out.push(wrapToken(line.slice(i), 'comment'));
        break;
      }
      out.push(wrapToken(line.slice(i, end + 2), 'comment'));
      state.inBlockComment = false;
      i = end + 2;
      continue;
    }

    if (line.startsWith('/*', i)) {
      const end = line.indexOf('*/', i + 2);
      if (end === -1) {
        out.push(wrapToken(line.slice(i), 'comment'));
        state.inBlockComment = true;
        break;
      }
      out.push(wrapToken(line.slice(i, end + 2), 'comment'));
      i = end + 2;
      continue;
    }

    if (line[i] === '/' && line[i + 1] === '/') {
      out.push(wrapToken(line.substring(i), 'comment'));
      break;
    }

    if (line[i] === '"' || line[i] === "'" || line[i] === '`') {
      const quote = line[i];
      let j = i + 1;
      while (j < len) {
        if (line[j] === quote) {
          let slashes = 0;
          let k = j - 1;
          while (k >= i && line[k] === '\\') {
            slashes++;
            k--;
          }
          if (slashes % 2 === 0) break;
        }
        j++;
      }
      if (j < len) j++;
      out.push(wrapToken(line.substring(i, j), 'string'));
      i = j;
      continue;
    }

    if (line[i] === '<' && (line[i + 1] === '/' || /[A-Za-z>]/.test(line[i + 1] || ''))) {
      const prevNonSpace = (() => {
        let p = i - 1;
        while (p >= 0 && /\s/.test(line[p])) p--;
        return p >= 0 ? line[p] : '';
      })();
      if (prevNonSpace === '' || /[(=>,{;:?&|!]/.test(prevNonSpace) || line[i + 1] === '/') {
        const isClosing = line[i + 1] === '/';
        const afterOpen = i + (isClosing ? 2 : 1);
        let j = afterOpen;
        while (j < len && /[a-zA-Z0-9_.-]/.test(line[j])) j++;
        if (j > afterOpen || line[afterOpen] === '>') {
          out.push(wrapToken(isClosing ? '</' : '<', 'punct'));
          if (j > afterOpen) {
            out.push(wrapToken(line.slice(afterOpen, j), 'tag'));
          }
          i = j;
          continue;
        }
      }
    }

    if (line.startsWith('/>', i)) {
      out.push(wrapToken('/>', 'punct'));
      i += 2;
      continue;
    }

    if (line[i] === '@' && /[a-zA-Z_]/.test(line[i + 1] || '')) {
      let j = i + 1;
      while (j < len && /[a-zA-Z0-9_]/.test(line[j])) j++;
      out.push(wrapToken(line.substring(i, j), 'decorator'));
      i = j;
      continue;
    }

    if (/[a-zA-Z_$]/.test(line[i])) {
      let j = i;
      while (j < len && /[a-zA-Z0-9_$]/.test(line[j])) j++;
      const word = line.substring(i, j);

      let k = j;
      while (k < len && /\s/.test(line[k])) k++;
      const isFunctionCall = line[k] === '(';
      const isAttrOrKey = line[k] === ':' && !/[?:]/.test(line[k + 1] || '');
      const isPascalCase = /^[A-Z][a-zA-Z0-9_]*$/.test(word);

      if (SCRIPT_KEYWORDS.has(word)) {
        out.push(wrapToken(word, 'keyword'));
      } else if (isFunctionCall) {
        out.push(wrapToken(word, 'function'));
      } else if (isAttrOrKey) {
        out.push(wrapToken(word, 'attr'));
      } else if (isPascalCase) {
        out.push(wrapToken(word, 'type'));
      } else {
        out.push(wrapToken(word, 'plain'));
      }

      i = j;
      continue;
    }

    if (/[0-9]/.test(line[i])) {
      let j = i;
      while (j < len && /[0-9.]/.test(line[j])) j++;
      out.push(wrapToken(line.substring(i, j), 'number'));
      i = j;
      continue;
    }

    out.push(wrapToken(line[i], 'plain'));
    i++;
  }

  return out.join('');
}

function highlightLineSyntax(line: string, lang: string, state: TokenState): string {
  if (!line) return '&nbsp;';
  if (lang === 'html' || lang === 'xml' || lang === 'svg') {
    return highlightHtmlLine(line, state);
  }
  if (lang === 'scss' || lang === 'css') {
    return highlightStyleLine(line, state);
  }
  return highlightScriptLine(line, state);
}

const EMPTY_HIGHLIGHT_LINES: number[] = [];

export function CodeBlock({
  code = '',
  language = 'tsx',
  fileName = '',
  files,
  showLineNumbers = true,
  highlightLines = EMPTY_HIGHLIGHT_LINES,
  showCopyButton = true,
  collapsible = false,
  maxHeight = '560px',
  wrapLines = false,
  className = '',
}: CodeBlockProps) {
  const { t } = useI18n();
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isWrapped, setIsWrapped] = useState(wrapLines);
  const [isCollapsed, setIsCollapsed] = useState(collapsible);
  const copiedTimerRef = useRef<number | null>(null);
  const mountedRef = useRef(true);
  const codeContentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState(0);

  useEffect(() => {
    setIsWrapped(wrapLines);
  }, [wrapLines]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current);
      }
    };
  }, []);

  const fileList = files ?? [];
  const safeActiveIndex = fileList.length > 0 ? Math.min(activeIndex, fileList.length - 1) : 0;
  const currentFile: CodeFile =
    fileList.length > 0
      ? fileList[safeActiveIndex]
      : { name: fileName, language, code, highlightLines };

  const currentCode = currentFile.code || '';
  const currentLanguage = (currentFile.language || language || 'code').toLowerCase();
  const currentFileName = currentFile.name || fileName;
  const activeHighlights = useMemo(
    () => new Set(currentFile.highlightLines ?? highlightLines),
    [currentFile.highlightLines, highlightLines],
  );

  const fileTabs = useMemo<TabOption<number>[]>(
    () =>
      fileList.map((file, index) => ({
        value: index,
        label: file.name,
        icon: <FileCode className="h-3.5 w-3.5" strokeWidth={2} />,
      })),
    [fileList],
  );

  const lineList = useMemo(() => {
    if (!currentCode) return [];
    const lines = currentCode.split('\n');
    const state: TokenState = { inTag: false, inBlockComment: false, inHtmlComment: false };
    return lines.map((lineText, idx) => {
      const lineNum = idx + 1;
      return {
        number: lineNum,
        html: highlightLineSyntax(lineText, currentLanguage, state),
        isHighlighted: activeHighlights.has(lineNum),
      };
    });
  }, [currentCode, currentLanguage, activeHighlights]);

  useEffect(() => {
    if (!collapsible) return;
    const el = codeContentRef.current;
    if (!el) return;
    const measure = () => setContentHeight(el.scrollHeight);
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [collapsible, currentCode, isWrapped, safeActiveIndex]);

  const parsedMaxHeight = useMemo(() => {
    const match = /^(\d+(?:\.\d+)?)px$/i.exec(maxHeight.trim());
    return match ? Number.parseFloat(match[1]) : null;
  }, [maxHeight]);

  const collapsedHeight = contentHeight > 0 ? Math.min(140, contentHeight) : 140;
  const expandedHeight =
    contentHeight > 0
      ? parsedMaxHeight !== null
        ? Math.min(contentHeight, parsedMaxHeight)
        : contentHeight
      : null;

  function triggerCopied() {
    if (!mountedRef.current) return;
    setCopied(true);
    if (copiedTimerRef.current !== null) {
      window.clearTimeout(copiedTimerRef.current);
    }
    copiedTimerRef.current = window.setTimeout(() => {
      if (mountedRef.current) setCopied(false);
      copiedTimerRef.current = null;
    }, 2000);
  }

  function fallbackCopy(text: string) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '0';
    textarea.style.left = '0';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    try {
      textarea.select();
      if (document.execCommand('copy')) {
        triggerCopied();
      }
    } finally {
      document.body.removeChild(textarea);
    }
  }

  function handleCopy() {
    if (!currentCode) return;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(currentCode)
        .then(triggerCopied)
        .catch(() => fallbackCopy(currentCode));
    } else {
      fallbackCopy(currentCode);
    }
  }

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100 text-slate-800 shadow-sm dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100 ${className}`.trim()}
    >
      <div className="flex items-center justify-between gap-2 border-b border-slate-300/60 bg-slate-200/60 px-3 py-2 select-none sm:gap-3 sm:px-4 sm:py-2.5 dark:border-slate-800/80 dark:bg-slate-900/80">
        <div className="no-scrollbar flex min-w-0 flex-1 items-center overflow-x-auto py-0.5">
          {fileList.length > 1 ? (
            <TabGroup
              size="sm"
              options={fileTabs}
              value={safeActiveIndex}
              onChange={(val) => setActiveIndex(val)}
            />
          ) : (
            <div className="flex min-w-0 items-center gap-2 truncate text-xs font-semibold text-slate-700 dark:text-slate-300">
              <FileCode className="h-4 w-4 shrink-0 text-primary" strokeWidth={2} />
              {currentFileName && (
                <span className="max-w-[200px] truncate tracking-wide sm:max-w-none">
                  {currentFileName}
                </span>
              )}
              {currentLanguage && (
                <span className="shrink-0 font-mono text-[10px] font-semibold uppercase text-slate-400 dark:text-slate-500">
                  {currentLanguage}
                </span>
              )}
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <Tooltip content={isWrapped ? t('code_block.unwrap') : t('code_block.wrap')}>
            <button
              type="button"
              onClick={() => setIsWrapped((prev) => !prev)}
              className={`flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium select-none transition-[transform,scale,background-color] duration-150 active:scale-95 ${
                isWrapped
                  ? 'border-primary/40 bg-primary/15 text-primary'
                  : 'border-slate-300/80 bg-slate-300/60 text-slate-700 hover:bg-slate-300/90 hover:text-slate-900 dark:border-slate-700/60 dark:bg-slate-800/90 dark:text-slate-300 dark:hover:bg-slate-700/80 dark:hover:text-white'
              }`}
            >
              <WrapText
                className={`h-3.5 w-3.5 shrink-0 ${isWrapped ? 'text-primary' : ''}`}
                strokeWidth={2}
              />
              <span className="hidden sm:inline">{t('code_block.wrap_short')}</span>
            </button>
          </Tooltip>

          {showCopyButton && (
            <Tooltip content={copied ? t('common.copied') : t('common.copy')}>
              <button
                type="button"
                onClick={handleCopy}
                className={`flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium select-none transition-[transform,scale,background-color] duration-150 active:scale-95 ${
                  copied
                    ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
                    : 'border-slate-300/80 bg-slate-300/60 text-slate-700 hover:bg-slate-300/90 hover:text-slate-900 dark:border-slate-700/60 dark:bg-slate-800/90 dark:text-slate-300 dark:hover:bg-slate-700/80 dark:hover:text-white'
                }`}
              >
                {copied ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 shrink-0 text-emerald-600 animate-icon-pop-in dark:text-emerald-400"
                      strokeWidth={2.5}
                    />
                    <span className="hidden text-emerald-600 sm:inline dark:text-emerald-400">
                      {t('common.copied')}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                    <span className="hidden sm:inline">{t('common.copy')}</span>
                  </>
                )}
              </button>
            </Tooltip>
          )}
        </div>
      </div>

      <div
        className={`relative font-mono text-xs leading-relaxed ${
          collapsible
            ? 'transition-[height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]'
            : ''
        } ${collapsible && isCollapsed ? 'overflow-hidden' : 'overflow-auto'} ${
          isWrapped ? 'whitespace-pre-wrap break-words' : 'whitespace-pre'
        }`}
        style={
          collapsible
            ? {
                height: isCollapsed
                  ? `${collapsedHeight}px`
                  : expandedHeight !== null
                    ? `${expandedHeight}px`
                    : maxHeight,
                maxHeight: isCollapsed ? '140px' : maxHeight,
              }
            : { maxHeight }
        }
      >
        <div ref={codeContentRef} className={`py-3 ${!isWrapped ? 'min-w-max' : ''}`}>
          {lineList.map((line) => (
            <div
              key={line.number}
              className={`flex items-baseline px-4 py-0.5 ${
                line.isHighlighted ? 'border-l-2 border-primary bg-primary/10 pl-3.5' : ''
              }`}
            >
              {showLineNumbers && (
                <span className="w-8 shrink-0 pr-3 text-right font-mono text-[11px] text-slate-400 select-none dark:text-slate-500">
                  {line.number}
                </span>
              )}
              <span
                className="cursor-text font-mono text-slate-800 select-text dark:text-slate-200"
                dangerouslySetInnerHTML={{ __html: line.html }}
              />
            </div>
          ))}
        </div>
      </div>

      {collapsible && (
        <div
          className={`relative flex items-center justify-center select-none ${
            isCollapsed
              ? '-mt-12 bg-gradient-to-t from-slate-100 via-slate-100/90 to-transparent pt-10 pb-3 dark:from-slate-950 dark:via-slate-950/90 dark:to-transparent'
              : 'bg-slate-100/60 px-4 py-2.5 dark:bg-slate-900/40'
          }`}
        >
          <button
            type="button"
            onClick={() => setIsCollapsed((prev) => !prev)}
            className="flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white/90 px-4 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs select-none transition-[transform,scale,background-color] duration-200 hover:bg-white hover:text-primary active:scale-95 dark:border-slate-700/80 dark:bg-slate-800/90 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ChevronDown
              className={`h-3.5 w-3.5 shrink-0 origin-center text-primary transition-transform duration-200 ${
                isCollapsed ? '' : 'rotate-180'
              }`}
              strokeWidth={2.5}
            />
            <span>{isCollapsed ? t('code_block.show_full') : t('code_block.collapse')}</span>
          </button>
        </div>
      )}
    </div>
  );
}
