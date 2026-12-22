'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, RotateCcw, Loader2 } from 'lucide-react';

interface LiveViewsCardProps {
  initialViews: number;
}

export const LiveViewsCard: React.FC<LiveViewsCardProps> = ({ initialViews }) => {
  const [totalViews, setTotalViews] = useState(initialViews);
  const [resetting, setResetting] = useState(false);
  const router = useRouter();

  // Poll real-time views every 10 seconds while Admin Dashboard is open
  useEffect(() => {
    let active = true;

    const fetchLiveViews = async () => {
      try {
        const res = await fetch('/api/admin/views', { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        if (active && typeof data.totalViews === 'number') {
          setTotalViews(data.totalViews);
        }
      } catch {
        // Ignore transient network errors
      }
    };

    const interval = setInterval(fetchLiveViews, 10000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  const handleReset = async () => {
    if (!window.confirm('Reset all post views to 0? Real-time counting will start fresh from 0.')) {
      return;
    }

    setResetting(true);
    try {
      const res = await fetch('/api/admin/views', { method: 'POST' });
      if (res.ok) {
        setTotalViews(0);
        router.refresh();
      }
    } finally {
      setResetting(false);
    }
  };

  return (
    <div className="p-5 rounded-2xl bg-[#111622] border border-[#1C2538] flex flex-col justify-between shadow-lg">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-gray-400">Total Views</span>
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-green-500/15 text-green-400 text-[9px] font-bold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            Live
          </span>
        </div>
        <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#168CFF]/15 text-[#168CFF]">
          <Eye className="w-4 h-4" />
        </div>
      </div>

      <div>
        <span className="text-2xl sm:text-3xl font-black text-white tracking-tight block mb-1">
          {totalViews.toLocaleString()}
        </span>
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] text-gray-500 font-medium">
            Real-time visitor views
          </span>
          <button
            type="button"
            onClick={handleReset}
            disabled={resetting}
            title="Reset all views to 0"
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#182030] hover:bg-red-950/60 text-[10px] font-semibold text-gray-300 hover:text-red-300 border border-[#253047] hover:border-red-500/40 transition-colors"
          >
            {resetting ? (
              <Loader2 className="w-2.5 h-2.5 animate-spin" />
            ) : (
              <RotateCcw className="w-2.5 h-2.5" />
            )}
            <span>Reset 0</span>
          </button>
        </div>
      </div>
    </div>
  );
};
