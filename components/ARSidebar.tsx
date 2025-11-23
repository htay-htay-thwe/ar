import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ModelAsset } from '@/types/models';

type Props = {
  models: ModelAsset[];
  onSelect: (model: ModelAsset) => void;
  selectedModelId: number | null;
};

export const ARSidebar: React.FC<Props> = ({
  models,
  onSelect,
  selectedModelId,
}: Props) => {
  if (!models.length) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Loading library...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Furniture Library</Text>
        <Text style={styles.caption}>{models.length} models</Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {models.map((model) => (
          <TouchableOpacity
            key={model.id}
            onPress={() => onSelect(model)}
            style={[
              styles.button,
              selectedModelId === model.id && styles.buttonActive,
            ]}
          >
            <Text numberOfLines={1} style={styles.buttonText}>
              {model.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(15,23,42,0.8)',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    color: '#fff',
    fontWeight: '700',
  },
  caption: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12,
  },
  scrollContent: {
    paddingRight: 16,
  },
  button: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
    marginRight: 10,
  },
  buttonActive: {
    backgroundColor: '#14b8a6',
    borderColor: '#14b8a6',
  },
  buttonText: {
    color: '#fff',
    maxWidth: 120,
  },
});
