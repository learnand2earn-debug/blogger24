import { AdsterraConfig } from '@/types';

/**
 * Default Adsterra configuration for UbaidBlogs.
 *
 * Domain / Website ID: 6303642
 * Smartlink URL: https://asiafilm.org/4/3ea01cd1f9d682775364f05e6e883dda
 *
 * Note: In Adsterra, each ad unit (Popunder, Social Bar, Native Banner, and each
 * Banner size) generates its own unique `<script>` snippet in the Adsterra Publisher
 * Dashboard -> Websites -> All Codes -> Get Code.
 *
 * You can paste those `<script>` snippets either right here OR directly from
 * `/admin/settings` without touching any code.
 */
export const DEFAULT_ADSTERRA_CONFIG: AdsterraConfig = {
  enabled: true,
  domainId: '6303642',
  smartlinkUrl: 'https://asiafilm.org/4/3ea01cd1f9d682775364f05e6e883dda',
  popunderScript: '',
  socialBarScript: '',
  nativeBannerCode: '',
  banner728x90: '',
  banner468x60: '',
  banner320x50: '',
  banner300x250: '',
  banner160x600: '',
  banner160x300: '',
};

export type BannerSize =
  | '728x90'
  | '468x60'
  | '320x50'
  | '300x250'
  | '160x600'
  | '160x300';

export const BANNER_DIMENSIONS: Record<BannerSize, { width: number; height: number; label: string }> = {
  '728x90': { width: 728, height: 90, label: 'Leaderboard (728×90)' },
  '468x60': { width: 468, height: 60, label: 'Horizontal Banner (468×60)' },
  '320x50': { width: 320, height: 50, label: 'Mobile Leaderboard (320×50)' },
  '300x250': { width: 300, height: 250, label: 'Medium Rectangle (300×250)' },
  '160x600': { width: 160, height: 600, label: 'Wide Skyscraper (160×600)' },
  '160x300': { width: 160, height: 300, label: 'Half Skyscraper (160×300)' },
};

export function mergeAdsterraConfig(partial?: Partial<AdsterraConfig>): AdsterraConfig {
  return {
    ...DEFAULT_ADSTERRA_CONFIG,
    ...(partial || {}),
  };
}

export function getBannerCodeForSize(config: AdsterraConfig, size: BannerSize): string {
  switch (size) {
    case '728x90':
      return config.banner728x90;
    case '468x60':
      return config.banner468x60;
    case '320x50':
      return config.banner320x50;
    case '300x250':
      return config.banner300x250;
    case '160x600':
      return config.banner160x600;
    case '160x300':
      return config.banner160x300;
  }
}
