import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  CommandIcon,
  HouseIcon,
  LayersIcon,
  PlusIcon,
  SettingsIcon,
  UsersIcon,
  VoocMarkIcon,
} from '@vooc/icons';
import {
  Badge,
  Button,
  Card,
  CommandPalette,
  DataTable,
  Drawer,
  Field,
  Grid,
  Heading,
  HStack,
  LanguageSwitcher,
  SidebarNav,
  StatCard,
  Switch,
  Text,
  TextInput,
  ThemeSwitcher,
  useLocale,
  VStack,
} from '@vooc/ui';
import { useState } from 'react';

const meta: Meta = {
  title: 'Patterns/App Shell & Workspace',
};

export default meta;

export const WorkspaceShell: StoryObj = {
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
      <div className="mx-auto flex min-h-[640px] max-w-6xl overflow-hidden rounded-2xl border border-border-subtle bg-surface-canvas shadow-lg">
        {/* Sidebar */}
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

        {/* Main Content */}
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
