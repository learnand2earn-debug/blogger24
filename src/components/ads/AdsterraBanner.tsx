'use client';

import React, { useEffect, useId, useRef } from 'react';
import { ExternalLink, Sparkles, ArrowUpRight } from 'lucide-react';
import {
  BANNER_DIMENSIONS,
  BannerSize,
  getBannerCodeForSize,
} from '@/lib/adsterra';
import { useAdsterra } from './AdsterraContext';

interface AdsterraBannerProps {
  size: BannerSize;
  className?: string;
  label?: string;
}

/**
 * Renders a fixed-size Adsterra banner (728x90, 468x60, 320x50, 300x250, 160x600, 160x300)
 * inside an isolated iframe srcDoc so multiple `atOptions` banners on the same page
 * never overwrite each other's global `window.atOptions`.
 */
export const AdsterraBanner: React.FC<AdsterraBannerProps> = ({
  size,
  className = '',
  label = 'Advertisement',
}) => {
  const { config, isAdAllowed } = useAdsterra();
  const frameId = useId();

  if (!isAdAllowed) return null;

  const code = getBannerCodeForSize(config, size)?.trim();
  if (!code) return null;

  const { width, height } = BANNER_DIMENSIONS[size];

  const srcDoc = `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        background: transparent;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
        width: ${width}px;
        height: ${height}px;
      }
    </style>
  </head>
  <body>
    ${code}
  </body>
</html>`;

  return (
    <div className={`w-full max-w-full flex flex-col items-center justify-center overflow-hidden ${className}`}>
      <span className="text-[10px] uppercase tracking-widest text-gray-500 mb-1.5 select-none">
        {label}
      </span>
      <div
        className="overflow-x-auto no-scrollbar rounded-xl border border-[#1C2333] bg-[#0B0F17] shadow-md flex items-center justify-center max-w-full"
        style={{ width: `${width}px`, maxWidth: '100%', minHeight: `${height}px` }}
      >
        <iframe
          title={`Adsterra ${size} (${frameId})`}
          srcDoc={srcDoc}
          width={width}
          height={height}
          scrolling="no"
          frameBorder={0}
          style={{ border: 0, width: `${width}px`, height: `${height}px`, maxWidth: '100%' }}
          sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
        />
      </div>
    </div>
  );
};

interface ResponsiveAdBannerProps {
  className?: string;
}

/**
 * Responsive horizontal leaderboard:
 * - Desktop (lg+): 728x90
 * - Tablet (sm-md): 468x60
 * - Mobile (<sm): 320x50
 */
export const ResponsiveAdBanner: React.FC<ResponsiveAdBannerProps> = ({ className = '' }) => {
  const { config, isAdAllowed } = useAdsterra();

  if (!isAdAllowed) return null;

  const hasAny = Boolean(
    config.banner728x90?.trim() ||
      config.banner468x60?.trim() ||
      config.banner320x50?.trim()
  );

  if (!hasAny) return null;

  return (
    <div className={`w-full flex justify-center ${className}`}>
      {config.banner728x90?.trim() && (
        <div className="hidden lg:flex w-full justify-center">
          <AdsterraBanner size="728x90" />
        </div>
      )}
      {config.banner468x60?.trim() && (
        <div className="hidden sm:flex lg:hidden w-full justify-center">
          <AdsterraBanner size="468x60" />
        </div>
      )}
      {config.banner320x50?.trim() && (
        <div className="flex sm:hidden w-full justify-center">
          <AdsterraBanner size="320x50" />
        </div>
      )}
    </div>
  );
};

interface AdsterraNativeBannerProps {
  className?: string;
}

/**
 * Renders the Adsterra Native Banner script + container div cleanly inside a styled wrapper.
 */
