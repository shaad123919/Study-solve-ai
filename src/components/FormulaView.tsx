import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Radius, Spacing, Typography } from '../theme/colors';

interface MathFormulaViewProps {
  formula: string;
  label?: string;
  accentColor?: string;
}

export const MathFormulaView: React.FC<MathFormulaViewProps> = ({ formula, label, accentColor = Colors.primary }) => {
  return (
    <View style={[styles.box, { borderLeftColor: accentColor }]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <Text style={styles.formulaText}>{formula}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  box: {
    backgroundColor: '#1e293b',
    padding: Spacing.md,
    borderRadius: Radius.md,
    marginVertical: Spacing.xs + 2,
    borderLeftWidth: 4,
  },
  label: {
    fontSize: Typography.sizes.xs,
    color: '#94a3b8',
    fontWeight: Typography.weights.semibold,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  formulaText: {
    fontFamily: undefined,
    fontSize: Typography.sizes.md,
    color: '#38bdf8',
    fontWeight: Typography.weights.bold,
    lineHeight: 22,
  },
});
