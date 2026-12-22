'use client';

import React, { useState, useEffect } from 'react';
import { Save, Loader2, CheckCircle2, AlertCircle, DollarSign } from 'lucide-react';
import { AdsterraConfig, SiteSettings } from '@/types';
import { DEFAULT_ADSTERRA_CONFIG } from '@/lib/adsterra';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    fetch('/api/settings')
      .then(res => res.json())
      .then((data: SiteSettings) =>
        setSettings({
          ...data,
          adsterra: {
            ...DEFAULT_ADSTERRA_CONFIG,
            ...(data.adsterra || {}),
          },
        })
      )
      .finally(() => setLoading(false));
  }, []);

  const updateAdsterra = <K extends keyof AdsterraConfig>(key: K, value: AdsterraConfig[K]) => {
    if (!settings) return;
    setSettings({
      ...settings,
      adsterra: {
        ...DEFAULT_ADSTERRA_CONFIG,
        ...(settings.adsterra || {}),
        [key]: value,
      },
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;

    setSaving(true);
    setMsg(null);

    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings)
      });
      const data = await res.json();

      if (res.ok) {
        setMsg({ type: 'success', text: 'Site settings updated successfully!' });
      } else {
        setMsg({ type: 'error', text: data.error || 'Failed to update settings.' });
      }
    } catch {
      setMsg({ type: 'error', text: 'Network error occurred.' });
    } finally {
      setSaving(false);
    }
  };

  if (loading || !settings) {
    return (
      <div className="p-8 text-center text-gray-500">
        Loading site settings...
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 max-w-4xl">
      <div className="pb-4 border-b border-[#1C2538]">
        <h1 className="text-2xl sm:text-3xl font-black text-white">Site Settings</h1>
        <p className="text-xs text-gray-400 mt-1">
          Customize your global site branding, announcement banner, and social media handles.
        </p>
      </div>

      <form onSubmit={handleSave} className="flex flex-col gap-6">
        {/* Branding */}
        <div className="p-6 rounded-2xl bg-[#111622] border border-[#1C2538] flex flex-col gap-4 shadow-xl">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-[#1C2538]">
            General Branding
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">Site Name</label>
              <input
                type="text"
                value={settings.siteName}
                onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                className="w-full bg-[#0C0F17] border border-[#222B3D] text-white text-xs rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FFD21F]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">Tagline</label>
              <input
                type="text"
                value={settings.tagline}
                onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                className="w-full bg-[#0C0F17] border border-[#222B3D] text-white text-xs rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FFD21F]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1.5">Announcement Bar Text</label>
            <input
              type="text"
              value={settings.announcementText}
              onChange={(e) => setSettings({ ...settings, announcementText: e.target.value })}
              className="w-full bg-[#0C0F17] border border-[#222B3D] text-white text-xs rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FFD21F]"
            />
          </div>
        </div>

        {/* Social Media Links */}
        <div className="p-6 rounded-2xl bg-[#111622] border border-[#1C2538] flex flex-col gap-4 shadow-xl">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-[#1C2538]">
            Social Media Channels
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">Facebook URL</label>
              <input
                type="url"
                value={settings.socialLinks.facebook}
                onChange={(e) => setSettings({
                  ...settings,
                  socialLinks: { ...settings.socialLinks, facebook: e.target.value }
                })}
                className="w-full bg-[#0C0F17] border border-[#222B3D] text-white text-xs rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FFD21F]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">YouTube URL</label>
              <input
                type="url"
                value={settings.socialLinks.youtube}
                onChange={(e) => setSettings({
                  ...settings,
                  socialLinks: { ...settings.socialLinks, youtube: e.target.value }
                })}
                className="w-full bg-[#0C0F17] border border-[#222B3D] text-white text-xs rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FFD21F]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">X / Twitter URL</label>
              <input
                type="url"
                value={settings.socialLinks.twitter}
                onChange={(e) => setSettings({
                  ...settings,
                  socialLinks: { ...settings.socialLinks, twitter: e.target.value }
                })}
                className="w-full bg-[#0C0F17] border border-[#222B3D] text-white text-xs rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FFD21F]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">LinkedIn URL</label>
              <input
                type="url"
                value={settings.socialLinks.linkedin}
                onChange={(e) => setSettings({
                  ...settings,
                  socialLinks: { ...settings.socialLinks, linkedin: e.target.value }
                })}
                className="w-full bg-[#0C0F17] border border-[#222B3D] text-white text-xs rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FFD21F]"
              />
            </div>
          </div>
        </div>

        {/* Adsterra Monetization Settings */}
        <div className="p-6 rounded-2xl bg-[#111622] border border-[#FFD21F]/30 flex flex-col gap-5 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#1C2538]">
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-[#FFD21F]" />
              <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                Adsterra Monetization &amp; Ad Codes
              </h2>
            </div>
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-gray-200 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.adsterra?.enabled ?? true}
                onChange={(e) => updateAdsterra('enabled', e.target.checked)}
                className="w-4 h-4 accent-[#FFD21F] rounded"
              />
              <span>Enable Adsterra Ads</span>
            </label>
          </div>

          <p className="text-xs text-gray-400 leading-relaxed">
            Paste each unit&apos;s <strong className="text-gray-200">&lt;script&gt;</strong> embed code from your Adsterra Publisher Dashboard (<em>Websites → All Codes → Get Code</em>). Leave any format blank to hide that slot. Admin pages automatically hide all ads.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">Adsterra Domain / Website ID</label>
              <input
                type="text"
                value={settings.adsterra?.domainId ?? ''}
                onChange={(e) => updateAdsterra('domainId', e.target.value)}
                placeholder="6303642"
                className="w-full bg-[#0C0F17] border border-[#222B3D] text-white text-xs font-mono rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FFD21F]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">Smartlink / Direct Link URL</label>
              <input
                type="url"
                value={settings.adsterra?.smartlinkUrl ?? ''}
                onChange={(e) => updateAdsterra('smartlinkUrl', e.target.value)}
                placeholder="https://..."
                className="w-full bg-[#0C0F17] border border-[#222B3D] text-white text-xs font-mono rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FFD21F]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">Popunder Script (Global)</label>
              <textarea
                rows={3}
                value={settings.adsterra?.popunderScript ?? ''}
                onChange={(e) => updateAdsterra('popunderScript', e.target.value)}
                placeholder="<script src='//pl....js'></script>"
                className="w-full bg-[#0C0F17] border border-[#222B3D] text-white text-xs font-mono rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FFD21F]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">Social Bar Script (Global)</label>
              <textarea
                rows={3}
                value={settings.adsterra?.socialBarScript ?? ''}
                onChange={(e) => updateAdsterra('socialBarScript', e.target.value)}
                placeholder="<script src='//pl....js'></script>"
                className="w-full bg-[#0C0F17] border border-[#222B3D] text-white text-xs font-mono rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FFD21F]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1.5">Native Banner Code (Script + Container Div)</label>
            <textarea
              rows={3}
              value={settings.adsterra?.nativeBannerCode ?? ''}
              onChange={(e) => updateAdsterra('nativeBannerCode', e.target.value)}
              placeholder='<script async="async" data-cfasync="false" src="//..."></script><div id="container-..."></div>'
              className="w-full bg-[#0C0F17] border border-[#222B3D] text-white text-xs font-mono rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FFD21F]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">Banner 728×90 (Desktop Leaderboard)</label>
              <textarea
                rows={3}
                value={settings.adsterra?.banner728x90 ?? ''}
                onChange={(e) => updateAdsterra('banner728x90', e.target.value)}
                placeholder="Paste 728x90 Adsterra script..."
                className="w-full bg-[#0C0F17] border border-[#222B3D] text-white text-xs font-mono rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FFD21F]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">Banner 468×60 (Tablet / In-Content)</label>
              <textarea
                rows={3}
                value={settings.adsterra?.banner468x60 ?? ''}
                onChange={(e) => updateAdsterra('banner468x60', e.target.value)}
                placeholder="Paste 468x60 Adsterra script..."
                className="w-full bg-[#0C0F17] border border-[#222B3D] text-white text-xs font-mono rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FFD21F]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">Banner 320×50 (Mobile Leaderboard)</label>
              <textarea
                rows={3}
                value={settings.adsterra?.banner320x50 ?? ''}
                onChange={(e) => updateAdsterra('banner320x50', e.target.value)}
                placeholder="Paste 320x50 Adsterra script..."
                className="w-full bg-[#0C0F17] border border-[#222B3D] text-white text-xs font-mono rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FFD21F]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">Banner 300×250 (Sidebar &amp; Mid-Article)</label>
              <textarea
                rows={3}
                value={settings.adsterra?.banner300x250 ?? ''}
                onChange={(e) => updateAdsterra('banner300x250', e.target.value)}
                placeholder="Paste 300x250 Adsterra script..."
                className="w-full bg-[#0C0F17] border border-[#222B3D] text-white text-xs font-mono rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FFD21F]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">Banner 160×600 (Sidebar Wide Skyscraper)</label>
              <textarea
                rows={3}
                value={settings.adsterra?.banner160x600 ?? ''}
                onChange={(e) => updateAdsterra('banner160x600', e.target.value)}
                placeholder="Paste 160x600 Adsterra script..."
                className="w-full bg-[#0C0F17] border border-[#222B3D] text-white text-xs font-mono rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FFD21F]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">Banner 160×300 (Sidebar Half Skyscraper)</label>
              <textarea
                rows={3}
                value={settings.adsterra?.banner160x300 ?? ''}
                onChange={(e) => updateAdsterra('banner160x300', e.target.value)}
                placeholder="Paste 160x300 Adsterra script..."
                className="w-full bg-[#0C0F17] border border-[#222B3D] text-white text-xs font-mono rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-[#FFD21F]"
              />
            </div>
          </div>
        </div>

        {/* Feedback message */}
        {msg && (
          <div
            className={`p-4 rounded-xl flex items-center gap-2 text-xs sm:text-sm ${
              msg.type === 'success' ? 'bg-green-950/40 text-green-300 border border-green-500/30' : 'bg-red-950/40 text-red-300 border border-red-500/30'
            }`}
          >
            {msg.type === 'success' ? <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" /> : <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />}
            <span>{msg.text}</span>
          </div>
        )}

        <div>
          <button
            type="submit"
            disabled={saving}
            className="py-3 px-6 rounded-xl bg-[#FFD21F] text-black font-extrabold text-xs sm:text-sm hover:bg-[#FFE047] flex items-center gap-2 shadow-[0_0_15px_rgba(255,210,31,0.3)] transition-all"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>Save All Settings</span>
          </button>
        </div>
      </form>
    </div>
  );
}

