import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Colors, Radius, Spacing } from '@/constants/app-theme';
import { formatVaultCountdown } from '@/lib/utils/vault';

interface VaultGateProps {
  isOpen: boolean;
  countdownMs: number;
  children?: React.ReactNode;
}

export function VaultGate({ isOpen, countdownMs, children }: VaultGateProps) {
  if (isOpen) {
    return <>{children}</>;
  }

  return (
    <View style={styles.container}>
      <View style={styles.lockFrame}>
        <AppText variant="headline" style={styles.title}>
          Vault
        </AppText>
        <AppText variant="body" muted style={styles.subtitle}>
          Available daily from midnight to 4 AM
        </AppText>
        <View style={styles.countdownBox}>
          <AppText variant="caption" muted>
            Opens in
          </AppText>
          <AppText variant="title">
            {formatVaultCountdown(countdownMs)}
          </AppText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.lg,
  },
  lockFrame: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    padding: Spacing.xl,
    width: '100%',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: Colors.surface,
  },
  title: {
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
  },
  countdownBox: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    padding: Spacing.lg,
    alignItems: 'center',
    gap: Spacing.sm,
    width: '100%',
    marginTop: Spacing.sm,
  },
});
