import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { FadeInView } from '@/components/FadeInView';
import { VaultGate } from '@/components/VaultGate';
import { AppText } from '@/components/ui/AppText';
import { Colors, Radius, Spacing } from '@/constants/app-theme';
import { formatVaultCountdown, getVaultState } from '@/lib/utils/vault';

export default function VaultScreen() {
  const [vaultState, setVaultState] = useState(getVaultState());

  useEffect(() => {
    const interval = setInterval(() => {
      setVaultState(getVaultState());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <VaultGate
        isOpen={vaultState.isOpen}
        countdownMs={vaultState.isOpen ? vaultState.closesInMs : vaultState.opensInMs}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <FadeInView style={styles.header}>
            <AppText variant="headline">Vault</AppText>
            <AppText variant="body" muted>
              Open until 4 AM
            </AppText>
          </FadeInView>

          <FadeInView delay={80} style={styles.timerBox}>
            <AppText variant="caption" muted>
              Closes in
            </AppText>
            <AppText variant="title">
              {formatVaultCountdown(vaultState.closesInMs)}
            </AppText>
          </FadeInView>

          <FadeInView delay={140} style={styles.placeholder}>
            <AppText variant="bodyMedium" muted>
              Exclusive content
            </AppText>
            <AppText variant="body" muted style={styles.desc}>
              Late-night confessions will appear here during vault hours.
            </AppText>
          </FadeInView>
        </ScrollView>
      </VaultGate>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    padding: Spacing.lg,
    gap: Spacing.lg,
  },
  header: {
    gap: 4,
  },
  timerBox: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.surface,
  },
  placeholder: {
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    gap: 10,
    backgroundColor: Colors.surface,
  },
  desc: {
    lineHeight: 22,
  },
});
