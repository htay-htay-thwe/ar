import axios from 'axios';
import { ModelAsset } from '@/types/models';

const API_ROOT = 'https://stellarion.studio/api/models/user/1';

const sanitizeModel = (payload: ModelAsset): ModelAsset => ({
  id: payload.id,
  name: payload.name?.trim() ?? 'Untitled Model',
  thumbnail_url: payload.thumbnail_url,
  model_url: payload.model_url,
});

export const fetchModels = async (
  signal?: AbortSignal,
): Promise<ModelAsset[]> => {
  const response = await axios.get<ModelAsset[]>(API_ROOT, { signal });
  return response.data.map(sanitizeModel);
};
