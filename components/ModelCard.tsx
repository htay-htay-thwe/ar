import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ModelAsset } from '@/types/models';

type Props = {
  model: ModelAsset;
  onPress: () => void;
  isSelected: boolean;
};

export const ModelCard: React.FC<Props> = ({
  model,
  onPress,
  isSelected,
}: Props) => {
  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityLabel={`Load ${model.name} in AR`}
      style={[styles.card, isSelected && styles.cardSelected]}
      onPress={onPress}
    >
      <Image
        source={{ uri: model.thumbnail_url }}
        style={styles.thumbnail}
        resizeMode="cover"
      />
      <LinearGradient
        colors={['rgba(0,0,0,0)', 'rgba(0,0,0,0.7)']}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.meta}>
        <Text numberOfLines={1} style={styles.text}>
          {model.name}
        </Text>
      </View>
      {isSelected ? <Text style={styles.pill}>Selected</Text> : null}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 140,
    height: 160,
    marginRight: 12,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'flex-end',
  },
  cardSelected: {
    borderColor: '#6EE7B7',
    shadowColor: '#6EE7B7',
    shadowOpacity: 0.35,
    shadowRadius: 6,
  },
  thumbnail: {
    ...StyleSheet.absoluteFillObject,
  },
  meta: {
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  text: {
    color: '#fff',
    fontWeight: '600',
  },
  pill: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(15,118,110,0.8)',
    color: '#fff',
    fontSize: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
});
