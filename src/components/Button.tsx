import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle, ActivityIndicator } from 'react-native';
import { Colors, Radius, Spacing, Typography } from '../theme/colors';
import Ionicons from '@expo/vector-icons/Ionicons';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent';
  icon?: keyof typeof Ionicons.glyphMap;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  icon,
  loading = false,
  disabled = false,
  style,
  textStyle,
  size = 'md',
}) => {
  const getContainerStyle = () => {
    let base: ViewStyle = { ...styles.button };

    if (size === 'sm') {
      base.paddingVertical = Spacing.xs + 2;
      base.paddingHorizontal = Spacing.md;
      base.borderRadius = Radius.sm;
    } else if (size === 'lg') {
      base.paddingVertical = Spacing.md;
      base.paddingHorizontal = Spacing.xl;
      base.borderRadius = Radius.lg;
    }

    switch (variant) {
      case 'primary':
        base.backgroundColor = Colors.primary;
        break;
      case 'accent':
        base.backgroundColor = Colors.accent;
        break;
      case 'secondary':
        base.backgroundColor = Colors.primaryLight;
        base.borderWidth = 1;
        base.borderColor = Colors.primaryBorder;
        break;
      case 'outline':
        base.backgroundColor = 'transparent';
        base.borderWidth = 1;
        base.borderColor = Colors.cardBorder;
        break;
      case 'ghost':
        base.backgroundColor = 'transparent';
        break;
    }

    if (disabled) {
      base.opacity = 0.5;
    }

    return base;
  };

  const getTextStyle = () => {
    let base: TextStyle = { ...styles.text };

    if (size === 'sm') base.fontSize = Typography.sizes.sm;
    if (size === 'lg') base.fontSize = Typography.sizes.lg;

    switch (variant) {
      case 'primary':
      case 'accent':
        base.color = '#ffffff';
        break;
      case 'secondary':
        base.color = Colors.primary;
        break;
      case 'outline':
      case 'ghost':
        base.color = Colors.textPrimary;
        break;
    }

    return base;
  };

  const iconColor =
    variant === 'primary' || variant === 'accent'
      ? '#ffffff'
      : variant === 'secondary'
      ? Colors.primary
      : Colors.textPrimary;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={disabled || loading}
      style={[getContainerStyle(), style]}
    >
      {loading ? (
        <ActivityIndicator color={iconColor} size="small" />
      ) : (
        <>
          {icon && (
            <Ionicons
              name={icon}
              size={size === 'sm' ? 16 : size === 'lg' ? 22 : 18}
              color={iconColor}
              style={{ marginRight: Spacing.xs + 2 }}
            />
          )}
          <Text style={[getTextStyle(), textStyle]}>{title}</Text>
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.sm + 4,
    paddingHorizontal: Spacing.lg,
    borderRadius: Radius.md,
  },
  text: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.semibold,
    textAlign: 'center',
  },
});
