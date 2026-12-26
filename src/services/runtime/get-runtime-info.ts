import Constants, { ExecutionEnvironment } from 'expo-constants';
import * as Device from 'expo-device';
import { Platform } from 'react-native';

import type { RuntimeInfo } from '@/core/runtime/describe-runtime';

function getHost(): RuntimeInfo['host'] {
  if (Platform.OS === 'web') return 'browser';
  return Constants.executionEnvironment === ExecutionEnvironment.StoreClient
    ? 'expo-go'
    : 'own-build';
}

export function getRuntimeInfo(): RuntimeInfo {
  return {
    host: getHost(),
    isPhysicalDevice: Device.isDevice,
    modelName: Device.modelName,
    osName: Device.osName,
    osVersion: Device.osVersion,
    appVersion: Constants.expoConfig?.version ?? null,
    sdkVersion: Constants.expoConfig?.sdkVersion ?? null,
  };
}
