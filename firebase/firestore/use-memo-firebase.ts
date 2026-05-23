'use client';
import { useMemo } from 'react';

/**
 * Hook to stabilize a Firestore reference or query to prevent infinite re-renders.
 */
export function useMemoFirebase<T>(factory: () => T, dependencies: any[]): T {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(factory, dependencies);
}
