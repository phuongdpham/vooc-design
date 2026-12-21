import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  CommandIcon,
  HouseIcon,
  LayersIcon,
  LockIcon,
  MailIcon,
  PlusIcon,
  RefreshCwIcon,
  SearchIcon,
  SettingsIcon,
  ShieldCheckIcon,
  Trash2Icon,
  UsersIcon,
  VoocMarkIcon,
} from '@phuongdpham/vooc-icons';
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  CheckboxGroup,
  CircularProgress,
  CommandPalette,
  DataTable,
  DateRangePicker,
  Dialog,
  Divider,
  Drawer,
  Field,
  Grid,
  Heading,
  HoverCard,
  HStack,
  Illustration,
  LanguageSwitcher,
  Link,
  List,
  Select,
  SidebarNav,
  SplitButton,
  StatCard,
  Surface,
  Switch,
  Text,
  TextInput,
  ThemeSwitcher,
  useLocale,
  useToast,
  VStack,
} from '@phuongdpham/vooc-ui';
import { useMemo, useState } from 'react';
import nb3404 from '../../../../assets/illustrations/nb3-404.jpg';
import nb3500 from '../../../../assets/illustrations/nb3-500.jpg';
import nb3Empty from '../../../../assets/illustrations/nb3-empty.jpg';
import nb3Offline from '../../../../assets/illustrations/nb3-offline.jpg';

const meta: Meta = {
  title: 'Patterns/All 6 UX Templates',
};

export default meta;

