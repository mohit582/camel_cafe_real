import React from 'react';

export const ORDERING_URL = "https://www.talabat.com/qatar/restaurant/660089/camels-cafe?aid=1637";
export const DEEP_LINK_URL = "talabat://qatar/restaurant/660089/camels-cafe?aid=1637";

/**
 * Checks if the user is on a mobile phone (excluding tablets/PCs).
 */
export function isMobilePhone(): boolean {
  if (typeof window === 'undefined' || !window.navigator) return false;
  const ua = window.navigator.userAgent;
  // Check for common mobile phone user agents, specifically avoiding tablets where possible.
  return /Mobi|Android.*Mobile|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
}

/**
 * Handles clicking a Talabat ordering link.
 * On phones, it attempts to open the Talabat native app via a deep link scheme.
 * On PCs or tablets, it opens the web version in a new window/tab.
 */
export function handleTalabatClick(e?: React.MouseEvent) {
  if (e) {
    // Support standard modifier clicks (e.g. Command/Control-Click) on PC/tablets to open in a new tab natively
    if (e.metaKey || e.ctrlKey || e.shiftKey) {
      return;
    }
    e.preventDefault();
  }

  if (isMobilePhone()) {
    // Attempt to open the Talabat app
    const start = Date.now();
    window.location.href = DEEP_LINK_URL;

    // Fallback timer: if the browser didn't suspend after 1500ms, redirect to the web URL
    const timer = setTimeout(() => {
      // If the document still has focus, it means the app didn't open
      if (document.hasFocus() || (Date.now() - start < 2000)) {
        window.location.href = ORDERING_URL;
      }
    }, 1500);

    // Cancel timer if the app succeeds in opening and browser loses focus
    const handleVisibility = () => {
      if (document.hidden) {
        clearTimeout(timer);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('pagehide', () => clearTimeout(timer));
  } else {
    // For PC or tablet, open the website in a new window/tab
    window.open(ORDERING_URL, '_blank', 'noopener,noreferrer');
  }
}
