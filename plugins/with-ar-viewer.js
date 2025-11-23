const {
  withAndroidManifest,
  AndroidConfig,
  withInfoPlist,
  withDangerousMod,
} = require('@expo/config-plugins');
const fs = require('fs');
const path = require('path');

const AR_META_NAME = 'com.google.ar.core';
const SKYBOX_SOURCE =
  'node_modules/react-native-ar-viewer/ios/environment.skybox';
const SKYBOX_DEST = 'ios/ARViewerAssets';

function ensureMetaData(mainApplication) {
  const existing = mainApplication['meta-data'] || [];
  const alreadySet = existing.some(
    (item) => item['$']['android:name'] === AR_META_NAME,
  );
  if (!alreadySet) {
    existing.push({
      $: {
        'android:name': AR_META_NAME,
        'android:value': 'required',
        'tools:replace': 'android:value',
      },
    });
  }
  mainApplication['meta-data'] = existing;
}

module.exports = function withArViewer(config) {
  config = withAndroidManifest(config, (config) => {
    const mainApplication = AndroidConfig.Manifest.getMainApplicationOrThrow(
      config.modResults,
    );
    AndroidConfig.Manifest.ensureToolsAvailable(config.modResults);
    ensureMetaData(mainApplication);
    return config;
  });

  config = withInfoPlist(config, (config) => {
    config.modResults.NSCameraUsageDescription =
      config.modResults.NSCameraUsageDescription ||
      'Camera access is required to place models in AR.';
    config.modResults.UIRequiredDeviceCapabilities = Array.from(
      new Set([
        ...(config.modResults.UIRequiredDeviceCapabilities || []),
        'arkit',
      ]),
    );
    return config;
  });

  config = withDangerousMod(config, [
    'ios',
    async (config) => {
      const projectRoot = config.modRequest.projectRoot;
      const source = path.join(projectRoot, SKYBOX_SOURCE);
      const destination = path.join(projectRoot, SKYBOX_DEST);
      if (fs.existsSync(source)) {
        if (!fs.existsSync(destination)) {
          fs.mkdirSync(destination, { recursive: true });
        }
        fs.cpSync(source, destination, { recursive: true });
      }
      return config;
    },
  ]);

  return config;
};