// Pattern 1: Responsive Workspace App Shell
export const Pattern1_AppShell: StoryObj = {
  name: '1. App Shell & Workspace',
  render: () => {
    const { locale, formatCurrency } = useLocale();
    const isVi = locale === 'vi';
    const [activeNav, setActiveNav] = useState('overview');
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [cmdOpen, setCmdOpen] = useState(false);

    const rows = [
      { id: '1', project: 'Cổng thanh toán nội địa', owner: 'Đặng Khôi', mrr: 95000000, state: 'Live' },
      { id: '2', project: 'Ứng dụng quản trị kho', owner: 'An Gia Hân', mrr: 62000000, state: 'Beta' },
      { id: '3', project: 'Hệ thống phân tích dữ liệu', owner: 'Bảo Trân', mrr: 128000000, state: 'Live' },
    ];

    return (
      <div className="mx-auto flex min-h-[620px] max-w-6xl overflow-hidden rounded-2xl border border-border-subtle bg-surface-canvas shadow-lg">
        <aside className="hidden w-60 shrink-0 flex-col border-r border-border-subtle bg-surface-raised p-4 md:flex">
          <HStack gap="2" className="mb-6 px-2">
            <span className="flex size-8 items-center justify-center rounded-lg bg-action-primary-bg text-action-primary-fg">
              <VoocMarkIcon size={18} />
            </span>
            <span className="font-heading text-lg font-bold tracking-tight text-text-primary">Vooc</span>
            <Badge tone="info" className="ml-auto">v0.1</Badge>
          </HStack>

          <SidebarNav
            items={[
              {
                id: 'overview',
                label: isVi ? 'Tổng quan' : 'Overview',
                icon: <HouseIcon size={16} />,
                active: activeNav === 'overview',
                onClick: () => setActiveNav('overview'),
              },
              {
                id: 'projects',
                label: isVi ? 'Dự án' : 'Projects',
                icon: <LayersIcon size={16} />,
                badge: <Badge>3</Badge>,
                active: activeNav === 'projects',
                onClick: () => setActiveNav('projects'),
              },
              {
                id: 'team',
                label: isVi ? 'Thành viên' : 'Team',
                icon: <UsersIcon size={16} />,
                active: activeNav === 'team',
                onClick: () => setActiveNav('team'),
              },
              {
                id: 'settings',
                label: isVi ? 'Cài đặt' : 'Settings',
                icon: <SettingsIcon size={16} />,
                active: activeNav === 'settings',
                onClick: () => setActiveNav('settings'),
              },
            ]}
          />
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="flex items-center justify-between gap-3 border-b border-border-subtle bg-surface-raised px-6 py-3.5">
            <Button
              variant="outline"
              tone="neutral"
              size="sm"
              leftIcon={<CommandIcon size={14} />}
              onClick={() => setCmdOpen(true)}
            >
              {isVi ? 'Tìm nhanh... (⌘K)' : 'Quick search... (⌘K)'}
            </Button>
            <HStack gap="2">
              <ThemeSwitcher />
              <LanguageSwitcher />
              <Button size="sm" leftIcon={<PlusIcon size={15} />} onClick={() => setDrawerOpen(true)}>
                {isVi ? 'Tạo mới' : 'New project'}
              </Button>
            </HStack>
          </header>

          <main className="flex-1 p-6">
            <VStack gap="6">
              <div>
                <Heading level={2}>
                  {isVi ? 'Tổng quan không gian làm việc' : 'Workspace Overview'}
                </Heading>
                <Text size="sm" tone="secondary" className="mt-1">
                  {isVi
                    ? 'Theo dõi hiệu suất và quản lý sản phẩm trên một giao diện thống nhất.'
                    : 'Track product metrics and manage teams from one concise interface.'}
                </Text>
              </div>

              <Grid cols={3} gap="4">
                <StatCard
                  label={isVi ? 'Tổng doanh thu' : 'Total MRR'}
                  value={formatCurrency(isVi ? 285000000 : 11400)}
                  delta="+18.4%"
                  tone="success"
                />
                <StatCard
                  label={isVi ? 'Người dùng hoạt động' : 'Active users'}
                  value="12,480"
                  delta="+6.1%"
                  tone="success"
                />
                <StatCard
                  label={isVi ? 'Độ trễ trung bình' : 'Median latency'}
                  value="42 ms"
                  delta="-8 ms"
                />
              </Grid>

              <DataTable
                rows={rows}
                rowKey={(r) => r.id}
                columns={[
                  { key: 'project', header: isVi ? 'Dự án' : 'Project', sortable: true, accessor: (r) => r.project },
                  { key: 'owner', header: isVi ? 'Phụ trách' : 'Owner', sortable: true, accessor: (r) => r.owner },
                  {
                    key: 'mrr',
                    header: 'MRR',
                    sortable: true,
                    align: 'right',
                    accessor: (r) => r.mrr,
                    render: (r) => formatCurrency(isVi ? r.mrr : r.mrr / 25000),
                  },
                  {
                    key: 'state',
                    header: isVi ? 'Trạng thái' : 'Status',
                    accessor: (r) => r.state,
                    render: (r) => <Badge tone={r.state === 'Live' ? 'success' : 'info'}>{r.state}</Badge>,
                  },
                ]}
              />
            </VStack>
          </main>
        </div>

        <Drawer
          open={drawerOpen}
          onOpenChange={setDrawerOpen}
          title={isVi ? 'Tạo dự án mới' : 'Create new project'}
          footer={
            <>
              <Button variant="outline" tone="neutral" onClick={() => setDrawerOpen(false)}>
                {isVi ? 'Hủy' : 'Cancel'}
              </Button>
              <Button onClick={() => setDrawerOpen(false)}>
                {isVi ? 'Lưu dự án' : 'Save project'}
              </Button>
            </>
          }
        >
          <VStack gap="4">
            <Field label={isVi ? 'Tên dự án' : 'Project name'} required>
              <TextInput placeholder={isVi ? 'Ví dụ: Hệ thống CRM nội bộ' : 'e.g. Internal CRM'} />
            </Field>
            <Switch defaultChecked label={isVi ? 'Kích hoạt giao diện Sáng/Tối' : 'Enable Light/Dark theme'} />
          </VStack>
        </Drawer>

        <CommandPalette
          open={cmdOpen}
          onOpenChange={setCmdOpen}
          bindShortcut={false}
          items={[
            { id: 'new', label: isVi ? 'Tạo dự án mới' : 'Create new project', onSelect: () => setDrawerOpen(true) },
            { id: 'set', label: isVi ? 'Mở cài đặt' : 'Open settings', onSelect: () => setActiveNav('settings') },
          ]}
        />
      </div>
    );
  },
};

