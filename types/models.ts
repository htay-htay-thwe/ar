export type ModelAsset = {
  id: number;
  name: string;
  thumbnail_url: string;
  model_url: string;
};

export type PlacementTransform = {
  id: string;
  modelId: number;
  modelName: string;
  modelUrl: string;
  createdAt: number;
};
