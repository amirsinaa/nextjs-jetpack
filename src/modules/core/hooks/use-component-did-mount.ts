import { type EffectCallback, useEffect } from 'react';

export default function useComponentDidMount(callback: EffectCallback) {
  // biome-ignore lint/correctness/useExhaustiveDependencies: must only run on mount
  useEffect(callback, []);
}
