import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
  TextStyle,
  Animated,
} from 'react-native';
import { COLORS, SPACING, SIZES, TYPOGRAPHY } from '../theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'text' | 'danger';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  style,
  textStyle,
  icon,
}) => {
  const scaleValue = new Animated.Value(1);

  const handlePressIn = () => {
    Animated.spring(scaleValue, {
      toValue: 0.96,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleValue, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const getStyles = () => {
    let buttonStyle: ViewStyle = styles.primaryBtn;
    let titleStyle: TextStyle = styles.primaryText;

    if (variant === 'secondary') {
      buttonStyle = styles.secondaryBtn;
      titleStyle = styles.secondaryText;
    } else if (variant === 'outline') {
      buttonStyle = styles.outlineBtn;
      titleStyle = styles.outlineText;
    } else if (variant === 'text') {
      buttonStyle = styles.textBtn;
      titleStyle = styles.textText;
    } else if (variant === 'danger') {
      buttonStyle = styles.dangerBtn;
      titleStyle = styles.dangerText;
    }

    if (size === 'small') {
      buttonStyle = { ...buttonStyle, paddingVertical: SPACING.sm, minHeight: 40 };
      titleStyle = { ...titleStyle, fontSize: 13 };
    } else if (size === 'large') {
      buttonStyle = { ...buttonStyle, paddingVertical: SPACING.md, minHeight: 58 };
      titleStyle = { ...titleStyle, fontSize: 18 };
    }

    if (disabled) {
      buttonStyle = { ...buttonStyle, opacity: 0.5 };
    }

    return { buttonStyle, titleStyle };
  };

  const { buttonStyle, titleStyle } = getStyles();

  return (
    <Animated.View style={{ transform: [{ scale: scaleValue }], width: style?.width || 'auto' }}>
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled || loading}
        activeOpacity={0.8}
        style={[styles.btn, buttonStyle, style]}
      >
        {loading ? (
          <ActivityIndicator color={variant === 'outline' || variant === 'text' ? COLORS.primary : COLORS.white} size="small" />
        ) : (
          <>
            {icon && <Animated.View style={styles.iconContainer}>{icon}</Animated.View>}
            <Text style={[styles.title, titleStyle, textStyle]}>{title}</Text>
          </>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  btn: {
    borderRadius: SIZES.radiusLg,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    minHeight: SIZES.btnHeight,
  },
  title: {
    ...TYPOGRAPHY.button,
    textAlign: 'center',
  },
  iconContainer: {
    marginRight: SPACING.sm,
  },
  primaryBtn: {
    backgroundColor: COLORS.primary,
  },
  primaryText: {
    color: COLORS.white,
  },
  secondaryBtn: {
    backgroundColor: COLORS.primaryLight,
  },
  secondaryText: {
    color: COLORS.primary,
  },
  outlineBtn: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  outlineText: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  textBtn: {
    backgroundColor: 'transparent',
    paddingHorizontal: SPACING.sm,
    minHeight: 36,
  },
  textText: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  dangerBtn: {
    backgroundColor: COLORS.error,
  },
  dangerText: {
    color: COLORS.white,
  },
});
