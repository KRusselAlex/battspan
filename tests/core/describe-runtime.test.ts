import { describeSystem, type RuntimeInfo } from '@/core/runtime/describe-runtime';

const iphone: RuntimeInfo = {
  host: 'expo-go',
  modelName: 'iPhone 13 Pro Max',
  osName: 'iOS',
  osVersion: '18.0',
  appVersion: '0.1.0',
};

describe('describeSystem', () => {
  it('joins the name and version', () => {
    expect(describeSystem(iphone)).toBe('iOS 18.0');
  });

  it('uses what is available', () => {
    expect(describeSystem({ ...iphone, osVersion: null })).toBe('iOS');
  });

  it('returns null instead of inventing a system', () => {
    expect(describeSystem({ ...iphone, osName: null, osVersion: null })).toBeNull();
  });
});
