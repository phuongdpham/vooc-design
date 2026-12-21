import type { Meta, StoryObj } from '@storybook/react-vite';
import { iconRegistry, type VoocIconName } from '@phuongdpham/vooc-icons';
import {
  Badge,
  Card,
  Code,
  Grid,
  Heading,
  HStack,
  Kbd,
  LanguageSwitcher,
  Surface,
  Text,
  TextInput,
  ThemeSwitcher,
  useLocale,
  useTheme,
  VStack,
} from '@phuongdpham/vooc-ui';
import { useState } from 'react';
import voocHeroDark from '../../../../assets/brand/vooc-hero-dark.jpg';
import voocHeroLight from '../../../../assets/brand/vooc-hero-light.jpg';

const meta: Meta = {
  title: 'Foundations/Overview',
};

export default meta;

const semanticSwatches = [
  { name: 'surface.canvas', cls: 'bg-surface-canvas border-border-default' },
  { name: 'surface.raised', cls: 'bg-surface-raised border-border-default' },
  { name: 'surface.sunken', cls: 'bg-surface-sunken border-border-default' },
  { name: 'action.primaryBg', cls: 'bg-action-primary-bg border-transparent' },
  { name: 'action.dangerBg', cls: 'bg-action-danger-bg border-transparent' },
  { name: 'status.successBg', cls: 'bg-status-success-bg border-status-success-border' },
  { name: 'status.warningBg', cls: 'bg-status-warning-bg border-status-warning-border' },
  { name: 'status.infoBg', cls: 'bg-status-info-bg border-status-info-border' },
];

export const ColorsAndTypography: StoryObj = {
  render: () => {
    const { locale } = useLocale();
    const { resolvedTheme } = useTheme();
    const isVi = locale === 'vi';
    return (
      <VStack gap="6" className="mx-auto max-w-5xl">
        {/* Nano Banana 3 theme-reactive Voọc Chà Vá Chân Nâu hero banner */}
        <div className="relative overflow-hidden rounded-2xl border border-border-subtle bg-surface-raised shadow-sm">
          <img
            src={resolvedTheme === 'dark' ? voocHeroDark : voocHeroLight}
            alt="Vooc Chà Vá Chân Nâu editorial artwork"
            className="h-64 w-full object-cover object-right sm:h-72"
          />
          <div className="absolute inset-0 flex flex-col justify-between p-6 sm:max-w-lg sm:p-8">
            <HStack gap="2">
              <ThemeSwitcher />
              <LanguageSwitcher />
              <Badge tone="info">Nano Banana 3</Badge>
            </HStack>
            <VStack gap="2">
              <Heading level={1}>
                {isVi ? 'Hệ thống thiết kế Vooc' : 'Vooc Design System'}
              </Heading>
              <Text size="sm" tone="secondary">
                {isVi
                  ? 'Cảm hứng từ Voọc chà vá chân nâu Sơn Trà — hiện đại, tinh gọn, đạt chuẩn WCAG 2.2 AA và tối ưu dấu tiếng Việt.'
                  : 'Inspired by Vietnam’s Red-shanked douc langur — modern, concise, WCAG 2.2 AA verified, and built for EN & VI.'}
              </Text>
            </VStack>
          </div>
        </div>

        <Card
          title={isVi ? 'Bảng màu Voọc Chà Vá Chân Nâu (OKLCH)' : 'Voọc Chà Vá Chân Nâu OKLCH Tokens'}
          description={
            isVi
              ? 'Xám bạc · Obsidian · Chân nâu (#A12F10) · Rừng xanh Sơn Trà · Vàng má — tự động Sáng/Tối qua CSS light-dark().'
              : 'Silver-ash · Obsidian · Chestnut rust (#A12F10) · Sơn Trà canopy green · Saffron — adapts via CSS light-dark().'
          }
        >
          <Grid cols={4} gap="3">
            {semanticSwatches.map((s) => (
              <VStack key={s.name} gap="2">
                <div className={`h-14 w-full rounded-lg border ${s.cls}`} />
                <Code className="w-fit text-xs">{s.name}</Code>
              </VStack>
            ))}
          </Grid>
        </Card>

        <Card
          title={isVi ? 'Kiểu chữ & Kiểm thử dấu tiếng Việt' : 'Typography & Vietnamese Diacritic Stress Test'}
          description="Be Vietnam Pro (Headings · 1.3) + Inter (Body · 1.6) + JetBrains Mono"
        >
          <VStack gap="4">
            <Heading level={1}>ĐĂNG KÝ NGAY — Quản lý cấu hình bảo mật</Heading>
            <Heading level={2}>Cập nhật dữ liệu hệ thống đa ngôn ngữ (Ấ, Ế, Ố, Ữ, Ậ)</Heading>
            <Heading level={3}>Thiết kế tinh gọn, rõ ràng trên cả giao diện Sáng và Tối</Heading>
            <Text>
              Tiếng Việt có nhiều dấu thanh và dấu phụ chồng lên nhau như <strong>tiếng, ngưỡng, khuỷu, ấp ủ, đặc biệt</strong>.
              Chiều cao dòng 1.6 và đệm dọc rộng rãi giúp văn bản luôn sắc nét, không bị cắt dấu ở nút bấm, thẻ hay ô nhập liệu.
            </Text>
            <HStack gap="2" wrap>
              <Badge tone="info">Be Vietnam Pro</Badge>
              <Badge tone="neutral">Inter Variable</Badge>
              <Code>line-height: 1.6</Code>
              <Kbd>⌘K</Kbd>
            </HStack>
          </VStack>
        </Card>
      </VStack>
    );
  },
};

export const IconGallery: StoryObj = {
  render: () => {
    const [q, setQ] = useState('');
    const names = (Object.keys(iconRegistry) as VoocIconName[]).filter((n) =>
      n.includes(q.toLowerCase().trim())
    );
    return (
      <VStack gap="4" className="mx-auto max-w-5xl">
        <HStack justify="between" wrap>
          <Heading level={2}>Vooc Icons ({names.length})</Heading>
          <div className="w-64">
            <TextInput value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter icons..." />
          </div>
        </HStack>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 md:grid-cols-6">
          {names.map((name) => {
            const Icon = iconRegistry[name];
            return (
              <Surface key={name} level="raised" padding="3" className="flex flex-col items-center gap-2 text-center">
                <Icon size={20} className="text-text-primary" />
                <span className="truncate text-xs text-text-muted">{name}</span>
              </Surface>
            );
          })}
        </div>
      </VStack>
    );
  },
};
