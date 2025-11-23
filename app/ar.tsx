import React, { useCallback, useMemo, useRef } from 'react';
import {
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { ARView, ARViewHandle, useGLTF } from '@/lib/ar';
import { useARContext } from '@/contexts/ARContext';
import { ModelAsset, PlacementTransform } from '@/types/models';
import { ARSidebar } from '@/components/ARSidebar';
import { PlacementHud } from '@/components/PlacementHud';
import { useModelGallery } from '@/hooks/useModelGallery';

const ARScreen = () => {
  const viewerRef = useRef<ARViewHandle>(null);
  const {
    selectedModel,
    placedObjects,
    registerPlacement,
    removePlacement,
    selectPlacement,
    activePlacementId,
    resetScene,
    setSelectedModel,
  } = useARContext();
  const { models: libraryModels } = useModelGallery();

  const { scene, isLoading, error } = useGLTF(selectedModel?.model_url);

  const sidebarModels = useMemo<ModelAsset[]>(() => {
    if (libraryModels.length) {
      return libraryModels;
    }
    const unique: ModelAsset[] = [];
    const pushUnique = (entry: ModelAsset) => {
      if (!unique.find((item) => item.id === entry.id)) {
        unique.push(entry);
      }
    };
    if (selectedModel) {
      pushUnique(selectedModel);
    }
    placedObjects.forEach((placement: PlacementTransform) => {
      pushUnique({
        id: placement.modelId,
        name: placement.modelName,
        thumbnail_url: selectedModel?.thumbnail_url ?? '',
        model_url: placement.modelUrl,
      });
    });
    return unique;
  }, [libraryModels, placedObjects, selectedModel]);

  const handleModelPlaced = useCallback(() => {
    if (selectedModel) {
      registerPlacement(selectedModel);
    }
  }, [registerPlacement, selectedModel]);

  const handleRemovePlacement = useCallback(
    (placementId: string) => {
      removePlacement(placementId);
      viewerRef.current?.reset();
    },
    [removePlacement],
  );

  const handleSelectModel = useCallback(
    (model: ModelAsset) => {
      setSelectedModel(model);
    },
    [setSelectedModel],
  );

  const canPlace = useMemo(
    () => Boolean(scene && !isLoading && !error),
    [scene, isLoading, error],
  );

  if (!selectedModel) {
    return (
      <SafeAreaView style={styles.fallback}>
        <Text style={styles.fallbackText}>
          Pick a model from the catalog first.
        </Text>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>Back to gallery</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.flex}>
      <ARView
        ref={viewerRef}
        model={scene ?? selectedModel.model_url}
        planeOrientation="horizontal"
        allowRotate
        allowScale
        allowTranslate
        lightEstimation
        manageDepth
        style={styles.flex}
        onStarted={() => console.log('AR session started')}
        onModelPlaced={handleModelPlaced}
        onModelRemoved={() => console.log('Model removed')}
        onError={(event: { nativeEvent: { message: string } }) =>
          console.warn('AR error', event.nativeEvent.message)
        }
      />
      <SafeAreaView pointerEvents="box-none" style={StyleSheet.absoluteFill}>
        <View style={styles.topBar}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backButtonText}>Close</Text>
          </TouchableOpacity>
          {canPlace ? (
            <Text style={styles.instructions}>
              Tap on the ground plane to drop furniture.
            </Text>
          ) : (
            <Text style={styles.instructions}>Preparing model...</Text>
          )}
        </View>
        {isLoading && (
          <View style={styles.loader}>
            <ActivityIndicator size="large" color="#14b8a6" />
            <Text style={styles.loaderText}>Loading {selectedModel.name}</Text>
          </View>
        )}
        {error && (
          <View style={styles.errorBanner}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}
        <View style={styles.bottomSheet}>
          <PlacementHud
            placements={placedObjects}
            activePlacementId={activePlacementId}
            onSelect={(placementId: string) => selectPlacement(placementId)}
            onRemove={handleRemovePlacement}
            onResetScene={() => {
              resetScene();
              viewerRef.current?.reset();
            }}
          />
          <ARSidebar
            models={sidebarModels}
            selectedModelId={selectedModel.id}
            onSelect={handleSelectModel}
          />
        </View>
      </SafeAreaView>
    </View>
  );
};

export default ARScreen;

const styles = StyleSheet.create({
  flex: { flex: 1 },
  fallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0f172a',
  },
  fallbackText: {
    color: '#fff',
    marginBottom: 12,
    fontSize: 16,
  },
  backButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: 'rgba(15,23,42,0.8)',
    borderRadius: 999,
  },
  backButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  topBar: {
    paddingHorizontal: 16,
    paddingTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  instructions: {
    color: '#f8fafc',
  },
  loader: {
    position: 'absolute',
    top: '45%',
    alignSelf: 'center',
    backgroundColor: 'rgba(15,23,42,0.6)',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  loaderText: {
    color: '#fff',
    marginTop: 8,
  },
  errorBanner: {
    backgroundColor: 'rgba(239,68,68,0.9)',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    padding: 12,
  },
  errorText: {
    color: '#fff',
    textAlign: 'center',
  },
  bottomSheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
});
