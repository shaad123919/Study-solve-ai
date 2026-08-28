import React from 'react';
import { View, StyleSheet, ViewStyle, TouchableOpacity } from 'react-native';
import { Colors, Radius, Shadows, Spacing } from '../theme/colors';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  accentBorderColor?: string;
  elevated?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, style, onPress, accentBorderColor, elevated = false }) => {
  const content = (
    <View
      style={[
        styles.card,
        elevated && Shadows.subtle,
        accentBorderColor ? { borderLeftWidth: 4, borderLeftColor: accentBorderColor } : null,
        style,
      ]}
    >
      {children}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity activeOpacity={0.7} onPress={onPress}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: Spacing.md,
  },
});
