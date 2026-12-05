import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.teyvat.offlinemap',
  appName: 'Teyvat Offline Map',
  webDir: 'dist',
  android: {
    allowMixedContent: false,
    backgroundColor: '#0d111a'
  }
};

export default config;
