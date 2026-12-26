import {
  describeRuntime,
  isRunningOnPhysicalIphone,
  NOT_REPORTED,
  type RuntimeInfo,
} from '@/core/runtime/describe-runtime';

const iphone: RuntimeInfo = {
  host: 'expo-go',
  isPhysicalDevice: true,
  modelName: 'iPhone 13 Pro Max',
  osName: 'iOS',
  osVersion: '18.0',
  appVersion: '0.1.0',
  sdkVersion: '58.0.0',
};

describe('isRunningOnPhysicalIphone', () => {
  it('accepts a physical iPhone', () => {
    expect(isRunningOnPhysicalIphone(iphone)).toBe(true);
  });

  it.each<[string, Partial<RuntimeInfo>]>([
    ['a simulator', { isPhysicalDevice: false }],
    ['an iPad', { modelName: 'iPad Pro' }],
    ['a browser', { host: 'browser' }],
    ['an unknown model', { modelName: null }],
  ])('rejects %s', (_name, change) => {
    expect(isRunningOnPhysicalIphone({ ...iphone, ...change })).toBe(false);
  });
});

describe('describeRuntime', () => {
  it('shows reported values', () => {
    expect(describeRuntime(iphone)).toEqual([
      { label: 'Device', value: 'iPhone 13 Pro Max' },
      { label: 'System', value: 'iOS 18.0' },
      { label: 'Running in', value: 'Expo Go' },
      { label: 'Expo SDK', value: '58.0.0' },
      { label: 'App version', value: '0.1.0' },
    ]);
  });

  it('says so when a value is missing instead of inventing one', () => {
    const rows = describeRuntime({
      ...iphone,
      modelName: null,
      osName: null,
      osVersion: null,
      appVersion: null,
      sdkVersion: null,
    });
    expect(rows.filter((row) => row.value === NOT_REPORTED).map((row) => row.label)).toEqual([
      'Device',
      'System',
      'Expo SDK',
      'App version',
    ]);
  });
});
