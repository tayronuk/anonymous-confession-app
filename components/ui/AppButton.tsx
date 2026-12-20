import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet, type PressableProps, type TextStyle, type ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import { AppText } from '@/components/ui/AppText';
import { Colors, Motion, Radius, Typography } from '@/constants/app-theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface AppButtonProps extends PressableProps {
  label: string;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'md' | 'lg';
  style?: ViewStyle;
  labelStyle?: TextStyle;
}

export function AppButton({
  label,
  variant = 'primary',
  size = 'lg',
  disabled,
  style,
  labelStyle,
  onPressIn,
  onPressOut,
  onPress,
  ...props
}: AppButtonProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const isPrimary = variant === 'primary';
  const isSecondary = variant === 'secondary';
  const isGhost = variant === 'ghost';
  const isDanger = variant === 'danger';

  return (
    <AnimatedPressable
      style={[
        styles.base,
        size === 'md' && styles.md,
        isPrimary && styles.primary,
        isSecondary && styles.secondary,
        isGhost && styles.ghost,
        isDanger && styles.danger,
        disabled && styles.disabled,
        animatedStyle,
        style,
      ]}
      disabled={disabled}
      onPressIn={(e) => {
        scale.value = withSpring(0.97, Motion.spring);
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        scale.value = withSpring(1, Motion.spring);
        onPressOut?.(e);
      }}
      onPress={(e) => {
        if (!disabled) {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
        onPress?.(e);
      }}
      {...props}>
      <AppText
        variant="label"
        style={[
          styles.label,
          isPrimary && styles.labelPrimary,
          isSecondary && styles.labelSecondary,
          isGhost && styles.labelGhost,
          isDanger && styles.labelDanger,
          labelStyle,
        ]}>
        {label}
      </AppText>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: Radius.md,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  md: {
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  primary: {
    backgroundColor: Colors.text,
  },
  secondary: {
    backgroundColor: Colors.surfaceElevated,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  danger: {
    backgroundColor: Colors.surfaceElevated,
    borderWidth: 1,
    borderColor: Colors.dangerMuted,
  },
  disabled: {
    opacity: 0.4,
  },
  label: {
    fontFamily: Typography.family.semibold,
    fontSize: Typography.sizes.sm,
  },
  labelPrimary: {
    color: Colors.black,
  },
  labelSecondary: {
    color: Colors.text,
  },
  labelGhost: {
    color: Colors.textSecondary,
  },
  labelDanger: {
    color: Colors.danger,
  },
});
