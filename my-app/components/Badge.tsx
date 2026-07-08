import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY } from '../theme';

interface BadgeProps {
  content: string | number;
  variant?: 'primary' | 'secondary' | 'accent' | 'error' | 'success';
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Badge: React.FC<BadgeProps> = ({
  content,
  variant = 'primary',
  style,
  textStyle,
}) => {
  const getStyles = () => {
    switch (variant) {
      case 'secondary':
        return { bg: COLORS.primaryLight, text: COLORS.primary };
      case 'accent':
        return { bg: COLORS.accentLight, text: COLORS.text };
      case 'error':
        return { bg: '#FFEBEE', text: COLORS.error };
      case 'success':
        return { bg: '#E8F5E9', text: COLORS.success };
      case 'primary':
      default:
        return { bg: COLORS.primary, text: COLORS.white };
    }
  };

  const { bg, text } = getStyles();

  return (
    <View style={[styles.badge, { backgroundColor: bg }, style]}>
      <Text style={[styles.text, { color: text }, textStyle]}>{content}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs - 2,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 11,
    fontWeight: 'bold',
  },
});
