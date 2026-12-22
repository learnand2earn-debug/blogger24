'use client';

import { useEffect } from 'react';
import { useAdsterra } from './AdsterraContext';

/**
 * Extracts <script> tags (or a bare script URL) and appends them to document.body / head.
 * Returns a cleanup function that removes the injected script nodes on unmount.
 */
function injectRawScriptSnippet(
  snippet: string,
  markerId: string,
  target: 'head' | 'body' = 'body'
): () => void {
  const trimmed = snippet.trim();
  if (!trimmed) return () => {};

  const existing = document.querySelectorAll(`[data-adsterra-unit="${markerId}"]`);
  if (existing.length > 0) return () => {};

  const mountTarget = target === 'head' ? document.head : document.body;
  const createdNodes: HTMLElement[] = [];

  // Case 1: User pasted a bare URL like //pl12345.effectivegatecpm.com/.../invoke.js or https://...
  if (!trimmed.includes('<') && /^(https?:)?\/\//i.test(trimmed)) {
    const script = document.createElement('script');
    script.src = trimmed;
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    script.setAttribute('data-adsterra-unit', markerId);
    mountTarget.appendChild(script);
    createdNodes.push(script);
  } else {
    // Case 2: User pasted full HTML snippet with one or more <script> tags
    const temp = document.createElement('div');
    temp.innerHTML = trimmed;
    const scripts = Array.from(temp.querySelectorAll('script'));

    for (const orig of scripts) {
      const script = document.createElement('script');
      for (const attr of Array.from(orig.attributes)) {
        script.setAttribute(attr.name, attr.value);
      }
      if (!orig.src && orig.textContent) {
        script.textContent = orig.textContent;
      }
      script.setAttribute('data-adsterra-unit', markerId);
      mountTarget.appendChild(script);
      createdNodes.push(script);
    }
  }

  return () => {
    for (const node of createdNodes) {
      node.remove();
    }
  };
}

/**
 * Loads global Adsterra scripts (Popunder in <head> & Social Bar in <body>) on public routes.
 * Automatically disabled on /admin routes.
 */
export function AdsterraGlobalScripts() {
  const { config, isAdAllowed } = useAdsterra();

  useEffect(() => {
    if (!isAdAllowed) return;

    const cleanups: Array<() => void> = [];

    if (config.popunderScript?.trim()) {
      cleanups.push(injectRawScriptSnippet(config.popunderScript, 'popunder', 'head'));
    }

    if (config.socialBarScript?.trim()) {
      cleanups.push(injectRawScriptSnippet(config.socialBarScript, 'social-bar', 'body'));
    }

    return () => {
      for (const cleanup of cleanups) {
        cleanup();
      }
    };
  }, [isAdAllowed, config.popunderScript, config.socialBarScript]);

  return null;
}
