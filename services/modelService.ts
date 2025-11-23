import axios from 'axios';
import { ModelAsset } from '@/types/models';

const API_ROOT = 'https://stellarion.studio/api/models/user/1';


type RemoteUrlRecord = {
  id?: number;
  url?: string;
  mime_type?: string;
  label?: string;
  type?: string;
};

const PLACEHOLDER_THUMBNAIL =
  'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=400&q=70';
const PLACEHOLDER_MODEL = 'https://modelviewer.dev/shared-assets/models/Chair.glb';

const normalizeRemoteUrls = (value: unknown): RemoteUrlRecord[] => {
  if (Array.isArray(value)) {
    return value.map((entry, index) => {
      if (typeof entry === 'string') {
        return { url: entry, label: `remote-${index}` };
      }
      return entry as RemoteUrlRecord;
    });
  }

  if (value && typeof value === 'object') {
    return Object.entries(value as Record<string, unknown>).map(([key, entry]) => {
      if (typeof entry === 'string') {
        return { url: entry, label: key };
      }
      return { label: key, ...(entry as RemoteUrlRecord) };
    });
  }

  return [];
};

const pickRemoteUrl = (
  urls: RemoteUrlRecord[],
  predicate: (entry: RemoteUrlRecord) => boolean,
  fallback: string,
): string => {
  const match = urls.find((entry) => entry.url && predicate(entry));
  return match?.url ?? fallback;
};

const sanitizeModel = (payload: any): ModelAsset => {
  const remoteUrls = normalizeRemoteUrls(payload?.remote_urls);

  const thumbnail = payload?.thumbnail_url
    ?? pickRemoteUrl(
      remoteUrls,
      (entry) =>
        Boolean(entry.label?.includes('thumb')) ||
        Boolean(entry.mime_type?.startsWith('image')),
      PLACEHOLDER_THUMBNAIL,
    );

  const modelSource = payload?.model_url
    ?? pickRemoteUrl(
      remoteUrls,
      (entry) =>
        Boolean(entry.label?.match(/(model|glb|usdz)/i)) ||
        Boolean(entry.mime_type?.match(/(model|glb|usdz)/i)) ||
        Boolean(entry.url?.match(/\.(glb|usdz)$/i)),
      PLACEHOLDER_MODEL,
    );

  return {
    id: payload?.id ?? Math.random(),
    name: payload?.name?.trim() ?? 'Untitled Model',
    thumbnail_url: thumbnail,
    model_url: modelSource,
  };
};

const coerceToModelArray = (payload: unknown): ModelAsset[] => {
  if (Array.isArray(payload)) {
    return payload as ModelAsset[];
  }

  if (payload && typeof payload === 'object') {
    const dataField = (payload as any).data;
    const modelsField = (payload as any).models;

    if (Array.isArray(dataField)) {
      return dataField as ModelAsset[];
    }

    if (Array.isArray(modelsField)) {
      return modelsField as ModelAsset[];
    }
  }

  return [];
};

export const fetchModels = async (
  signal?: AbortSignal,
): Promise<ModelAsset[]> => {
  const response = await axios.get<ModelAsset[]>(API_ROOT, { signal });
  return coerceToModelArray(response.data).map(sanitizeModel);
};
