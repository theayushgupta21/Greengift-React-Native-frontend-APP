import React from 'react';
import { View, StyleSheet, ViewStyle, TouchableOpacity } from 'react-native';
import { COLORS, SIZES, SHADOWS, SPACING } from '../theme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  elevation?: 'none' | 'light' | 'medium' | 'dark';
  bordered?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  style,
  onPress,
  elevation = 'light',
  bordered = false,
}) => {
  const getShadow = () => {
    switch (elevation) {
      case 'none':
        return {};
      case 'medium':
        return SHADOWS.medium;
      case 'dark':
        return SHADOWS.dark;
      case 'light':
      default:
        return SHADOWS.light;
    }
  };

  const containerStyle = [
    styles.card,
    getShadow(),
    bordered && styles.bordered,
    style,
  ];

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={containerStyle}>
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={containerStyle}>{children}</View>;
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: SIZES.radiusLg,
    padding: SPACING.md,
  },
  bordered: {
    borderWidth: 1,
    borderColor: COLORS.border,
  },
});
