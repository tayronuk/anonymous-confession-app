import { StyleSheet, TextInput, type TextInputProps } from 'react-native';

import { Colors, Radius, Typography } from '@/constants/app-theme';

interface AppInputProps extends TextInputProps {
  variant?: 'default' | 'multiline';
}

export function AppInput({ variant = 'default', style, ...props }: AppInputProps) {
  return (
    <TextInput
      placeholderTextColor={Colors.textMuted}
      style={[styles.input, variant === 'multiline' && styles.multiline, style]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: Colors.surfaceElevated,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    color: Colors.text,
    fontFamily: Typography.family.regular,
    fontSize: Typography.sizes.md,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  multiline: {
    minHeight: 140,
    textAlignVertical: 'top',
    lineHeight: Typography.sizes.md * Typography.lineHeights.relaxed,
  },
});
