export const COLORS = {
  primary: '#2E7D32', // Earthy Green
  primaryLight: '#E8F5E9', // Light green background
  secondary: '#A5D6A7', // Sage Green
  accent: '#FFC857', // Amber/Yellow
  accentLight: '#FFF8E1', // Soft Amber
  background: '#F8FAF5', // Off-white eco-background
  card: '#FFFFFF',
  text: '#1B4332', // Deep Forest Green (Dark Text)
  textSecondary: '#6B8E7D', // Muted Forest Green
  border: '#E0E7E3', // Subtle green-gray borders
  error: '#D32F2F',
  success: '#388E3C',
  warning: '#F57C00',
  white: '#FFFFFF',
  black: '#000000',
  shadowColor: '#1B4332',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

export const SIZES = {
  radiusSm: 8,
  radiusMd: 14,
  radiusLg: 22,
  radiusXl: 30,
  btnHeight: 52,
};

export const SHADOWS = {
  light: {
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  medium: {
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  dark: {
    shadowColor: COLORS.shadowColor,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 8,
  },
};

export const TYPOGRAPHY = {
  h1: {
    fontSize: 28,
    fontWeight: 'bold' as const,
    color: COLORS.text,
    lineHeight: 34,
  },
  h2: {
    fontSize: 22,
    fontWeight: 'bold' as const,
    color: COLORS.text,
    lineHeight: 28,
  },
  h3: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: COLORS.text,
    lineHeight: 24,
  },
  body: {
    fontSize: 15,
    color: COLORS.text,
    lineHeight: 22,
  },
  bodySecondary: {
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
  button: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: COLORS.white,
  },
  caption: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '400' as const,
  },
};
