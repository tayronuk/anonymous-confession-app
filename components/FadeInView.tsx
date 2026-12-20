import { type ReactNode } from 'react';
import { type ViewStyle } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

interface FadeInViewProps {
  children: ReactNode;
  delay?: number;
  style?: ViewStyle;
  direction?: 'fade' | 'up';
}

export function FadeInView({
  children,
  delay = 0,
  style,
  direction = 'up',
}: FadeInViewProps) {
  const entering =
    direction === 'up'
      ? FadeInDown.duration(420).delay(delay).springify().damping(20)
      : FadeIn.duration(380).delay(delay);

  return (
    <Animated.View entering={entering} style={style}>
      {children}
    </Animated.View>
  );
}
