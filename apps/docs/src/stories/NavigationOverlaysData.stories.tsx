import type { Meta, StoryObj } from '@storybook/react-vite';
import { BellIcon, CommandIcon, InboxIcon, SettingsIcon } from '@phuongdpham/vooc-icons';
import {
  Accordion,
  Alert,
  Avatar,
  AvatarGroup,
  Badge,
  Breadcrumb,
  Button,
  Card,
  CommandPalette,
  DataTable,
  DescriptionList,
  Dialog,
  Drawer,
  DropdownMenu,
  EmptyState,
  Grid,
  HStack,
  Pagination,
  Popover,
  Progress,
  Skeleton,
  Spinner,
  StatCard,
  Stepper,
  Tabs,
  Tag,
  Tooltip,
  useLocale,
  useToast,
  VStack,
} from '@phuongdpham/vooc-ui';
import { useState } from 'react';

const meta: Meta = {
  title: 'Components/Navigation, Overlays & Data',
};

export default meta;

interface MemberRow {
  id: string;
  name: string;
  city: string;
  budget: number;
  status: 'active' | 'review';
}

const members: MemberRow[] = [
  { id: '1', name: 'Đặng Minh Khôi', city: 'Đà Nẵng', budget: 48000000, status: 'active' },
  { id: '2', name: 'An Gia Hân', city: 'Hà Nội', budget: 32500000, status: 'active' },
  { id: '3', name: 'Dũng Nguyễn', city: 'TP. Hồ Chí Minh', budget: 64200000, status: 'review' },
  { id: '4', name: 'Ân Thảo Vy', city: 'Cần Thơ', budget: 29000000, status: 'active' },
];