// Pattern 2: Bilingual Auth Flow with Inline Validation
export const Pattern2_AuthFlow: StoryObj = {
  name: '2. Auth Flow (Sign In / Reset)',
  render: () => {
    const { locale } = useLocale();
    const isVi = locale === 'vi';
    const { toast } = useToast();
    const [mode, setMode] = useState<'signin' | 'reset'>('signin');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const emailError =
      submitted && !email.includes('@')
        ? isVi
          ? 'Vui lòng nhập địa chỉ email hợp lệ.'
          : 'Please enter a valid email address.'
        : undefined;
    const passwordError =
      submitted && mode === 'signin' && password.length < 8
        ? isVi
          ? 'Mật khẩu cần tối thiểu 8 ký tự.'
          : 'Password must be at least 8 characters.'
        : undefined;

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      setSubmitted(true);
      if (email.includes('@') && (mode === 'reset' || password.length >= 8)) {
        toast({
          tone: 'success',
          title:
            mode === 'signin'
              ? isVi ? 'Đăng nhập thành công' : 'Signed in successfully'
              : isVi ? 'Đã gửi liên kết đặt lại mật khẩu' : 'Password reset link sent',
        });
      }
    };

    return (
      <div className="mx-auto flex min-h-[540px] max-w-md flex-col justify-center">
        <Card>
          <form onSubmit={handleSubmit}>
            <VStack gap="5">
              <HStack justify="between">
                <HStack gap="2">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-action-primary-bg text-action-primary-fg">
                    <VoocMarkIcon size={20} />
                  </span>
                  <span className="font-heading text-lg font-bold text-text-primary">Vooc</span>
                </HStack>
                <HStack gap="1">
                  <ThemeSwitcher />
                  <LanguageSwitcher />
                </HStack>
              </HStack>

              <div>
                <Heading level={2}>
                  {mode === 'signin'
                    ? isVi ? 'Đăng nhập tài khoản' : 'Sign in to your account'
                    : isVi ? 'Khôi phục mật khẩu' : 'Reset your password'}
                </Heading>
                <Text size="sm" tone="secondary" className="mt-1">
                  {mode === 'signin'
                    ? isVi ? 'Nhập thông tin để truy cập không gian làm việc.' : 'Enter your credentials to access your workspace.'
                    : isVi ? 'Chúng tôi sẽ gửi liên kết xác nhận qua email của bạn.' : 'We will email you a secure reset link.'}
                </Text>
              </div>

              <Field label="Email" required error={emailError}>
                {({ id, invalid }) => (
                  <TextInput
                    id={id}
                    type="email"
                    invalid={invalid}
                    leftAddon={<MailIcon size={16} />}
                    placeholder="minh@vooc.vn"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                )}
              </Field>

              {mode === 'signin' ? (
                <Field label={isVi ? 'Mật khẩu' : 'Password'} required error={passwordError}>
                  {({ id, invalid }) => (
                    <TextInput
                      id={id}
                      type="password"
                      invalid={invalid}
                      leftAddon={<LockIcon size={16} />}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  )}
                </Field>
              ) : null}

              {mode === 'signin' ? (
                <HStack justify="between">
                  <Checkbox label={isVi ? 'Ghi nhớ phiên đăng nhập' : 'Remember me'} defaultChecked />
                  <Link
                    href="#reset"
                    onClick={(e) => {
                      e.preventDefault();
                      setMode('reset');
                      setSubmitted(false);
                    }}
                    className="text-xs"
                  >
                    {isVi ? 'Quên mật khẩu?' : 'Forgot password?'}
                  </Link>
                </HStack>
              ) : null}

              <Button type="submit" fullWidth>
                {mode === 'signin'
                  ? isVi ? 'Đăng nhập' : 'Sign in'
                  : isVi ? 'Gửi liên kết khôi phục' : 'Send reset link'}
              </Button>

              {mode === 'reset' ? (
                <Button
                  variant="ghost"
                  tone="neutral"
                  fullWidth
                  onClick={() => {
                    setMode('signin');
                    setSubmitted(false);
                  }}
                >
                  {isVi ? 'Quay lại đăng nhập' : 'Back to sign in'}
                </Button>
              ) : null}
            </VStack>
          </form>
        </Card>
      </div>
    );
  },
};

