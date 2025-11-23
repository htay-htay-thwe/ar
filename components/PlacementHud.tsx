import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { PlacementTransform } from '@/types/models';

type Props = {
  placements: PlacementTransform[];
  activePlacementId: string | null;
  onSelect: (placementId: string) => void;
  onRemove: (placementId: string) => void;
  onResetScene: () => void;
};

export const PlacementHud: React.FC<Props> = ({
  placements,
  activePlacementId,
  onSelect,
  onRemove,
  onResetScene,
}: Props) => {
  if (!placements.length) {
    return (
      <View style={styles.emptyState}>
        <Text style={styles.emptyText}>Tap in AR to drop furniture.</Text>
      </View>
    );
  }

  return (
    <View style={styles.wrapper}>
      <View style={styles.barHeader}>
        <Text style={styles.title}>Placed furniture</Text>
        <Pressable onPress={onResetScene}>
          <Text style={styles.clearText}>Clear all</Text>
        </Pressable>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {placements.map((placement) => {
          const isActive = placement.id === activePlacementId;
          return (
            <View
              key={placement.id}
              style={[styles.chip, isActive && styles.chipActive]}
            >
              <Pressable onPress={() => onSelect(placement.id)}>
                <Text style={styles.chipLabel}>{placement.modelName}</Text>
              </Pressable>
              <Pressable onPress={() => onRemove(placement.id)}>
                <Text style={styles.removeText}>Remove</Text>
              </Pressable>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: 'rgba(15,23,42,0.9)',
    padding: 12,
    borderRadius: 18,
    marginBottom: 16,
  },
  barHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  title: {
    color: '#fff',
    fontWeight: '700',
  },
  clearText: {
    color: '#f87171',
    fontWeight: '600',
  },
  chip: {
    backgroundColor: 'rgba(148,163,184,0.2)',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginRight: 8,
  },
  chipActive: {
    borderColor: '#34d399',
    borderWidth: 1,
  },
  chipLabel: {
    color: '#fff',
    fontWeight: '600',
  },
  removeText: {
    color: '#f87171',
    fontSize: 12,
    marginTop: 4,
  },
  emptyState: {
    backgroundColor: 'rgba(15,23,42,0.8)',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 18,
  },
  emptyText: {
    color: '#cbd5f5',
    fontSize: 13,
    textAlign: 'center',
  },
});
