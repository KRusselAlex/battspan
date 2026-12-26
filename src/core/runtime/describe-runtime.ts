/** Facts about where the app is running. `null` means the platform did not report it. */
export interface RuntimeInfo {
  host: 'expo-go' | 'own-build' | 'browser';
  modelName: string | null;
  osName: string | null;
  osVersion: string | null;
  appVersion: string | null;
}

/** For example "iOS 18.0", or `null` when nothing was reported. */
export function describeSystem({ osName, osVersion }: RuntimeInfo): string | null {
  return [osName, osVersion].filter(Boolean).join(' ') || null;
}
