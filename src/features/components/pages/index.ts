import type { ComponentDemoEntry } from '@/features/components/types';
import { accordionDemoEntry } from './accordion-page/AccordionPage';
import { actionStepperDemoEntry } from './action-stepper-page/ActionStepperPage';
import { alertDemoEntry } from './alert-page/AlertPage';
import { autocompleteDemoEntry } from './autocomplete-page/AutocompletePage';
import { avatarDemoEntry } from './avatar-page/AvatarPage';
import { badgeDemoEntry } from './badge-page/BadgePage';
import { breadcrumbDemoEntry } from './breadcrumb-page/BreadcrumbPage';
import { buttonGroupDemoEntry } from './button-group-page/ButtonGroupPage';
import { cardDemoEntry } from './card-page/CardPage';
import { checkboxDemoEntry } from './checkbox-page/CheckboxPage';
import { chipInputDemoEntry } from './chip-input-page/ChipInputPage';
import { codeBlockDemoEntry } from './code-block-page/CodeBlockPage';
import { copyToClipboardDemoEntry } from './copy-to-clipboard-page/CopyToClipboardPage';
import { datePickerDemoEntry } from './date-picker-page/DatePickerPage';
import { dateTimeRangeDemoEntry } from './date-time-range-page/DateTimeRangePage';
import { dividerDemoEntry } from './divider-page/DividerPage';
import { drawerDemoEntry } from './drawer-page/DrawerPage';
import { dropdownMenuDemoEntry } from './dropdown-menu-page/DropdownMenuPage';
import { emptyStateDemoEntry } from './empty-state-page/EmptyStatePage';
import { fileUploadDemoEntry } from './file-upload-page/FileUploadPage';
import { formInputsDemoEntry } from './form-inputs-page/FormInputsPage';
import { inputOtpDemoEntry } from './input-otp-page/InputOtpPage';
import { keyValueListDemoEntry } from './key-value-list-page/KeyValueListPage';
import { modalDemoEntry } from './modal-page/ModalPage';
import { pageHeadersDemoEntry } from './page-headers-page/PageHeadersPage';
import { paginationDemoEntry } from './pagination-page/PaginationPage';
import { popoverDemoEntry } from './popover-page/PopoverPage';
import { progressBarDemoEntry } from './progress-bar-page/ProgressBarPage';
import { qRCodeDemoEntry } from './qr-code-page/QRCodePage';
import { radioDemoEntry } from './radio-page/RadioPage';
import { rippleDemoEntry } from './ripple-page/RipplePage';
import { scrollRevealDemoEntry } from './scroll-reveal-page/ScrollRevealPage';
import { searchInputDemoEntry } from './search-input-page/SearchInputPage';
import { selectDemoEntry } from './select-page/SelectPage';
import { skeletonDemoEntry } from './skeleton-page/SkeletonPage';
import { sliderDemoEntry } from './slider-page/SliderPage';
import { speedDialDemoEntry } from './speed-dial-page/SpeedDialPage';
import { statCardDemoEntry } from './stat-card-page/StatCardPage';
import { switchDemoEntry } from './switch-page/SwitchPage';
import { tabGroupDemoEntry } from './tab-group-page/TabGroupPage';
import { tableDemoEntry } from './table-page/TablePage';
import { timePickerDemoEntry } from './time-picker-page/TimePickerPage';
import { timelineDemoEntry } from './timeline-page/TimelinePage';
import { toastDemoEntry } from './toast-page/ToastPage';
import { tooltipDemoEntry } from './tooltip-page/TooltipPage';
import { walletControlsDemoEntry } from './wallet-controls-page/WalletControlsPage';

export const DEMO_REGISTRY: Record<string, ComponentDemoEntry> = {
  'accordion': accordionDemoEntry,
  'action-stepper': actionStepperDemoEntry,
  'alert': alertDemoEntry,
  'autocomplete': autocompleteDemoEntry,
  'avatar': avatarDemoEntry,
  'badge': badgeDemoEntry,
  'breadcrumb': breadcrumbDemoEntry,
  'button-group': buttonGroupDemoEntry,
  'card': cardDemoEntry,
  'checkbox': checkboxDemoEntry,
  'chip-input': chipInputDemoEntry,
  'code-block': codeBlockDemoEntry,
  'copy-to-clipboard': copyToClipboardDemoEntry,
  'date-picker': datePickerDemoEntry,
  'date-time-range': dateTimeRangeDemoEntry,
  'divider': dividerDemoEntry,
  'drawer': drawerDemoEntry,
  'dropdown-menu': dropdownMenuDemoEntry,
  'empty-state': emptyStateDemoEntry,
  'file-upload': fileUploadDemoEntry,
  'form-inputs': formInputsDemoEntry,
  'input-otp': inputOtpDemoEntry,
  'key-value-list': keyValueListDemoEntry,
  'modal': modalDemoEntry,
  'page-headers': pageHeadersDemoEntry,
  'pagination': paginationDemoEntry,
  'popover': popoverDemoEntry,
  'progress-bar': progressBarDemoEntry,
  'qr-code': qRCodeDemoEntry,
  'radio': radioDemoEntry,
  'ripple': rippleDemoEntry,
  'scroll-reveal': scrollRevealDemoEntry,
  'search-input': searchInputDemoEntry,
  'select': selectDemoEntry,
  'skeleton': skeletonDemoEntry,
  'slider': sliderDemoEntry,
  'speed-dial': speedDialDemoEntry,
  'stat-card': statCardDemoEntry,
  'switch': switchDemoEntry,
  'tab-group': tabGroupDemoEntry,
  'table': tableDemoEntry,
  'time-picker': timePickerDemoEntry,
  'timeline': timelineDemoEntry,
  'toast': toastDemoEntry,
  'tooltip': tooltipDemoEntry,
  'wallet-controls': walletControlsDemoEntry,
};
