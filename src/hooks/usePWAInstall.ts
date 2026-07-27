import { useState, useEffect, useCallback } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const BANNER_STORAGE_KEY = 'mucare-install-dismissed';
const INSTALL_DONE_KEY = 'mucare-installed';

function isStandalone(): boolean {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as unknown as { standalone?: boolean }).standalone === true
  );
}

function detectIOS(): boolean {
  const ua = window.navigator.userAgent;
  const isIOS = /iPad|iPhone|iPod/.test(ua);
  // iOS WebView reports as Mac since iOS 13 on iPad, so also check for absence of Chrome/Firefox/Safari on macOS
  const isIPad = /Macintosh/.test(ua) && 'ontouchend' in document;
  return isIOS || isIPad;
}

export function usePWAInstall(enabled: boolean) {
  const [bannerVisible, setBannerVisible] = useState(false);
  const [iosModalOpen, setIosModalOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    if (isStandalone()) {
      setInstalled(true);
      setBannerVisible(false);
      return;
    }

    if (sessionStorage.getItem(INSTALL_DONE_KEY) === 'yes') {
      setInstalled(true);
      return;
    }

    const dismissed = localStorage.getItem(BANNER_STORAGE_KEY);
    if (!dismissed) {
      // small delay so banner appears after login transition
      const t = setTimeout(() => setBannerVisible(true), 600);
      return () => clearTimeout(t);
    }
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);

    const installedHandler = () => {
      setInstalled(true);
      setBannerVisible(false);
      sessionStorage.setItem(INSTALL_DONE_KEY, 'yes');
    };
    window.addEventListener('appinstalled', installedHandler);

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
      window.removeEventListener('appinstalled', installedHandler);
    };
  }, [enabled]);

  const triggerInstall = useCallback(async () => {
    if (detectIOS()) {
      setIosModalOpen(true);
      return;
    }
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setInstalled(true);
        sessionStorage.setItem(INSTALL_DONE_KEY, 'yes');
      }
      setDeferredPrompt(null);
      setBannerVisible(false);
    }
  }, [deferredPrompt]);

  const dismissBanner = useCallback(() => {
    setBannerVisible(false);
    localStorage.setItem(BANNER_STORAGE_KEY, '1');
  }, []);

  const closeIosModal = useCallback(() => setIosModalOpen(false), []);

  return {
    bannerVisible,
    iosModalOpen,
    installed,
    isIOS: detectIOS(),
    triggerInstall,
    dismissBanner,
    closeIosModal,
  };
}