// Pattern 3: CRUD List + Filter Bar + Bulk Actions + Detail Drawer
export const Pattern3_CrudWithDrawer: StoryObj = {
  name: '3. CRUD List & Bulk Actions',
  render: () => {
    const { locale } = useLocale();
    const isVi = locale === 'vi';
    const { toast } = useToast();
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    const [editingName, setEditingName] = useState<string | null>(null);
    const [confirmDelete, setConfirmDelete] = useState(false);

    const [records, setRecords] = useState([
      { id: '1', name: 'Trạm giám sát Sơn Trà Đông', zone: 'Đà Nẵng', status: 'active', count: 42 },
      { id: '2', name: 'Tuyến tuần tra Bãi Bắc', zone: 'Đà Nẵng', status: 'active', count: 31 },
      { id: '3', name: 'Khu phục hồi sinh cảnh Tây Nam', zone: 'Quảng Nam', status: 'paused', count: 18 },
      { id: '4', name: 'Điểm quan trắc Đỉnh Bàn Cờ', zone: 'Đà Nẵng', status: 'active', count: 27 },
    ]);

    const visible = useMemo(
      () =>
        records.filter((r) => {
          const matchStatus = statusFilter === 'all' || r.status === statusFilter;
          const matchQuery =
            !search.trim() || r.name.toLowerCase().includes(search.toLowerCase().trim());
          return matchStatus && matchQuery;
        }),
      [records, search, statusFilter]
    );

    const toggleRow = (id: string, checked: boolean) => {
      setSelectedIds((prev) => (checked ? [...prev, id] : prev.filter((x) => x !== id)));
    };

    return (
      <VStack gap="5" className="mx-auto max-w-5xl">
        <HStack justify="between" wrap>
          <div>
            <Heading level={2}>{isVi ? 'Danh sách điểm giám sát' : 'Monitoring Stations'}</Heading>
            <Text size="sm" tone="secondary">
              {isVi ? 'Lọc nhanh, chọn hàng loạt và chỉnh sửa trong ngăn kéo trượt.' : 'Filter, bulk select, and edit via slide-over drawer.'}
            </Text>
          </div>
          <SplitButton
            label={isVi ? 'Thêm trạm mới' : 'Add station'}
            menuAriaLabel="More creation options"
            onPrimaryClick={() => setEditingName('')}
            onMenuClick={() => toast({ title: isVi ? 'Nhập từ tệp CSV' : 'Import from CSV' })}
          />
        </HStack>

        <Surface level="raised" padding="3">
          <HStack gap="3" wrap>
            <div className="min-w-[220px] flex-1">
              <TextInput
                leftAddon={<SearchIcon size={15} />}
                placeholder={isVi ? 'Tìm kiếm theo tên trạm...' : 'Filter by station name...'}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="w-48">
              <Select
                value={statusFilter}
                onValueChange={setStatusFilter}
                options={[
                  { value: 'all', label: isVi ? 'Tất cả trạng thái' : 'All statuses' },
                  { value: 'active', label: isVi ? 'Đang hoạt động' : 'Active' },
                  { value: 'paused', label: isVi ? 'Tạm dừng' : 'Paused' },
                ]}
              />
            </div>
          </HStack>
        </Surface>

        {selectedIds.length > 0 ? (
          <Alert
            tone="info"
            title={
              isVi
                ? `Đã chọn ${selectedIds.length} mục`
                : `${selectedIds.length} item(s) selected`
            }
          >
            <HStack gap="2" className="mt-2">
              <Button
                size="sm"
                tone="danger"
                leftIcon={<Trash2Icon size={14} />}
                onClick={() => setConfirmDelete(true)}
              >
                {isVi ? 'Xóa mục đã chọn' : 'Delete selected'}
              </Button>
              <Button size="sm" variant="ghost" tone="neutral" onClick={() => setSelectedIds([])}>
                {isVi ? 'Bỏ chọn' : 'Clear'}
              </Button>
            </HStack>
          </Alert>
        ) : null}

        <DataTable
          rows={visible}
          rowKey={(r) => r.id}
          columns={[
            {
              key: 'select',
              header: '',
              accessor: (r) => r.id,
              render: (r) => (
                <Checkbox
                  checked={selectedIds.includes(r.id)}
                  onCheckedChange={(c) => toggleRow(r.id, c)}
                />
              ),
            },
            {
              key: 'name',
              header: isVi ? 'Tên trạm' : 'Station',
              sortable: true,
              accessor: (r) => r.name,
              render: (r) => (
                <button
                  type="button"
                  onClick={() => setEditingName(r.name)}
                  className="cursor-pointer font-medium text-text-accent hover:underline"
                >
                  {r.name}
                </button>
              ),
            },
            { key: 'zone', header: isVi ? 'Khu vực' : 'Region', sortable: true, accessor: (r) => r.zone },
            { key: 'count', header: isVi ? 'Cá thể' : 'Count', sortable: true, align: 'right', accessor: (r) => r.count },
            {
              key: 'status',
              header: isVi ? 'Trạng thái' : 'Status',
              accessor: (r) => r.status,
              render: (r) => (
                <Badge dot tone={r.status === 'active' ? 'success' : 'warning'}>
                  {r.status === 'active'
                    ? isVi ? 'Hoạt động' : 'Active'
                    : isVi ? 'Tạm dừng' : 'Paused'}
                </Badge>
              ),
            },
          ]}
        />

        <Drawer
          open={editingName !== null}
          onOpenChange={(open) => !open && setEditingName(null)}
          title={editingName ? (isVi ? 'Chỉnh sửa trạm' : 'Edit station') : (isVi ? 'Thêm trạm mới' : 'New station')}
          footer={
            <>
              <Button variant="outline" tone="neutral" onClick={() => setEditingName(null)}>
                {isVi ? 'Hủy' : 'Cancel'}
              </Button>
              <Button
                onClick={() => {
                  setEditingName(null);
                  toast({ tone: 'success', title: isVi ? 'Đã cập nhật dữ liệu' : 'Station saved' });
                }}
              >
                {isVi ? 'Lưu' : 'Save'}
              </Button>
            </>
          }
        >
          <VStack gap="4">
            <Field label={isVi ? 'Tên trạm giám sát' : 'Station name'} required>
              <TextInput defaultValue={editingName ?? ''} />
            </Field>
            <Field label={isVi ? 'Kỳ giám sát' : 'Observation window'}>
              <DateRangePicker
                value={{ start: new Date(2026, 11, 1), end: new Date(2026, 11, 21) }}
                onChange={() => {}}
              />
            </Field>
          </VStack>
        </Drawer>

        <Dialog
          open={confirmDelete}
          onOpenChange={setConfirmDelete}
          size="sm"
          title={isVi ? 'Xác nhận xóa dữ liệu?' : 'Delete selected stations?'}
          description={
            isVi
              ? 'Thao tác này không thể hoàn tác sau khi xác nhận.'
              : 'This action cannot be undone once confirmed.'
          }
          footer={
            <>
              <Button variant="outline" tone="neutral" onClick={() => setConfirmDelete(false)}>
                {isVi ? 'Hủy' : 'Cancel'}
              </Button>
              <Button
                tone="danger"
                onClick={() => {
                  setRecords((prev) => prev.filter((r) => !selectedIds.includes(r.id)));
                  setSelectedIds([]);
                  setConfirmDelete(false);
                  toast({ tone: 'success', title: isVi ? 'Đã xóa thành công' : 'Deleted successfully' });
                }}
              >
                {isVi ? 'Xóa vĩnh viễn' : 'Delete permanently'}
              </Button>
            </>
          }
        >
          <Text size="sm" tone="secondary">
            {isVi ? `Số mục sẽ bị xóa: ${selectedIds.length}` : `Records to remove: ${selectedIds.length}`}
          </Text>
        </Dialog>
      </VStack>
    );
  },
};

