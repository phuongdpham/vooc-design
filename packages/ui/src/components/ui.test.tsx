import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { describe, expect, it, vi } from 'vitest';
import {
  Alert,
  Badge,
  Button,
  Checkbox,
  CheckboxGroup,
  CircularProgress,
  Combobox,
  DataTable,
  DatePicker,
  DateRangePicker,
  Dialog,
  Field,
  Illustration,
  LanguageSwitcher,
  List,
  SplitButton,
  Switch,
  Tabs,
  TextInput,
  ThemeSwitcher,
  VoocProvider,
  useToast,
} from '../index.js';

describe('@phuongdpham/vooc-ui components', () => {
  it('syncs theme and locale attributes on <html> via switchers', async () => {
    const user = userEvent.setup();
    render(
      <VoocProvider defaultTheme="light" defaultLocale="en">
        <ThemeSwitcher />
        <LanguageSwitcher />
      </VoocProvider>
    );

    expect(document.documentElement.dataset.theme).toBe('light');
    expect(document.documentElement.lang).toBe('en');

    await user.click(screen.getByRole('button', { name: 'Switch theme' }));
    expect(document.documentElement.dataset.theme).toBe('dark');

    await user.click(screen.getByRole('button', { name: 'Switch language' }));
    expect(document.documentElement.lang).toBe('vi');
    expect(screen.getByRole('button', { name: 'Đổi ngôn ngữ' })).toBeInTheDocument();
  });

  it('handles Button loading state and prevents clicks while loading', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <VoocProvider>
        <Button loading onClick={onClick}>
          Lưu thay đổi
        </Button>
      </VoocProvider>
    );
    const btn = screen.getByRole('button', { name: 'Lưu thay đổi' });
    expect(btn).toBeDisabled();
    expect(btn).toHaveAttribute('aria-busy', 'true');
    await user.click(btn);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('filters Vietnamese options accent-insensitively in Combobox', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <VoocProvider defaultLocale="vi">
        <Combobox
          options={[
            { value: 'sys', label: 'Quản lý hệ thống' },
            { value: 'sec', label: 'Bảo mật đăng nhập' },
            { value: 'bil', label: 'Thanh toán hóa đơn' },
          ]}
          onValueChange={onChange}
        />
      </VoocProvider>
    );

    await user.click(screen.getByRole('combobox'));
    const search = screen.getByPlaceholderText('Tìm kiếm...');
    await user.type(search, 'quan ly');

    expect(screen.getByRole('option', { name: 'Quản lý hệ thống' })).toBeInTheDocument();
    expect(screen.queryByRole('option', { name: 'Thanh toán hóa đơn' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('option', { name: 'Quản lý hệ thống' }));
    expect(onChange).toHaveBeenCalledWith('sys');
  });

  it('sorts DataTable rows using Vietnamese collation', async () => {
    const user = userEvent.setup();
    const rows = [
      { id: '1', city: 'Đà Nẵng' },
      { id: '2', city: 'Dũng Tiến' },
      { id: '3', city: 'An Giang' },
    ];
    render(
      <VoocProvider defaultLocale="vi">
        <DataTable
          rows={rows}
          rowKey={(r) => r.id}
          columns={[
            { key: 'city', header: 'Địa điểm', sortable: true, accessor: (r) => r.city },
          ]}
        />
      </VoocProvider>
    );

    await user.click(screen.getByRole('button', { name: 'Địa điểm' }));
    const cells = screen.getAllByRole('cell').map((c) => c.textContent);
    expect(cells).toEqual(['An Giang', 'Dũng Tiến', 'Đà Nẵng']);
  });

  it('renders localized DatePicker and selects today', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <VoocProvider defaultLocale="vi">
        <DatePicker value={null} onChange={onChange} />
      </VoocProvider>
    );

    await user.click(screen.getByRole('button', { name: 'Chọn ngày' }));
    await user.click(screen.getByRole('button', { name: 'Hôm nay' }));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0]?.[0]).toBeInstanceOf(Date);
  });

  it('opens and closes Dialog and displays Toast notifications', async () => {
    const user = userEvent.setup();
    function Demo() {
      const { toast } = useToast();
      return (
        <div>
          <Dialog title="Xác nhận cấu hình" trigger={<Button>Mở hộp thoại</Button>}>
            <p>Nội dung hộp thoại.</p>
          </Dialog>
          <Button onClick={() => toast({ title: 'Đã lưu thành công', tone: 'success' })}>
            Hiện thông báo
          </Button>
        </div>
      );
    }

    render(
      <VoocProvider defaultLocale="vi">
        <Demo />
      </VoocProvider>
    );

    await user.click(screen.getByRole('button', { name: 'Mở hộp thoại' }));
    expect(screen.getByText('Xác nhận cấu hình')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Đóng' }));

    await user.click(screen.getByRole('button', { name: 'Hiện thông báo' }));
    expect(screen.getByText('Đã lưu thành công')).toBeInTheDocument();
  });

  it('passes axe-core accessibility checks on core form & feedback composition', async () => {
    const { container } = render(
      <VoocProvider defaultLocale="vi">
        <main>
          <Alert tone="info" title="Cập nhật hệ thống">
            Phiên bản mới hỗ trợ đầy đủ tiếng Việt.
          </Alert>
          <Field label="Họ và tên" required hint="Nhập đầy đủ dấu tiếng Việt">
            {({ id, describedBy, invalid }) => (
              <TextInput id={id} aria-describedby={describedBy} invalid={invalid} defaultValue="Nguyễn Văn Ất" />
            )}
          </Field>
          <Checkbox label="Đồng ý điều khoản sử dụng" defaultChecked />
          <Switch label="Bật thông báo bảo mật" />
          <Tabs
            items={[
              { value: 'overview', label: 'Tổng quan', content: <Badge tone="success">Đang hoạt động</Badge> },
              { value: 'logs', label: 'Nhật ký', content: <p>Chưa có sự kiện.</p> },
            ]}
          />
        </main>
      </VoocProvider>
    );

    const results = await axe.run(container);
    expect(results.violations).toEqual([]);
  });

  it('supports CheckboxGroup, SplitButton, CircularProgress, List, DateRangePicker, and Illustration with 0 axe violations', async () => {
    const user = userEvent.setup();
    const onGroupChange = vi.fn();
    const onPrimary = vi.fn();
    const onMenu = vi.fn();
    const onRange = vi.fn();

    const { container } = render(
      <VoocProvider defaultLocale="vi">
        <main>
          <CheckboxGroup
            value={['a']}
            onValueChange={onGroupChange}
            options={[
              { value: 'a', label: 'Thông báo email' },
              { value: 'b', label: 'Thông báo hệ thống' },
            ]}
          />
          <SplitButton
            label="Xuất bản"
            menuAriaLabel="Tùy chọn xuất bản"
            onPrimaryClick={onPrimary}
            onMenuClick={onMenu}
          />
          <CircularProgress value={80} label="Tiến độ hoàn thành" />
          <DateRangePicker value={{ start: null, end: null }} onChange={onRange} />
          <List
            items={[
              { id: '1', title: 'Sơn Trà', subtitle: 'Đà Nẵng' },
            ]}
          />
          <Illustration name="error-404" />
        </main>
      </VoocProvider>
    );

    await user.click(screen.getByText('Thông báo hệ thống'));
    expect(onGroupChange).toHaveBeenCalledWith(['a', 'b']);

    await user.click(screen.getByRole('button', { name: 'Xuất bản' }));
    await user.click(screen.getByRole('button', { name: 'Tùy chọn xuất bản' }));
    expect(onPrimary).toHaveBeenCalledTimes(1);
    expect(onMenu).toHaveBeenCalledTimes(1);

    const results = await axe.run(container);
    expect(results.violations).toEqual([]);
  });
});
