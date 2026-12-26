export type ComponentCategory =
  | 'web3'
  | 'form'
  | 'data'
  | 'feedback'
  | 'navigation'
  | 'utility';

export interface ComponentCatalogItem {
  readonly slug: string;
  readonly route: string;
  readonly title: string;
  readonly descKey: string;
  readonly category: ComponentCategory;
  readonly keywords: readonly string[];
  readonly isFeatured?: boolean;
}

export const COMPONENT_CATEGORIES: readonly { id: 'all' | ComponentCategory; labelKey: string }[] = [
  { id: 'all', labelKey: 'catalog.all_categories' },
  { id: 'data', labelKey: 'catalog.categories.data' },
  { id: 'feedback', labelKey: 'catalog.categories.feedback' },
  { id: 'form', labelKey: 'catalog.categories.form' },
  { id: 'navigation', labelKey: 'catalog.categories.navigation' },
  { id: 'utility', labelKey: 'catalog.categories.utility' },
  { id: 'web3', labelKey: 'catalog.categories.web3' },
];

const RAW_COMPONENT_CATALOG: readonly ComponentCatalogItem[] = [
  {
    slug: 'web3-demo',
    route: '/web3-demo',
    title: 'Web3 Wallet Demo',
    descKey: 'catalog.items.web3_demo',
    category: 'web3',
    keywords: ['wallet', 'web3', 'metamask', 'send', 'sign', 'network', 'balance', 'vi'],
    isFeatured: true,
  },
  {
    slug: 'action-stepper',
    route: '/components/action-stepper',
    title: 'Action Stepper',
    descKey: 'catalog.items.action_stepper',
    category: 'web3',
    keywords: ['stepper', 'steps', 'approve', 'transaction', 'erc20', 'web3', 'buoc'],
  },
  {
    slug: 'qr-code',
    route: '/components/qr-code',
    title: 'QR Code',
    descKey: 'catalog.items.qr_code',
    category: 'web3',
    keywords: ['qr', 'qrcode', 'wallet', 'receive', 'scan', 'svg', 'web3', 'ma qr'],
  },
  {
    slug: 'wallet-controls',
    route: '/components/wallet-controls',
    title: 'Wallet Controls',
    descKey: 'catalog.items.wallet_controls',
    category: 'web3',
    keywords: ['wallet', 'connect', 'network', 'chain', 'theme', 'language', 'ket noi'],
  },
  {
    slug: 'autocomplete',
    route: '/components/autocomplete',
    title: 'Autocomplete',
    descKey: 'catalog.items.autocomplete',
    category: 'form',
    keywords: ['autocomplete', 'combobox', 'suggest', 'typeahead', 'search', 'goi y'],
  },
  {
    slug: 'button-group',
    route: '/components/button-group',
    title: 'Button Group',
    descKey: 'catalog.items.button_group',
    category: 'form',
    keywords: ['button', 'group', 'toggle', 'toolbar', 'segment', 'nhom nut'],
  },
  {
    slug: 'checkbox',
    route: '/components/checkbox',
    title: 'Checkbox',
    descKey: 'catalog.items.checkbox',
    category: 'form',
    keywords: ['checkbox', 'check', 'tick', 'indeterminate', 'agree'],
  },
  {
    slug: 'chip-input',
    route: '/components/chip-input',
    title: 'Chip / Tag Input',
    descKey: 'catalog.items.chip_input',
    category: 'form',
    keywords: ['chip', 'tag', 'input', 'token', 'multi', 'enter', 'nhap tag'],
  },
  {
    slug: 'date-picker',
    route: '/components/date-picker',
    title: 'Date Picker',
    descKey: 'catalog.items.date_picker',
    category: 'form',
    keywords: ['date', 'calendar', 'picker', 'time', 'ngay'],
  },
  {
    slug: 'date-time-range',
    route: '/components/date-time-range',
    title: 'Date Time Range',
    descKey: 'catalog.items.date_time_range',
    category: 'form',
    keywords: ['datetime', 'range', 'presets', 'time', 'khoang ngay', 'thoi gian'],
  },
  {
    slug: 'file-upload',
    route: '/components/file-upload',
    title: 'File Upload',
    descKey: 'catalog.items.file_upload',
    category: 'form',
    keywords: ['upload', 'file', 'image', 'dropzone', 'drag', 'tai len'],
  },
  {
    slug: 'form-inputs',
    route: '/components/form-inputs',
    title: 'Form Inputs & Buttons',
    descKey: 'catalog.items.form_inputs',
    category: 'form',
    keywords: ['input', 'textarea', 'password', 'button', 'form', 'field', 'nhap lieu', 'nut'],
  },
  {
    slug: 'input-otp',
    route: '/components/input-otp',
    title: 'Input OTP',
    descKey: 'catalog.items.input_otp',
    category: 'form',
    keywords: ['otp', 'pin', 'code', '2fa', 'verify', 'ma pin'],
  },
  {
    slug: 'radio',
    route: '/components/radio',
    title: 'Radio Group',
    descKey: 'catalog.items.radio',
    category: 'form',
    keywords: ['radio', 'option', 'choice', 'lua chon'],
  },
  {
    slug: 'search-input',
    route: '/components/search-input',
    title: 'Search Input',
    descKey: 'catalog.items.search_input',
    category: 'form',
    keywords: ['search', 'filter', 'find', 'clear', 'tim kiem'],
  },
  {
    slug: 'select',
    route: '/components/select',
    title: 'Select',
    descKey: 'catalog.items.select',
    category: 'form',
    keywords: ['select', 'dropdown', 'multi', 'search', 'chon'],
  },
  {
    slug: 'slider',
    route: '/components/slider',
    title: 'Slider',
    descKey: 'catalog.items.slider',
    category: 'form',
    keywords: ['slider', 'range', 'value', 'thanh keo'],
  },
  {
    slug: 'switch',
    route: '/components/switch',
    title: 'Switch',
    descKey: 'catalog.items.switch',
    category: 'form',
    keywords: ['switch', 'toggle', 'boolean', 'cong tac'],
  },
  {
    slug: 'time-picker',
    route: '/components/time-picker',
    title: 'Time Picker',
    descKey: 'catalog.items.time_picker',
    category: 'form',
    keywords: ['time', 'picker', 'hour', 'minute', 'gio', 'phut', 'thoi gian'],
  },
  {
    slug: 'avatar',
    route: '/components/avatar',
    title: 'Avatar',
    descKey: 'catalog.items.avatar',
    category: 'data',
    keywords: ['avatar', 'profile', 'group', 'status', 'anh dai dien'],
  },
  {
    slug: 'badge',
    route: '/components/badge',
    title: 'Badge',
    descKey: 'catalog.items.badge',
    category: 'data',
    keywords: ['badge', 'tag', 'chip', 'status', 'nhan'],
  },
  {
    slug: 'card',
    route: '/components/card',
    title: 'Card',
    descKey: 'catalog.items.card',
    category: 'data',
    keywords: ['card', 'panel', 'surface', 'container', 'the'],
  },
  {
    slug: 'code-block',
    route: '/components/code-block',
    title: 'Code Block',
    descKey: 'catalog.items.code_block',
    category: 'data',
    keywords: ['code', 'snippet', 'highlight', 'syntax', 'copy', 'ma nguon'],
  },
  {
    slug: 'empty-state',
    route: '/components/empty-state',
    title: 'Empty State',
    descKey: 'catalog.items.empty_state',
    category: 'data',
    keywords: ['empty', 'placeholder', 'no data', 'trong'],
  },
  {
    slug: 'key-value-list',
    route: '/components/key-value-list',
    title: 'Key Value List',
    descKey: 'catalog.items.key_value_list',
    category: 'data',
    keywords: ['key', 'value', 'list', 'detail', 'summary', 'danh sach'],
  },
  {
    slug: 'stat-card',
    route: '/components/stat-card',
    title: 'Stat Card',
    descKey: 'catalog.items.stat_card',
    category: 'data',
    keywords: ['stat', 'metric', 'kpi', 'card', 'thong ke'],
  },
  {
    slug: 'table',
    route: '/components/table',
    title: 'Data Table',
    descKey: 'catalog.items.table',
    category: 'data',
    keywords: ['table', 'grid', 'sort', 'selectable', 'bang'],
  },
  {
    slug: 'timeline',
    route: '/components/timeline',
    title: 'Timeline',
    descKey: 'catalog.items.timeline',
    category: 'data',
    keywords: ['timeline', 'activity', 'history', 'feed', 'dong thoi gian'],
  },
  {
    slug: 'alert',
    route: '/components/alert',
    title: 'Alert',
    descKey: 'catalog.items.alert',
    category: 'feedback',
    keywords: ['alert', 'banner', 'notice', 'warning', 'error', 'thong bao'],
  },
  {
    slug: 'drawer',
    route: '/components/drawer',
    title: 'Drawer',
    descKey: 'catalog.items.drawer',
    category: 'feedback',
    keywords: ['drawer', 'sheet', 'panel', 'ngan keo'],
  },
  {
    slug: 'dropdown-menu',
    route: '/components/dropdown-menu',
    title: 'Dropdown Menu',
    descKey: 'catalog.items.dropdown_menu',
    category: 'feedback',
    keywords: ['dropdown', 'menu', 'actions', 'context', 'xuat hien'],
  },
  {
    slug: 'modal',
    route: '/components/modal',
    title: 'Modal & Confirm',
    descKey: 'catalog.items.modal',
    category: 'feedback',
    keywords: ['modal', 'dialog', 'confirm', 'delete', 'popup', 'hop thoai'],
  },
  {
    slug: 'popover',
    route: '/components/popover',
    title: 'Popover',
    descKey: 'catalog.items.popover',
    category: 'feedback',
    keywords: ['popover', 'overlay', 'floating', 'click', 'hover'],
  },
  {
    slug: 'progress-bar',
    route: '/components/progress-bar',
    title: 'Progress Bar',
    descKey: 'catalog.items.progress_bar',
    category: 'feedback',
    keywords: ['progress', 'bar', 'loading', 'percent', 'tien do'],
  },
  {
    slug: 'skeleton',
    route: '/components/skeleton',
    title: 'Skeleton Loader',
    descKey: 'catalog.items.skeleton',
    category: 'feedback',
    keywords: ['skeleton', 'loader', 'shimmer', 'loading', 'khung cho'],
  },
  {
    slug: 'toast',
    route: '/components/toast',
    title: 'Toast',
    descKey: 'catalog.items.toast',
    category: 'feedback',
    keywords: ['toast', 'notification', 'snackbar', 'success', 'error', 'thong bao'],
  },
  {
    slug: 'tooltip',
    route: '/components/tooltip',
    title: 'Tooltip',
    descKey: 'catalog.items.tooltip',
    category: 'feedback',
    keywords: ['tooltip', 'hint', 'hover', 'placement', 'chu thich'],
  },
  {
    slug: 'breadcrumb',
    route: '/components/breadcrumb',
    title: 'Breadcrumb',
    descKey: 'catalog.items.breadcrumb',
    category: 'navigation',
    keywords: ['breadcrumb', 'path', 'navigation', 'duong dan'],
  },
  {
    slug: 'command-palette',
    route: '/components/command-palette',
    title: 'Command Palette',
    descKey: 'catalog.items.command_palette',
    category: 'navigation',
    keywords: ['command', 'palette', 'spotlight', 'search', 'shortcut', 'ctrl+k', 'lenh nhanh'],
  },
  {
    slug: 'copy-to-clipboard',
    route: '/components/copy-to-clipboard',
    title: 'Copy to Clipboard',
    descKey: 'catalog.items.copy_to_clipboard',
    category: 'navigation',
    keywords: ['copy', 'clipboard', 'address', 'hash', 'sao chep'],
  },
  {
    slug: 'pagination',
    route: '/components/pagination',
    title: 'Pagination',
    descKey: 'catalog.items.pagination',
    category: 'navigation',
    keywords: ['pagination', 'page', 'pager', 'paging', 'phan trang'],
  },
  {
    slug: 'speed-dial',
    route: '/components/speed-dial',
    title: 'FAB / Speed Dial',
    descKey: 'catalog.items.speed_dial',
    category: 'navigation',
    keywords: ['fab', 'speed dial', 'floating', 'action', 'mobile', 'nut noi'],
  },
  {
    slug: 'tab-group',
    route: '/components/tab-group',
    title: 'Tab Group',
    descKey: 'catalog.items.tab_group',
    category: 'navigation',
    keywords: ['tab', 'segment', 'pill', 'switch'],
  },
  {
    slug: 'accordion',
    route: '/components/accordion',
    title: 'Accordion',
    descKey: 'catalog.items.accordion',
    category: 'utility',
    keywords: ['accordion', 'collapse', 'faq', 'expand'],
  },
  {
    slug: 'divider',
    route: '/components/divider',
    title: 'Divider',
    descKey: 'catalog.items.divider',
    category: 'utility',
    keywords: ['divider', 'separator', 'line', 'phan cach'],
  },
  {
    slug: 'kbd',
    route: '/components/kbd',
    title: 'Kbd (Keyboard Key)',
    descKey: 'catalog.items.kbd',
    category: 'utility',
    keywords: ['kbd', 'keyboard', 'shortcut', 'hotkey', 'phim tat'],
  },
  {
    slug: 'page-headers',
    route: '/components/page-headers',
    title: 'Page & Hero Headers',
    descKey: 'catalog.items.page_headers',
    category: 'utility',
    keywords: ['header', 'hero', 'banner', 'section', 'shader', 'tieu de'],
  },
  {
    slug: 'ripple',
    route: '/components/ripple',
    title: 'Ripple Effect',
    descKey: 'catalog.items.ripple',
    category: 'utility',
    keywords: ['ripple', 'wave', 'touch', 'effect', 'gon song'],
  },
  {
    slug: 'scroll-reveal',
    route: '/components/scroll-reveal',
    title: 'Scroll Reveal & CountUp',
    descKey: 'catalog.items.scroll_reveal',
    category: 'utility',
    keywords: ['scroll', 'reveal', 'animation', 'countup', 'counter', 'cuon'],
  },
];

export const COMPONENT_CATALOG: readonly ComponentCatalogItem[] = [...RAW_COMPONENT_CATALOG].sort(
  (a, b) => a.title.localeCompare(b.title, 'en', { sensitivity: 'base' }),
);

export function getCatalogItem(slug: string): ComponentCatalogItem | undefined {
  return COMPONENT_CATALOG.find((item) => item.slug === slug);
}

export function getCatalogNeighbors(slug: string): {
  current?: ComponentCatalogItem;
  prev?: ComponentCatalogItem;
  next?: ComponentCatalogItem;
} {
  const index = COMPONENT_CATALOG.findIndex((item) => item.slug === slug);
  if (index === -1) return {};
  return {
    current: COMPONENT_CATALOG[index],
    prev: index > 0 ? COMPONENT_CATALOG[index - 1] : undefined,
    next: index < COMPONENT_CATALOG.length - 1 ? COMPONENT_CATALOG[index + 1] : undefined,
  };
}