// Pattern 4: Settings Page with Sticky Save Bar & Danger Zone
export const Pattern4_Settings: StoryObj = {
  name: '4. Settings & Danger Zone',
  render: () => {
    const { locale } = useLocale();
    const isVi = locale === 'vi';
    const { toast } = useToast();
    const [channels, setChannels] = useState(['email', 'inapp']);
    const [dirty, setDirty] = useState(true);

    return (
      <div className="mx-auto max-w-4xl pb-16">
        <VStack gap="6">
          <div>
            <Heading level={2}>{isVi ? 'Cài đặt không gian làm việc' : 'Workspace Settings'}</Heading>
            <Text size="sm" tone="secondary">
              {isVi ? 'Quản lý thông tin chung, thông báo và bảo mật.' : 'Manage workspace identity, notifications, and security.'}
            </Text>
          </div>

          <Card title={isVi ? 'Thông tin tổ chức' : 'Organization Profile'}>
            <Grid cols={2} gap="4">
              <Field label={isVi ? 'Tên hiển thị' : 'Display name'} required>
                <TextInput defaultValue="Vooc Studio" onChange={() => setDirty(true)} />
              </Field>
              <Field label={isVi ? 'Tên miền phụ' : 'Workspace slug'}>
                <TextInput defaultValue="vooc-sontra" onChange={() => setDirty(true)} />
              </Field>
            </Grid>
          </Card>

          <Card title={isVi ? 'Kênh nhận thông báo' : 'Notification Channels'}>
            <CheckboxGroup
              value={channels}
              onValueChange={(next) => {
                setChannels(next);
                setDirty(true);
              }}
              options={[
                {
                  value: 'email',
                  label: isVi ? 'Tóm tắt qua Email hàng ngày' : 'Daily email digest',
                  description: isVi ? 'Gửi lúc 08:00 theo giờ Việt Nam' : 'Delivered daily at 08:00 local time',
                },
                {
                  value: 'inapp',
                  label: isVi ? 'Cảnh báo trực tiếp trong ứng dụng' : 'In-app real-time alerts',
                },
                {
                  value: 'webhook',
                  label: 'Webhook API',
                  description: isVi ? 'Đẩy sự kiện JSON tới hệ thống nội bộ' : 'Push JSON events to external endpoints',
                },
              ]}
            />
          </Card>

          <Card
            title={isVi ? 'Vùng thao tác nhạy cảm' : 'Danger Zone'}
            description={
              isVi
                ? 'Hành động dưới đây ảnh hưởng trực tiếp tới toàn bộ dữ liệu.'
                : 'Actions below permanently affect workspace data.'
            }
          >
            <HStack justify="between" wrap>
              <div>
                <Text weight="semibold" size="sm">
                  {isVi ? 'Xóa không gian làm việc' : 'Delete workspace'}
                </Text>
                <Text size="xs" tone="muted">
                  {isVi ? 'Toàn bộ dự án và token sẽ bị gỡ bỏ.' : 'All projects and tokens will be permanently removed.'}
                </Text>
              </div>
              <Button variant="outline" tone="danger" size="sm">
                {isVi ? 'Xóa không gian' : 'Delete workspace'}
              </Button>
            </HStack>
          </Card>

          {dirty ? (
            <Surface
              level="overlay"
              padding="3"
              className="sticky bottom-4 flex items-center justify-between gap-4"
            >
              <Text size="sm" weight="medium">
                {isVi ? 'Bạn có thay đổi chưa lưu.' : 'You have unsaved changes.'}
              </Text>
              <HStack gap="2">
                <Button size="sm" variant="ghost" tone="neutral" onClick={() => setDirty(false)}>
                  {isVi ? 'Hoàn tác' : 'Discard'}
                </Button>
                <Button
                  size="sm"
                  onClick={() => {
                    setDirty(false);
                    toast({ tone: 'success', title: isVi ? 'Đã lưu cài đặt' : 'Settings saved' });
                  }}
                >
                  {isVi ? 'Lưu thay đổi' : 'Save changes'}
                </Button>
              </HStack>
            </Surface>
          ) : null}
        </VStack>
      </div>
    );
  },
};

