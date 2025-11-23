import React from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { ModelAsset } from '@/types/models';
import { ModelCard } from './ModelCard';

type Props = {
  models: ModelAsset[];
  selectedModelId: number | null;
  isLoading: boolean;
  onSelect: (model: ModelAsset) => void;
  onRetry: () => void;
  errorMessage?: string | null;
};

export const ModelGallery: React.FC<Props> = ({
  models,
  selectedModelId,
  isLoading,
  onSelect,
  onRetry,
  errorMessage,
}: Props) => {
  if (isLoading) {
    return (
      <View style={styles.stateContainer}>
        <ActivityIndicator size="small" color="#0f766e" />
        <Text style={styles.stateText}>Fetching furniture models...</Text>
      </View>
    );
  }

  if (errorMessage) {
    return (
      <View style={styles.stateContainer}>
        <Text style={styles.stateText}>{errorMessage}</Text>
        <Text onPress={onRetry} style={[styles.stateText, styles.retry]}>
          Tap to retry
        </Text>
      </View>
    );
  }

  if (!models.length) {
    return (
      <View style={styles.stateContainer}>
        <Text style={styles.stateText}>No models available right now.</Text>
        <Text onPress={onRetry} style={[styles.stateText, styles.retry]}>
          Refresh list
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={false}
      data={models}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.list}
      renderItem={({ item }: { item: ModelAsset }) => (
        <ModelCard
          model={item}
          onPress={() => onSelect(item)}
          isSelected={selectedModelId === item.id}
        />
      )}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  stateContainer: {
    paddingVertical: 32,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  stateText: {
    color: '#0f172a',
    marginTop: 8,
  },
  retry: {
    fontWeight: '700',
  },
});
