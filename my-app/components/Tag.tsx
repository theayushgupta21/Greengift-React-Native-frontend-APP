import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { COLORS, SPACING, SIZES, TYPOGRAPHY } from '../theme';

interface TagProps {
  label: string;
  icon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
  variant?: 'green' | 'amber' | 'neutral';
}

export const Tag: React.FC<TagProps> = ({
  label,
  icon,
  style,
  textStyle,
  variant = 'green',
}) => {
  const getColors = () => {
    switch (variant) {
      case 'amber':
        return {
          bg: COLORS.accentLight,
          border: COLORS.accent,
          text: COLORS.text,
        };
      case 'neutral':
        return {
          bg: '#F5F5F5',
          border: '#E0E0E0',
          text: '#616161',
        };
      case 'green':
      default:
        return {
          bg: COLORS.primaryLight,
          border: COLORS.secondary,
          text: COLORS.primary,
        };
    }
  };

  const colors = getColors();

  return (
    <View
      style={[
        styles.tag,
        { backgroundColor: colors.bg, borderColor: colors.border },
        style,
      ]}
    >
      {icon && <View style={styles.iconContainer}>{icon}</View>}
      <Text style={[styles.text, { color: colors.text }, textStyle]}>
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: SPACING.xs,
    borderRadius: SIZES.radiusSm,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  iconContainer: {
    marginRight: 4,
  },
  text: {
    ...TYPOGRAPHY.caption,
    fontWeight: '600',
  },
});