// Pattern 5: Analytics Dashboard with Token-Aligned SVG Chart & Activity Feed
export const Pattern5_AnalyticsDashboard: StoryObj = {
  name: '5. Dashboard Overview',
  render: () => {
    const { locale, formatCurrency } = useLocale();
    const isVi = locale === 'vi';
    const bars = [
      { label: 'T7', val: 48 },
      { label: 'T8', val: 62 },
      { label: 'T9', val: 55 },
      { label: 'T10', val: 78 },
      { label: 'T11', val: 84 },
      { label: 'T12', val: 96 },
    ];

    return (
      <VStack gap="6" className="mx-auto max-w-5xl">
        <Grid cols={4} gap="4">
          <StatCard label={isVi ? 'Doanh thu' : 'Revenue'} value={formatCurrency(isVi ? 412000000 : 16480)} delta="+22.1%" tone="success" />
          <StatCard label={isVi ? 'Tỷ lệ chuyển đổi' : 'Conversion'} value="4.85%" delta="+0.6%" tone="success" />
          <StatCard label={isVi ? 'Yêu cầu hỗ trợ' : 'Open tickets'} value="14" delta="-4" tone="success" />
          <StatCard label={isVi ? 'Thời gian hoạt động' : 'Uptime'} value="99.98%" delta="30d SLA" />
        </Grid>

        <Grid cols={2} gap="5">
          <Card
            title={isVi ? 'Tăng trưởng 6 tháng gần nhất' : '6-Month Growth'}
            action={<CircularProgress value={86} label="Target completion" />}
          >
            <svg viewBox="0 0 360 150" className="h-40 w-full">
              {bars.map((b, i) => {
                const h = (b.val / 100) * 104;
                const x = 18 + i * 56;
                const y = 122 - h;
                return (
                  <g key={b.label}>
                    <rect
                      x={x}
                      y={y}
                      width="34"
                      height={h}
                      rx="6"
                      fill={i === bars.length - 1 ? 'var(--vooc-action-primary-bg)' : 'var(--vooc-action-primary-soft-bg)'}
                    />
                    <text
                      x={x + 17}
                      y="142"
                      textAnchor="middle"
                      fontSize="11"
                      fill="var(--vooc-text-muted)"
                    >
                      {b.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </Card>

          <Card title={isVi ? 'Hoạt động gần đây' : 'Recent Activity'}>
            <List
              items={[
                {
                  id: '1',
                  leading: (
                    <HoverCard trigger={<button type="button" className="cursor-pointer"><Avatar name="Đặng Khôi" size="sm" /></button>}>
                      <VStack gap="1">
                        <Text weight="semibold" size="sm">Đặng Minh Khôi</Text>
                        <Text size="xs" tone="muted">Lead Systems Designer · Đà Nẵng</Text>
                      </VStack>
                    </HoverCard>
                  ),
                  title: isVi ? 'Cập nhật bảng màu Chân nâu' : 'Updated Chestnut Rust palette',
                  subtitle: isVi ? '12 phút trước · @phuongdpham/vooc-tokens' : '12 min ago · @phuongdpham/vooc-tokens',
                  trailing: <Badge tone="success">AA/AAA</Badge>,
                },
                {
                  id: '2',
                  leading: <Avatar name="An Hân" size="sm" />,
                  title: isVi ? 'Xuất 74 biểu tượng SVG' : 'Published 74 SVG icons',
                  subtitle: isVi ? '1 giờ trước · @phuongdpham/vooc-icons' : '1 hour ago · @phuongdpham/vooc-icons',
                  trailing: <Badge tone="info">v0.1</Badge>,
                },
                {
                  id: '3',
                  leading: <Avatar name="Bảo Trân" size="sm" />,
                  title: isVi ? 'Kiểm thử truy cập axe-core' : 'Ran axe-core accessibility sweep',
                  subtitle: isVi ? 'Hôm nay · 0 lỗi' : 'Today · 0 violations',
                  trailing: <ShieldCheckIcon size={16} className="text-text-success" />,
                },
              ]}
            />
          </Card>
        </Grid>
      </VStack>
    );
  },
};

// Pattern 6: System States (404, 500, Offline, Empty)
export const Pattern6_SystemStates: StoryObj = {
  name: '6. System States (404 / 500 / Offline)',
  render: () => {
    const { locale } = useLocale();
    const isVi = locale === 'vi';
    const [artStyle, setArtStyle] = useState<'svg' | 'nb3'>('nb3');
    const states = [
      {
        key: '404',
        illustration: 'error-404' as const,
        nb3: nb3404,
        title: isVi ? 'Không tìm thấy trang (404)' : 'Page not found (404)',
        desc: isVi
          ? 'Đường dẫn bạn truy cập không tồn tại hoặc đã được di chuyển.'
          : 'The page you requested does not exist or was moved.',
        cta: isVi ? 'Về trang chủ' : 'Back to home',
      },
      {
        key: '500',
        illustration: 'error-500' as const,
        nb3: nb3500,
        title: isVi ? 'Hệ thống gặp sự cố tạm thời' : 'Temporary server error (500)',
        desc: isVi
          ? 'Đội ngũ kỹ thuật đã nhận được cảnh báo. Vui lòng thử lại sau ít phút.'
          : 'Our engineering team has been alerted. Please retry shortly.',
        cta: isVi ? 'Thử tải lại' : 'Retry',
      },
      {
        key: 'offline',
        illustration: 'offline' as const,
        nb3: nb3Offline,
        title: isVi ? 'Mất kết nối mạng' : 'You are offline',
        desc: isVi
          ? 'Kiểm tra kết nối Internet để tiếp tục đồng bộ thay đổi.'
          : 'Check your network connection to resume syncing changes.',
        cta: isVi ? 'Kết nối lại' : 'Reconnect',
      },
      {
        key: 'empty',
        illustration: 'empty-data' as const,
        nb3: nb3Empty,
        title: isVi ? 'Chưa có dự án nào' : 'No projects yet',
        desc: isVi
          ? 'Bắt đầu bằng cách tạo không gian thiết kế đầu tiên của bạn.'
          : 'Get started by creating your first workspace project.',
        cta: isVi ? 'Tạo dự án' : 'Create project',
      },
    ];

    return (
      <VStack gap="4" className="mx-auto max-w-5xl">
        <HStack justify="between" wrap>
          <Heading level={2}>{isVi ? 'Trạng thái hệ thống' : 'System States'}</Heading>
          <HStack gap="2">
            <Button
              size="sm"
              variant={artStyle === 'nb3' ? 'soft' : 'outline'}
              tone={artStyle === 'nb3' ? 'accent' : 'neutral'}
              onClick={() => setArtStyle('nb3')}
            >
              Nano Banana 3
            </Button>
            <Button
              size="sm"
              variant={artStyle === 'svg' ? 'soft' : 'outline'}
              tone={artStyle === 'svg' ? 'accent' : 'neutral'}
              onClick={() => setArtStyle('svg')}
            >
              Vector SVG
            </Button>
          </HStack>
        </HStack>

        <Grid cols={2} gap="5">
          {states.map((s) => (
            <Card key={s.key}>
              <VStack gap="3" align="center" className="py-5 text-center">
                {artStyle === 'nb3' ? (
                  <img
                    src={s.nb3}
                    alt={s.title}
                    className="h-36 w-48 rounded-lg border border-border-subtle object-cover"
                  />
                ) : (
                  <Illustration name={s.illustration} />
                )}
                <Heading level={3}>{s.title}</Heading>
                <Text size="sm" tone="secondary" className="max-w-xs">
                  {s.desc}
                </Text>
                <Divider className="my-1 max-w-[160px]" />
                <Button size="sm" variant="outline" tone="neutral" leftIcon={<RefreshCwIcon size={14} />}>
                  {s.cta}
                </Button>
              </VStack>
            </Card>
          ))}
        </Grid>
      </VStack>
    );
  },
};
