// Providers & i18n/theme hooks
export { ThemeProvider, useTheme, voocThemeInitScript } from './providers/ThemeProvider.js';
export type { ThemeProviderProps, VoocThemeMode, VoocResolvedTheme } from './providers/ThemeProvider.js';

export { LocaleProvider, useLocale } from './providers/LocaleProvider.js';
export type { LocaleProviderProps, LocaleContextValue } from './providers/LocaleProvider.js';

export { VoocProvider } from './providers/VoocProvider.js';
export type { VoocProviderProps } from './providers/VoocProvider.js';

export {
  cn,
} from './lib/cn.js';

export {
  voocMessages,
  normalizeNFC,
  foldVietnamese,
  truncateGraphemes,
  createCollator,
  formatNumber,
  formatCurrency,
  formatDate,
} from './lib/i18n.js';
export type { VoocLocale, VoocMessageKey } from './lib/i18n.js';

// Layout
export {
  Surface,
  Stack,
  HStack,
  VStack,
  Grid,
  Container,
  Divider,
  VisuallyHidden,
} from './components/layout/Layout.js';
export type {
  SurfaceProps,
  StackProps,
  GridProps,
  ContainerProps,
  DividerProps,
} from './components/layout/Layout.js';

// Typography
export { Heading, Text, Code, Kbd, Link } from './components/typography/Typography.js';
export type { HeadingProps, TextProps, LinkProps } from './components/typography/Typography.js';

// Actions
export { Button, IconButton, ButtonGroup, ToggleButton } from './components/actions/Button.js';
export type { ButtonProps, IconButtonProps, ToggleButtonProps } from './components/actions/Button.js';

// Forms
export { Field } from './components/forms/Field.js';
export type { FieldProps } from './components/forms/Field.js';

export { TextInput, Textarea, NumberInput } from './components/forms/Inputs.js';
export type { TextInputProps, TextareaProps, NumberInputProps } from './components/forms/Inputs.js';

export { Select } from './components/forms/Select.js';
export type { SelectProps, SelectOption } from './components/forms/Select.js';

export { Combobox } from './components/forms/Combobox.js';
export type { ComboboxProps, ComboboxOption } from './components/forms/Combobox.js';

export { Checkbox, RadioGroup, Switch, Slider } from './components/forms/SelectionControls.js';
export type {
  CheckboxProps,
  RadioGroupProps,
  RadioOption,
  SwitchProps,
  SliderProps,
} from './components/forms/SelectionControls.js';

export { DatePicker } from './components/forms/DatePicker.js';
export type { DatePickerProps } from './components/forms/DatePicker.js';

export { FileUpload } from './components/forms/FileUpload.js';
export type { FileUploadProps } from './components/forms/FileUpload.js';

// Feedback
export {
  Alert,
  Badge,
  Tag,
  Progress,
  Spinner,
  Skeleton,
  EmptyState,
  ToastProvider,
  useToast,
} from './components/feedback/Feedback.js';
export type {
  StatusTone,
  AlertProps,
  BadgeProps,
  TagProps,
  ProgressProps,
  EmptyStateProps,
  ToastItem,
} from './components/feedback/Feedback.js';

// Overlays
export { Dialog, Drawer, Popover, Tooltip, DropdownMenu } from './components/overlays/Overlays.js';
export type {
  DialogProps,
  DrawerProps,
  PopoverProps,
  TooltipProps,
  DropdownMenuProps,
  MenuItem,
} from './components/overlays/Overlays.js';

// Navigation
export {
  Tabs,
  Breadcrumb,
  Pagination,
  SidebarNav,
  Stepper,
  CommandPalette,
  ThemeSwitcher,
  LanguageSwitcher,
} from './components/navigation/Navigation.js';
export type {
  TabsProps,
  TabItem,
  BreadcrumbItem,
  PaginationProps,
  SidebarNavItem,
  StepperItem,
  CommandPaletteProps,
  CommandItem,
} from './components/navigation/Navigation.js';

// Data display
export {
  Card,
  DataTable,
  Accordion,
  Avatar,
  AvatarGroup,
  DescriptionList,
  StatCard,
} from './components/data/DataDisplay.js';
export type {
  CardProps,
  DataTableProps,
  DataColumn,
  AccordionItem,
  AvatarProps,
  DescriptionItem,
  StatCardProps,
} from './components/data/DataDisplay.js';