export const Showcase: StoryObj = {
  render: () => {
    const { locale, formatCurrency } = useLocale();
    const isVi = locale === 'vi';
    const { toast } = useToast();
    const [page, setPage] = useState(1);
    const [cmdOpen, setCmdOpen] = useState(false);

    return (
      <VStack gap="6" className="mx-auto max-w-5xl">
        <Breadcrumb
          items={[
            { label: isVi ? 'Trang chủ' : 'Home', href: '#' },
            { label: isVi ? 'Hệ thống' : 'System', href: '#' },
            { label: isVi ? 'Thành phần' : 'Components' },
          ]}
        />

        <Grid cols={3} gap="4">
          <StatCard
            label={isVi ? 'Doanh thu tháng' : 'Monthly revenue'}
            value={formatCurrency(isVi ? 173700000 : 28450)}
            delta="+14.2%"
            tone="success"
          />
          <StatCard
            label={isVi ? 'Cặp màu đạt WCAG AA' : 'WCAG AA token pairs'}
            value="56 / 56"
            delta="100% verified"
            tone="success"
          />
          <StatCard
            label={isVi ? 'Biểu tượng SVG' : 'Optimized SVG icons'}
            value="74"
            delta="24×24 · 1.5px"
          />
        </Grid>

        <Card title={isVi ? 'Hộp thoại, Ngăn kéo & Bảng lệnh' : 'Overlays & Command Palette'}>
          <HStack gap="2" wrap>
            <Dialog
              title={isVi ? 'Xác nhận xuất bản' : 'Publish release'}
              description={
                isVi
                  ? 'Phiên bản mới sẽ áp dụng ngay cho toàn bộ ứng dụng.'
                  : 'This version will immediately update tokens across apps.'
              }
              trigger={<Button>{isVi ? 'Mở Dialog' : 'Open Dialog'}</Button>}
              footer={<Button>{isVi ? 'Xác nhận' : 'Confirm'}</Button>}
            >
              <Alert tone="info" title="v0.1.0">
                {isVi ? 'Đã kiểm tra 166 token DTCG và 74 icon SVG.' : '166 DTCG tokens and 74 icons verified.'}
              </Alert>
            </Dialog>

            <Drawer
              title={isVi ? 'Chi tiết cấu hình' : 'Configuration details'}
              trigger={<Button variant="outline" tone="neutral">{isVi ? 'Mở Drawer' : 'Open Drawer'}</Button>}
            >
              <DescriptionList
                items={[
                  { label: 'Token Standard', value: 'W3C DTCG v2025.10' },
                  { label: 'Color Space', value: 'OKLCH + CSS light-dark()' },
                  { label: 'Locales', value: 'en-US, vi-VN' },
                ]}
              />
            </Drawer>

            <Button
              variant="soft"
              leftIcon={<CommandIcon size={15} />}
              onClick={() => setCmdOpen(true)}
            >
              {isVi ? 'Bảng lệnh (⌘K)' : 'Command (⌘K)'}
            </Button>

            <Popover trigger={<Button variant="outline" tone="neutral">Popover</Button>}>
              <p className="text-sm text-text-secondary">
                {isVi ? 'Nội dung phụ gọn gàng với viền 1px.' : 'Concise floating detail panel.'}
              </p>
            </Popover>

            <Tooltip content={isVi ? 'Gửi thông báo thử nghiệm' : 'Trigger a live toast'}>
              <Button
                variant="outline"
                tone="neutral"
                leftIcon={<BellIcon size={15} />}
                onClick={() =>
                  toast({
                    tone: 'success',
                    title: isVi ? 'Đã lưu cấu hình' : 'Changes saved',
                    description: isVi
                      ? 'Hệ thống đã đồng bộ chủ đề và ngôn ngữ.'
                      : 'Theme and locale preferences updated.',
                  })
                }
              >
                Toast
              </Button>
            </Tooltip>

            <DropdownMenu
              trigger={
                <Button variant="outline" tone="neutral" rightIcon={<SettingsIcon size={15} />}>
                  Menu
                </Button>
              }
              items={[
                { id: 'edit', label: isVi ? 'Chỉnh sửa' : 'Edit', shortcut: 'E', onSelect: () => {} },
                { id: 'dup', label: isVi ? 'Nhân bản' : 'Duplicate', shortcut: '⌘D', onSelect: () => {} },
                { id: 'del', label: isVi ? 'Xóa mục' : 'Delete', tone: 'danger', onSelect: () => {} },
              ]}
            />
          </HStack>

          <CommandPalette
            open={cmdOpen}
            onOpenChange={setCmdOpen}
            items={[
              { id: '1', label: 'Quản lý người dùng / Manage users', shortcut: 'G U', onSelect: () => {} },
              { id: '2', label: 'Cấu hình giao diện / Theme settings', shortcut: 'G T', onSelect: () => {} },
              { id: '3', label: 'Xuất tệp Figma JSON / Export Figma tokens', shortcut: '⌘E', onSelect: () => {} },
            ]}
          />
        </Card>

        <Card title={isVi ? 'Bảng dữ liệu (Sắp xếp chuẩn tiếng Việt)' : 'DataTable (Vietnamese Collation)'}>
          <VStack gap="4">
            <DataTable
              rows={members}
              rowKey={(r) => r.id}
              columns={[
                { key: 'name', header: isVi ? 'Thành viên' : 'Member', sortable: true, accessor: (r) => r.name },
                { key: 'city', header: isVi ? 'Thành phố' : 'City', sortable: true, accessor: (r) => r.city },
                {
                  key: 'budget',
                  header: isVi ? 'Ngân sách' : 'Budget',
                  sortable: true,
                  align: 'right',
                  accessor: (r) => r.budget,
                  render: (r) => formatCurrency(isVi ? r.budget : r.budget / 25000),
                },
                {
                  key: 'status',
                  header: isVi ? 'Trạng thái' : 'Status',
                  accessor: (r) => r.status,
                  render: (r) => (
                    <Badge dot tone={r.status === 'active' ? 'success' : 'warning'}>
                      {r.status === 'active'
                        ? isVi ? 'Đang hoạt động' : 'Active'
                        : isVi ? 'Chờ duyệt' : 'In review'}
                    </Badge>
                  ),
                },
              ]}
            />
            <Pagination page={page} totalPages={5} onPageChange={setPage} />
          </VStack>
        </Card>

        <Tabs
          items={[
            {
              value: 'feedback',
              label: isVi ? 'Phản hồi & Trạng thái' : 'Feedback & Status',
              content: (
                <VStack gap="4">
                  <Alert tone="success" title={isVi ? 'Triển khai thành công' : 'Deployment succeeded'}>
                    {isVi ? 'Mọi kiểm thử truy cập tự động đều đạt.' : 'All automated accessibility checks passed.'}
                  </Alert>
                  <HStack gap="2" wrap>
                    <Badge tone="neutral">Neutral</Badge>
                    <Badge tone="info">Info</Badge>
                    <Badge tone="success">Success</Badge>
                    <Badge tone="warning">Warning</Badge>
                    <Badge tone="danger">Danger</Badge>
                    <Tag tone="info" onRemove={() => {}}>Tiếng Việt</Tag>
                    <Spinner size={18} />
                  </HStack>
                  <Progress value={72} label={isVi ? 'Tiến độ đồng bộ' : 'Sync progress'} showValue />
                  <HStack gap="3">
                    <AvatarGroup>
                      <Avatar name="An Nguyễn" />
                      <Avatar name="Đặng Khôi" />
                      <Avatar name="Minh Trần" />
                    </AvatarGroup>
                    <Skeleton className="h-8 w-44" />
                  </HStack>
                </VStack>
              ),
            },
            {
              value: 'stepper',
              label: isVi ? 'Tiến trình & Accordion' : 'Stepper & Accordion',
              content: (
                <VStack gap="4">
                  <Stepper
                    currentStep={1}
                    steps={[
                      { id: '1', label: isVi ? 'Tạo token' : 'Define tokens' },
                      { id: '2', label: isVi ? 'Xây dựng UI' : 'Build UI' },
                      { id: '3', label: isVi ? 'Kiểm thử QA' : 'Visual QA' },
                    ]}
                  />
                  <Accordion
                    items={[
                      {
                        value: 'a1',
                        title: isVi ? 'Vì sao chọn hệ màu OKLCH?' : 'Why OKLCH color space?',
                        content: isVi
                          ? 'OKLCH đồng đều về độ sáng cảm nhận, giúp tính tương phản WCAG chính xác khi đổi màu nhấn.'
                          : 'OKLCH is perceptually uniform, keeping WCAG contrast predictable when changing accent hues.',
                      },
                      {
                        value: 'a2',
                        title: isVi ? 'Hỗ trợ dấu tiếng Việt ra sao?' : 'How are Vietnamese diacritics handled?',
                        content: isVi
                          ? 'Dùng Be Vietnam Pro cho tiêu đề, Inter cho nội dung, chiều cao dòng 1.6 và chuẩn hóa NFC.'
                          : 'Be Vietnam Pro headings, Inter body, 1.6 line-height, NFC normalization, and vi-VN collation.',
                      },
                    ]}
                  />
                </VStack>
              ),
            },
            {
              value: 'empty',
              label: isVi ? 'Trạng thái trống' : 'Empty State',
              content: (
                <EmptyState
                  icon={<InboxIcon size={22} />}
                  action={<Button size="sm">{isVi ? 'Tạo mục đầu tiên' : 'Create first item'}</Button>}
                />
              ),
            },
          ]}
        />
      </VStack>
    );
  },
};
