'use client';

import React, { createContext, useContext } from 'react';
import { usePathname } from 'next/navigation';
import { AdsterraConfig } from '@/types';
import { DEFAULT_ADSTERRA_CONFIG } from '@/lib/adsterra';

interface AdsterraContextValue {
  config: AdsterraConfig;
  isAdAllowed: boolean;
}

const AdsterraContext = createContext<AdsterraContextValue>({
  config: DEFAULT_ADSTERRA_CONFIG,
  isAdAllowed: true,
});

export function AdsterraProvider({
  config,
  children,
}: {
  config: AdsterraConfig;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith('/admin') ?? false;
  const isAdAllowed = Boolean(config.enabled) && !isAdminRoute;

  return (
    <AdsterraContext.Provider value={{ config, isAdAllowed }}>
      {children}
    </AdsterraContext.Provider>
  );
}

export function useAdsterra() {
  return useContext(AdsterraContext);
}
