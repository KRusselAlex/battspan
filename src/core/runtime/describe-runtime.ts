/** Facts about where the app is running. `null` means the platform did not report it. */
export interface RuntimeInfo {
  host: 'expo-go' | 'own-build' | 'browser';
  isPhysicalDevice: boolean;
  modelName: string | null;
  osName: string | null;
  osVersion: string | null;
  appVersion: string | null;
  sdkVersion: string | null;
}

export interface RuntimeRow {
  label: string;
  value: string;
}

export const NOT_REPORTED = 'Not reported';

const HOST_LABELS: Record<RuntimeInfo['host'], string> = {
  'expo-go': 'Expo Go',
  'own-build': 'Development or release build',
  browser: 'Web browser',
};

export function isRunningOnPhysicalIphone(info: RuntimeInfo): boolean {
  return (
    info.host !== 'browser' &&
    info.isPhysicalDevice &&
    (info.modelName?.startsWith('iPhone') ?? false)
  );
}

export function describeRuntime(info: RuntimeInfo): RuntimeRow[] {
  const system = [info.osName, info.osVersion].filter(Boolean).join(' ');
  return [
    { label: 'Device', value: info.modelName ?? NOT_REPORTED },
    { label: 'System', value: system || NOT_REPORTED },
    { label: 'Running in', value: HOST_LABELS[info.host] },
    { label: 'Expo SDK', value: info.sdkVersion ?? NOT_REPORTED },
    { label: 'App version', value: info.appVersion ?? NOT_REPORTED },
  ];
}
