import { StyleSheet, Text, type TextProps, type TextStyle } from 'react-native';

import { Colors, Typography } from '@/constants/app-theme';

type Variant = 'body' | 'bodyMedium' | 'label' | 'title' | 'headline' | 'caption' | 'display';

interface AppTextProps extends TextProps {
  variant?: Variant;
  color?: string;
  muted?: boolean;
}

const variantStyles: Record<Variant, TextStyle> = {
  display: {
    fontFamily: Typography.family.bold,
    fontSize: Typography.sizes.display,
    lineHeight: Typography.sizes.display * Typography.lineHeights.tight,
    letterSpacing: -0.5,
  },
  headline: {
    fontFamily: Typography.family.bold,
    fontSize: Typography.sizes.xxl,
    lineHeight: Typography.sizes.xxl * Typography.lineHeights.tight,
    letterSpacing: -0.3,
  },
  title: {
    fontFamily: Typography.family.semibold,
    fontSize: Typography.sizes.xl,
    lineHeight: Typography.sizes.xl * Typography.lineHeights.tight,
    letterSpacing: -0.2,
  },
  body: {
    fontFamily: Typography.family.regular,
    fontSize: Typography.sizes.md,
    lineHeight: Typography.sizes.md * Typography.lineHeights.relaxed,
  },
  bodyMedium: {
    fontFamily: Typography.family.medium,
    fontSize: Typography.sizes.md,
    lineHeight: Typography.sizes.md * Typography.lineHeights.relaxed,
  },
  label: {
    fontFamily: Typography.family.medium,
    fontSize: Typography.sizes.sm,
    lineHeight: Typography.sizes.sm * Typography.lineHeights.normal,
    letterSpacing: 0.1,
  },
  caption: {
    fontFamily: Typography.family.regular,
    fontSize: Typography.sizes.xs,
    lineHeight: Typography.sizes.xs * Typography.lineHeights.normal,
    letterSpacing: 0.2,
  },
};

export function AppText({
  variant = 'body',
  color,
  muted = false,
  style,
  ...props
}: AppTextProps) {
  const resolvedColor = color ?? (muted ? Colors.textMuted : Colors.text);

  return (
    <Text style={[variantStyles[variant], { color: resolvedColor }, style]} {...props} />
  );
}

export const textStyles = StyleSheet.create({});
