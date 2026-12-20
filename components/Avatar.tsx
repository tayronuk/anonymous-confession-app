import { useMemo } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Colors, Typography } from '@/constants/app-theme';
import { codenameToSeed } from '@/lib/utils/codename';

interface AvatarProps {
  seed?: string;
  size?: number;
  style?: ViewStyle;
}

const PALETTE = ['#2A2A2A', '#333333', '#3D3D3A', '#404040', '#4A4A4A'];

/** Circle with the first two characters of the codename */
export function Avatar({ seed = 'User', size = 40, style }: AvatarProps) {
  const { initials, bg } = useMemo(() => {
    const parts = seed.replace('User_', '').slice(0, 2).toUpperCase();
    const idx = codenameToSeed(seed) % PALETTE.length;
    return { initials: parts || 'U', bg: PALETTE[idx] };
  }, [seed]);

  return (
    <View
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: bg,
        },
        style,
      ]}>
      <AppText
        style={[
          styles.initials,
          { fontSize: size * 0.34, lineHeight: size * 0.38 },
        ]}
        color={Colors.textSecondary}>
        {initials}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
  },
  initials: {
    fontFamily: Typography.family.semibold,
    letterSpacing: 0.5,
  },
});
