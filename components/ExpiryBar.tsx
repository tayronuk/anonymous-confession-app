import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Colors, Radius } from '@/constants/app-theme';
import { formatTimeRemaining } from '@/lib/utils/post-lifecycle';

interface ExpiryBarProps {
  lifeRatio: number;
  expiresInMs: number;
}

/** Subtle 24-hour expiry indicator */
export function ExpiryBar({ lifeRatio, expiresInMs }: ExpiryBarProps) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <AppText variant="caption" muted>
          Expires in {formatTimeRemaining(expiresInMs)}
        </AppText>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { flex: lifeRatio }]} />
        <View style={{ flex: 1 - lifeRatio }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  track: {
    height: 3,
    backgroundColor: Colors.borderSubtle,
    borderRadius: Radius.full,
    overflow: 'hidden',
    flexDirection: 'row',
  },
  fill: {
    height: '100%',
    backgroundColor: Colors.textSecondary,
    borderRadius: Radius.full,
  },
});
