import { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import * as FileSystem from 'expo-file-system';
import { ArViewerView } from 'react-native-ar-viewer';

export type ARViewHandle = React.ComponentRef<typeof ArViewerView>;
export const ARView = ArViewerView;

const MODEL_CACHE_DIR = `${FileSystem.cacheDirectory}glb-cache/`;

const ensureCacheDir = async () => {
  const dir = await FileSystem.getInfoAsync(MODEL_CACHE_DIR);
  if (!dir.exists) {
    await FileSystem.makeDirectoryAsync(MODEL_CACHE_DIR, {
      intermediates: true,
    });
  }
};

const buildFilePath = (remoteUrl: string) => {
  const fileName =
    remoteUrl.split('/').pop()?.split('?')[0] ?? `model-${Date.now()}.glb`;
  return `${MODEL_CACHE_DIR}${fileName}`;
};

const downloadModel = async (remoteUrl: string) => {
  await ensureCacheDir();
  const fileUri = buildFilePath(remoteUrl);
  const existing = await FileSystem.getInfoAsync(fileUri);
  if (existing.exists) {
    return fileUri;
  }
  const { uri } = await FileSystem.downloadAsync(remoteUrl, fileUri);
  return uri;
};

export const useGLTF = (remoteUrl?: string | null) => {
  const [scene, setScene] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;
    if (!remoteUrl) {
      setScene(null);
      return () => {
        isActive = false;
      };
    }

    const load = async () => {
      setIsLoading(true);
      setError(null);
      try {
        if (Platform.OS === 'android') {
          if (isActive) {
            setScene(remoteUrl);
          }
        } else {
          const localPath = await downloadModel(remoteUrl);
          if (isActive) {
            setScene(localPath);
          }
        }
      } catch (err) {
        if (isActive) {
          setError(err instanceof Error ? err.message : 'Unable to load model');
          setScene(null);
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    load();

    return () => {
      isActive = false;
    };
  }, [remoteUrl]);

  return { scene, isLoading, error };
};
