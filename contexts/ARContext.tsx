import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  ReactNode,
} from 'react';
import { ModelAsset, PlacementTransform } from '@/types/models';

type ARContextValue = {
  selectedModel: ModelAsset | null;
  placedObjects: PlacementTransform[];
  activePlacementId: string | null;
  setSelectedModel: (model: ModelAsset | null) => void;
  registerPlacement: (model: ModelAsset) => PlacementTransform;
  selectPlacement: (placementId: string | null) => void;
  removePlacement: (placementId: string) => void;
  resetScene: () => void;
};

const ARContext = createContext<ARContextValue | undefined>(undefined);

const createPlacementId = () =>
  `pl_${Date.now().toString(36)}_${Math.round(Math.random() * 10_000)}`;

type ProviderProps = {
  children: ReactNode;
};

export const ARProvider = ({ children }: ProviderProps) => {
  const [selectedModel, setSelectedModel] = useState<ModelAsset | null>(null);
  const [placedObjects, setPlacedObjects] = useState<PlacementTransform[]>([]);
  const [activePlacementId, setActivePlacementId] = useState<string | null>(
    null,
  );

  const registerPlacement = useCallback((model: ModelAsset) => {
    const placement: PlacementTransform = {
      id: createPlacementId(),
      modelId: model.id,
      modelName: model.name,
      modelUrl: model.model_url,
      createdAt: Date.now(),
    };
    setPlacedObjects((current: PlacementTransform[]) => [
      ...current,
      placement,
    ]);
    setActivePlacementId(placement.id);
    return placement;
  }, []);

  const selectPlacement = useCallback((placementId: string | null) => {
    setActivePlacementId(placementId);
  }, []);

  const removePlacement = useCallback((placementId: string) => {
    setPlacedObjects((current: PlacementTransform[]) =>
      current.filter((p) => p.id !== placementId),
    );
    setActivePlacementId((current: string | null) =>
      current === placementId ? null : current,
    );
  }, []);

  const resetScene = useCallback(() => {
    setPlacedObjects([]);
    setActivePlacementId(null);
  }, []);

  const value = useMemo(
    () => ({
      selectedModel,
      placedObjects,
      activePlacementId,
      setSelectedModel,
      registerPlacement,
      selectPlacement,
      removePlacement,
      resetScene,
    }),
    [
      selectedModel,
      placedObjects,
      activePlacementId,
      registerPlacement,
      selectPlacement,
      removePlacement,
      resetScene,
      setSelectedModel,
    ],
  );

  return <ARContext.Provider value={value}>{children}</ARContext.Provider>;
};

export const useARContext = () => {
  const ctx = useContext(ARContext);
  if (!ctx) {
    throw new Error('useARContext must be used inside ARProvider');
  }
  return ctx;
};
