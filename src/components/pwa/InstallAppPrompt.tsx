'use client';

import { useEffect, useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { QaloonLogo } from '@/components/brand/QaloonLogo';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

const DISMISS_KEY = 'qaloon-install-dismissed-at-v1';
const DISMISS_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function isStandaloneMode(): boolean {
  if (typeof window === 'undefined') return false;
  const mediaStandalone = window.matchMedia?.('(display-mode: standalone)').matches;
  const iosStandalone =
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
  return Boolean(mediaStandalone || iosStandalone);
}

function isIosSafari(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = window.navigator.userAgent;
  const isIos = /iPad|iPhone|iPod/.test(ua) || (ua.includes('Mac') && 'ontouchend' in document);
  const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
  return isIos && isSafari;
}

function wasRecentlyDismissed(): boolean {
  try {
    const ts = Number(localStorage.getItem(DISMISS_KEY) || 0);
    return Boolean(ts && Date.now() - ts < DISMISS_TTL_MS);
  } catch {
    return false;
  }
}

export function InstallAppPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showIosGuide, setShowIosGuide] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    if (isStandaloneMode() || wasRecentlyDismissed()) return;

    const iosTimer = window.setTimeout(() => {
      if (isIosSafari()) setShowIosGuide(true);
    }, 350);

    const onBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onAppInstalled = () => {
      setInstalled(true);
      setDeferredPrompt(null);
      setShowIosGuide(false);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      window.clearTimeout(iosTimer);
      window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  const handleDismiss = () => {
    setDismissed(true);
    setShowIosGuide(false);
    setDeferredPrompt(null);
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {
      // ignore
    }
  };

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      setInstalled(true);
      setDeferredPrompt(null);
    } else {
      handleDismiss();
    }
  };

  if (installed || dismissed) return null;
  if (!deferredPrompt && !showIosGuide) return null;

  return (
    <div className="fixed inset-x-3 bottom-[4.6rem] z-40 mx-auto max-w-md lg:bottom-5 lg:right-5 lg:left-auto lg:mx-0">
      <div
        className="flex items-center gap-3 rounded-2xl border p-3 backdrop-blur-md"
        style={{
          borderColor: 'var(--accent-emerald-border)',
          backgroundColor: 'var(--bg-surface)',
          boxShadow: 'var(--shadow-elevated)',
        }}
      >
        <QaloonLogo size="sm" showText={false} />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-extrabold" style={{ color: 'var(--ink-primary)' }}>
            Install Qaloon Academy
          </p>
          {deferredPrompt ? (
            <p className="mt-0.5 text-[11px] leading-snug" style={{ color: 'var(--ink-secondary)' }}>
              Add to your home screen for quick daily Qaloon study & Farsh lookup.
            </p>
          ) : (
            <p className="mt-0.5 text-[11px] leading-snug" style={{ color: 'var(--ink-secondary)' }}>
              Tap{' '}
              <span className="inline-flex items-center gap-0.5 font-bold" style={{ color: 'var(--ink-primary)' }}>
                <Share className="inline h-3 w-3" style={{ color: 'var(--accent-emerald)' }} /> Share
              </span>{' '}
              → <strong style={{ color: 'var(--ink-primary)' }}>Add to Home Screen</strong>.
            </p>
          )}
        </div>
        {deferredPrompt && (
          <button
            type="button"
            onClick={handleInstallClick}
            className="inline-flex shrink-0 items-center gap-1 rounded-xl px-3 py-2 text-xs font-bold text-white cursor-pointer"
            style={{ backgroundColor: 'var(--accent-emerald)' }}
          >
            <Download className="h-3.5 w-3.5" />
            <span>Install</span>
          </button>
        )}
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss install banner"
          className="shrink-0 rounded-lg p-1 cursor-pointer"
          style={{ color: 'var(--ink-muted)' }}
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
