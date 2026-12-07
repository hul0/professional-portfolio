'use client';

import * as React from 'react';
import Snowfall from 'react-snowfall';
import { useTheme } from 'next-themes';
import { siteConfig } from '@/config';

const emptySubscribe = () => () => {};

function useIsMounted() {
  return React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

function subscribeReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  mediaQuery.addEventListener('change', callback);
  return () => mediaQuery.removeEventListener('change', callback);
}

function usePrefersReducedMotion() {
  return React.useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    () => false
  );
}

export default function SnowOverlay() {
  const mounted = useIsMounted();
  const prefersReducedMotion = usePrefersReducedMotion();
  const { resolvedTheme } = useTheme();
  const { snow } = siteConfig;

  if (!mounted || !snow.enabled || prefersReducedMotion) {
    return null;
  }

  const color = resolvedTheme === 'light' ? snow.lightColor : snow.darkColor;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-20"
    >
      <Snowfall
        color={color}
        snowflakeCount={snow.snowflakeCount}
        speed={snow.speed}
        wind={snow.wind}
        radius={snow.radius}
        style={{
          position: 'fixed',
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}
