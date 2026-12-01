'use client';
// The current year, computed in the visitor's browser so a statically built page never shows an old year.
import { useSyncExternalStore } from 'react';

const BUILD_YEAR = new Date().getFullYear();
const subscribe = () => () => {};

export function CopyrightYear() {
  const year = useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => BUILD_YEAR);
  return <>{year}</>;
}