export const AdsterraNativeBanner: React.FC<AdsterraNativeBannerProps> = ({ className = '' }) => {
  const { config, isAdAllowed } = useAdsterra();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isAdAllowed || !config.nativeBannerCode?.trim() || !containerRef.current) return;

    const host = containerRef.current;
    host.innerHTML = '';

    const temp = document.createElement('div');
    temp.innerHTML = config.nativeBannerCode.trim();

    const nodes = Array.from(temp.childNodes);
    const scriptNodes: HTMLScriptElement[] = [];

    // Mount container divs first so the container element exists before the script runs
    for (const node of nodes) {
      if (node.nodeName.toLowerCase() === 'script') {
        scriptNodes.push(node as HTMLScriptElement);
      } else {
        host.appendChild(node.cloneNode(true));
      }
    }

    for (const orig of scriptNodes) {
      const script = document.createElement('script');
      for (const attr of Array.from(orig.attributes)) {
        script.setAttribute(attr.name, attr.value);
      }
      if (!orig.src && orig.textContent) {
        script.textContent = orig.textContent;
      }
      host.appendChild(script);
    }

    return () => {
      host.innerHTML = '';
    };
  }, [isAdAllowed, config.nativeBannerCode]);

  if (!isAdAllowed || !config.nativeBannerCode?.trim()) return null;

  return (
    <div className={`w-full rounded-2xl bg-[#11151F] border border-[#1C2333] p-4 shadow-lg shadow-black/30 ${className}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-gray-500">
          Sponsored Content
        </span>
      </div>
      <div ref={containerRef} className="w-full min-h-[100px] overflow-hidden" />
    </div>
  );
};

interface AdsterraSmartlinkBannerProps {
  variant?: 'horizontal' | 'sidebar' | 'in-article';
  title?: string;
  description?: string;
  ctaText?: string;
  className?: string;
}

/**
 * Clickable Smartlink / Direct Link sponsored placement using the configured Adsterra Smartlink URL.
 */
export const AdsterraSmartlinkBanner: React.FC<AdsterraSmartlinkBannerProps> = ({
  variant = 'horizontal',
  title = 'Discover Exclusive Tech Deals & Featured Resources',
  description = 'Explore curated tools, offers, and partner highlights handpicked for UbaidBlogs readers.',
  ctaText = 'Explore Now',
  className = '',
}) => {
  const { config, isAdAllowed } = useAdsterra();

  if (!isAdAllowed || !config.smartlinkUrl?.trim()) return null;

  if (variant === 'sidebar') {
    return (
      <a
        href={config.smartlinkUrl}
        target="_blank"
        rel="nofollow sponsored noopener noreferrer"
        className={`group block rounded-2xl bg-gradient-to-br from-[#141927] via-[#11151F] to-[#0D111A] border border-[#FFD21F]/30 hover:border-[#FFD21F]/70 p-5 shadow-lg shadow-black/40 transition-all duration-200 ${className}`}
      >
        <div className="flex items-center justify-between mb-2.5">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FFD21F]/15 text-[#FFD21F]">
            <Sparkles className="w-3 h-3" />
            Sponsored
          </span>
          <ExternalLink className="w-3.5 h-3.5 text-gray-500 group-hover:text-[#FFD21F] transition-colors" />
        </div>
        <h3 className="text-sm font-extrabold text-white group-hover:text-[#FFD21F] transition-colors leading-snug mb-2">
          {title}
        </h3>
        <p className="text-xs text-gray-400 leading-relaxed mb-4">
          {description}
        </p>
        <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFD21F] text-black font-extrabold text-xs group-hover:bg-[#FFE047] transition-colors">
          <span>{ctaText}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </div>
      </a>
    );
  }

  return (
    <a
      href={config.smartlinkUrl}
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      className={`group relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#131826] via-[#11151F] to-[#171D2D] border border-[#FFD21F]/25 hover:border-[#FFD21F]/60 px-5 py-4 shadow-lg shadow-black/30 overflow-hidden transition-all duration-200 ${className}`}
    >
      <div className="flex flex-col gap-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#FFD21F]/15 text-[#FFD21F]">
            <Sparkles className="w-3 h-3" />
            Sponsored Partner
          </span>
        </div>
        <h3 className="text-sm sm:text-base font-extrabold text-white group-hover:text-[#FFD21F] transition-colors">
          {title}
        </h3>
        <p className="text-xs text-gray-400 line-clamp-2">
          {description}
        </p>
      </div>
      <span className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FFD21F] text-black font-extrabold text-xs group-hover:bg-[#FFE047] transition-colors shadow-[0_0_14px_rgba(255,210,31,0.25)]">
        <span>{ctaText}</span>
        <ArrowUpRight className="w-4 h-4" />
      </span>
    </a>
  );
};
