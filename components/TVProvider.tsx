'use client';

import { ReactNode, useEffect, useCallback } from 'react';
import { getRemoteAction, getNavigationDirection } from '@/lib/remoteControl';

interface TVProviderProps {
  children: ReactNode;
}

/**
 * Global TV remote control provider
 * Handles keyboard/remote input and provides semantic actions
 * Prevents default browser behavior for TV navigation keys
 */
export default function TVProvider({ children }: TVProviderProps) {
  const handleRemoteInput = useCallback((e: KeyboardEvent) => {
    // Prevent scrolling/default behavior for navigation keys
    const direction = getNavigationDirection(e.key);
    if (direction) {
      // Allow arrow keys in inputs to work normally
      const target = e.target as HTMLElement;
      if (target.tagName !== 'INPUT' && target.tagName !== 'TEXTAREA') {
        e.preventDefault();
      }
    }

    // Check for remote actions
    const action = getRemoteAction(e.key);
    if (action) {
      // Dispatch custom event that components can listen to
      const event = new CustomEvent('tv-remote', {
        detail: { action, key: e.key },
      });
      window.dispatchEvent(event);
    }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleRemoteInput);
    return () => {
      window.removeEventListener('keydown', handleRemoteInput);
    };
  }, [handleRemoteInput]);

  return <>{children}</>;
}
