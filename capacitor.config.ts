import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.ionic.starter',
  appName: 'capacitor-resize',
  webDir: 'www',
  plugins: {
    Keyboard: {
      resizeOnFullScreen: true
    }
  }
};

export default config;
