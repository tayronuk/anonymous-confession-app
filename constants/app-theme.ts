export const Colors = {
  black: '#000000',
  background: '#000000',
  surface: '#111111',
  surfaceElevated: '#1A1A1A',
  surfaceMuted: '#141414',
  border: '#2A2A2A',
  borderSubtle: '#1F1F1F',
  text: '#FFFFFF',
  textSecondary: '#A3A3A3',
  textMuted: '#737373',
  accent: '#FFFFFF',
  accentMuted: '#E5E5E5',
  danger: '#EF4444',
  dangerMuted: '#7F1D1D',
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  full: 999,
} as const;

export const Typography = {
  family: {
    regular: 'Inter_400Regular',
    medium: 'Inter_500Medium',
    semibold: 'Inter_600SemiBold',
    bold: 'Inter_700Bold',
  },
  sizes: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 17,
    xl: 22,
    xxl: 28,
    display: 34,
  },
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.65,
  },
} as const;

export const Motion = {
  fast: 150,
  normal: 280,
  slow: 420,
  spring: {
    damping: 18,
    stiffness: 180,
    mass: 0.8,
  },
} as const;

export const Shadow = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
} as const;
