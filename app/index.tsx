import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useModelGallery } from '@/hooks/useModelGallery';
import { useARContext } from '@/contexts/ARContext';
import { ModelGallery } from '@/components/ModelGallery';
import { ModelAsset } from '@/types/models';

const HomeScreen = () => {
  const { models, isLoading, isError, errorMessage, refetch } =
    useModelGallery();
  const { selectedModel, setSelectedModel } = useARContext();

  const handleSelect = (model: ModelAsset) => {
    setSelectedModel(model);
    router.push('/ar');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.kicker}>Catalog</Text>
        <Text style={styles.title}>Pick a piece and drop it in your room.</Text>
        <Text style={styles.subtitle}>
          Tap a card to preload the 3D furniture model and open the AR viewer.
        </Text>
        <ModelGallery
          models={models}
          selectedModelId={selectedModel?.id ?? null}
          isLoading={isLoading}
          onSelect={handleSelect}
          onRetry={refetch}
          errorMessage={
            isError ? (errorMessage ?? 'Cannot reach server') : null
          }
        />
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    paddingTop: 32,
  },
  kicker: {
    color: '#0f766e',
    fontWeight: '700',
    fontSize: 12,
    marginLeft: 20,
    marginBottom: 4,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0f172a',
    marginHorizontal: 20,
  },
  subtitle: {
    color: '#475569',
    marginHorizontal: 20,
    marginVertical: 12,
  },
});
