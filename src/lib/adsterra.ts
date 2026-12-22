import { AdsterraConfig } from '@/types';

/**
 * Live Adsterra configuration for UbaidBlogs.
 *
 * Domain / Website ID: 6303642
 * Smartlink URL: https://araplhn.org/4/211dd0d042c8c5dafa39d082e85bf9c2
 *
 * All Adsterra units (Popunder, Social Bar, Native Banner, Smartlink, and
 * Banners 728x90, 468x60, 320x50, 300x250, 160x600, 160x300) are pre-wired here.
 */
export const DEFAULT_ADSTERRA_CONFIG: AdsterraConfig = {
  enabled: true,
  domainId: '6303642',
  smartlinkUrl: 'https://araplhn.org/4/211dd0d042c8c5dafa39d082e85bf9c2',
  popunderScript:
    '<script data-cfasync="false" src="https://abscloud.org/1/48a077212a842ffa1c668c478c235884"></script>',
  socialBarScript:
    '<script data-cfasync="false" src="https://bauval.org/14/8c2fa0f9736cc71974b0f134e809da77"></script>',
  nativeBannerCode:
    '<script async fetchpriority="high" data-cfasync="false" src="https://bauval.org/21/702df4018b0fcaaf6a35dd24c9d855ee"></script>\n<div id="container-702df4018b0fcaaf6a35dd24c9d855ee"></div>',
  banner728x90: `<script>
  atOptions = {
    'key' : '42ae919f1b24f74f1de4b4d143d014b1',
    'format' : 'iframe',
    'height' : 90,
    'width' : 728,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/42ae919f1b24f74f1de4b4d143d014b1"></script>`,
  banner468x60: `<script>
  atOptions = {
    'key' : 'd1f31ea6abb60e1b17bb7c023709eea7',
    'format' : 'iframe',
    'height' : 60,
    'width' : 468,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/d1f31ea6abb60e1b17bb7c023709eea7"></script>`,
  banner320x50: `<script>
  atOptions = {
    'key' : '00cfccb56c9994e912885d97220a338f',
    'format' : 'iframe',
    'height' : 50,
    'width' : 320,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/00cfccb56c9994e912885d97220a338f"></script>`,
  banner300x250: `<script>
  atOptions = {
    'key' : '8b0bace018f3138e16d7906e7d61e226',
    'format' : 'iframe',
    'height' : 250,
    'width' : 300,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/8b0bace018f3138e16d7906e7d61e226"></script>`,
  banner160x600: `<script>
  atOptions = {
    'key' : '0d0b89d2eecf87afff545a2f714e3359',
    'format' : 'iframe',
    'height' : 600,
    'width' : 160,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/0d0b89d2eecf87afff545a2f714e3359"></script>`,
  banner160x300: `<script>
  atOptions = {
    'key' : 'd2cfe9a0bc31c540295a07243d56e22c',
    'format' : 'iframe',
    'height' : 300,
    'width' : 160,
    'params' : {}
  };
</script>
<script data-cfasync="false" src="https://bauval.org/22/d2cfe9a0bc31c540295a07243d56e22c"></script>`,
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

function pickNonEmpty(value: string | undefined, fallback: string): string {
  return value && value.trim().length > 0 ? value : fallback;
}

export function mergeAdsterraConfig(partial?: Partial<AdsterraConfig>): AdsterraConfig {
  if (!partial) return { ...DEFAULT_ADSTERRA_CONFIG };
  return {
    enabled: partial.enabled ?? DEFAULT_ADSTERRA_CONFIG.enabled,
    domainId: pickNonEmpty(partial.domainId, DEFAULT_ADSTERRA_CONFIG.domainId),
    smartlinkUrl: pickNonEmpty(partial.smartlinkUrl, DEFAULT_ADSTERRA_CONFIG.smartlinkUrl),
    popunderScript: pickNonEmpty(partial.popunderScript, DEFAULT_ADSTERRA_CONFIG.popunderScript),
    socialBarScript: pickNonEmpty(partial.socialBarScript, DEFAULT_ADSTERRA_CONFIG.socialBarScript),
    nativeBannerCode: pickNonEmpty(partial.nativeBannerCode, DEFAULT_ADSTERRA_CONFIG.nativeBannerCode),
    banner728x90: pickNonEmpty(partial.banner728x90, DEFAULT_ADSTERRA_CONFIG.banner728x90),
    banner468x60: pickNonEmpty(partial.banner468x60, DEFAULT_ADSTERRA_CONFIG.banner468x60),
    banner320x50: pickNonEmpty(partial.banner320x50, DEFAULT_ADSTERRA_CONFIG.banner320x50),
    banner300x250: pickNonEmpty(partial.banner300x250, DEFAULT_ADSTERRA_CONFIG.banner300x250),
    banner160x600: pickNonEmpty(partial.banner160x600, DEFAULT_ADSTERRA_CONFIG.banner160x600),
    banner160x300: pickNonEmpty(partial.banner160x300, DEFAULT_ADSTERRA_CONFIG.banner160x300),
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
