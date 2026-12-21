import type { Meta, StoryObj } from '@storybook/react-vite';
import { PlusIcon, SparklesIcon, Trash2Icon } from '@phuongdpham/vooc-icons';
import {
  Button,
  ButtonGroup,
  Card,
  Checkbox,
  Combobox,
  DatePicker,
  Field,
  FileUpload,
  Grid,
  HStack,
  IconButton,
  NumberInput,
  RadioGroup,
  Select,
  Slider,
  Switch,
  Textarea,
  TextInput,
  ToggleButton,
  useLocale,
  VStack,
} from '@phuongdpham/vooc-ui';
import { useState } from 'react';

const meta: Meta = {
  title: 'Components/Actions & Forms',
};

export default meta;

export const Buttons: StoryObj = {
  render: () => {
    const { locale } = useLocale();
    const isVi = locale === 'vi';
    const [pinned, setPinned] = useState(false);

    return (
      <VStack gap="5" className="mx-auto max-w-4xl">
        <Card title={isVi ? 'Biến thể nút bấm' : 'Button Variants'}>
          <VStack gap="4">
            <HStack gap="2" wrap>
              <Button variant="solid" tone="accent" leftIcon={<PlusIcon size={16} />}>
                {isVi ? 'Tạo dự án mới' : 'Create project'}
              </Button>
              <Button variant="soft" tone="accent">
                {isVi ? 'Xem trước' : 'Preview'}
              </Button>
              <Button variant="outline" tone="neutral">
                {isVi ? 'Hủy thao tác' : 'Cancel'}
              </Button>
              <Button variant="ghost" tone="neutral">
                {isVi ? 'Tìm hiểu thêm' : 'Learn more'}
              </Button>
              <Button variant="solid" tone="danger" leftIcon={<Trash2Icon size={16} />}>
                {isVi ? 'Xóa dữ liệu' : 'Delete'}
              </Button>
              <Button loading>{isVi ? 'Đang xử lý' : 'Saving'}</Button>
            </HStack>

            <HStack gap="3" wrap>
              <Button size="sm">SM — ĐĂNG KÝ</Button>
              <Button size="md">MD — Cập nhật</Button>
              <Button size="lg">LG — Bắt đầu ngay</Button>
              <IconButton variant="outline" aria-label="AI Sparkles">
                <SparklesIcon size={16} />
              </IconButton>
              <ToggleButton pressed={pinned} onPressedChange={setPinned}>
                {pinned ? (isVi ? 'Đã ghim' : 'Pinned') : (isVi ? 'Ghim mục' : 'Pin item')}
              </ToggleButton>
            </HStack>

            <ButtonGroup>
              <Button variant="outline" tone="neutral" size="sm">
                {isVi ? 'Ngày' : 'Day'}
              </Button>
              <Button variant="outline" tone="neutral" size="sm">
                {isVi ? 'Tuần' : 'Week'}
              </Button>
              <Button variant="outline" tone="neutral" size="sm">
                {isVi ? 'Tháng' : 'Month'}
              </Button>
            </ButtonGroup>
          </VStack>
        </Card>
      </VStack>
    );
  },
};

export const FormControls: StoryObj = {
  render: () => {
    const { locale } = useLocale();
    const isVi = locale === 'vi';
    const [qty, setQty] = useState(3);
    const [moduleVal, setModuleVal] = useState('sys');
    const [date, setDate] = useState<Date | null>(new Date(2026, 11, 21));
    const [volume, setVolume] = useState(65);

    return (
      <Card
        className="mx-auto max-w-4xl"
        title={isVi ? 'Biểu mẫu & Điều khiển nhập liệu' : 'Form Inputs & Controls'}
        description={
          isVi
            ? 'Tự động chuẩn hóa Unicode NFC và tìm kiếm không dấu tiếng Việt.'
            : 'Includes Unicode NFC normalization and accent-insensitive Vietnamese search.'
        }
      >
        <Grid cols={2} gap="5">
          <Field
            label={isVi ? 'Họ và tên' : 'Full name'}
            required
            hint={isVi ? 'Hỗ trợ đầy đủ dấu tiếng Việt' : 'Supports full Vietnamese diacritics'}
          >
            {({ id, describedBy }) => (
              <TextInput
                id={id}
                aria-describedby={describedBy}
                defaultValue={isVi ? 'Nguyễn Minh Ất' : 'Minh Nguyen'}
              />
            )}
          </Field>

          <Field label={isVi ? 'Mật khẩu' : 'Password'} required>
            {({ id }) => <TextInput id={id} type="password" defaultValue="vooc-design-2026" />}
          </Field>

          <Field label={isVi ? 'Vai trò' : 'Role'}>
            <Select
              defaultValue="designer"
              options={[
                { value: 'designer', label: isVi ? 'Thiết kế sản phẩm' : 'Product Designer' },
                { value: 'engineer', label: isVi ? 'Kỹ sư giao diện' : 'UI Engineer' },
                { value: 'pm', label: isVi ? 'Quản lý sản phẩm' : 'Product Manager' },
              ]}
            />
          </Field>

          <Field
            label={isVi ? 'Phân hệ (thử gõ "quan ly")' : 'Module (try typing "quan ly")'}
          >
            <Combobox
              value={moduleVal}
              onValueChange={setModuleVal}
              options={[
                { value: 'sys', label: 'Quản lý hệ thống', description: 'System administration' },
                { value: 'sec', label: 'Bảo mật đăng nhập', description: 'Auth & SSO' },
                { value: 'bil', label: 'Thanh toán hóa đơn', description: 'Billing & invoices' },
              ]}
            />
          </Field>

          <Field label={isVi ? 'Ngày phát hành' : 'Release date'}>
            <DatePicker value={date} onChange={setDate} />
          </Field>

          <Field label={isVi ? 'Số lượng thành viên' : 'Team seats'}>
            <NumberInput value={qty} onChange={setQty} min={1} max={50} />
          </Field>

          <div className="sm:col-span-2">
            <Field label={isVi ? 'Ghi chú phát hành' : 'Release notes'} optional>
              <Textarea
                placeholder={
                  isVi
                    ? 'Mô tả ngắn gọn các thay đổi trong phiên bản này...'
                    : 'Briefly describe what changed in this release...'
                }
              />
            </Field>
          </div>

          <VStack gap="3">
            <Checkbox
              defaultChecked
              label={isVi ? 'Bật chế độ tương phản cao' : 'Enable accessible focus outlines'}
              description={isVi ? 'Đạt chuẩn WCAG 2.2 AA' : 'Meets WCAG 2.2 AA requirements'}
            />
            <Switch
              defaultChecked
              label={isVi ? 'Đồng bộ chủ đề hệ thống' : 'Sync with OS theme'}
            />
            <Field label={`${isVi ? 'Mật độ hiển thị' : 'Scale'} (${volume}%)`}>
              <Slider value={volume} onValueChange={setVolume} aria-label="Scale" />
            </Field>
          </VStack>

          <RadioGroup
            defaultValue="comfortable"
            options={[
              {
                value: 'comfortable',
                label: isVi ? 'Thoải mái (Khuyên dùng)' : 'Comfortable (Recommended)',
                description: isVi ? 'Tối ưu cho văn bản tiếng Việt' : 'Extra headroom for diacritics',
              },
              {
                value: 'compact',
                label: isVi ? 'Gọn gàng' : 'Compact',
                description: isVi ? 'Phù hợp bảng dữ liệu dày' : 'For dense data tables',
              },
            ]}
          />

          <div className="sm:col-span-2">
            <FileUpload maxMb={5} />
          </div>
        </Grid>
      </Card>
    );
  },
};
