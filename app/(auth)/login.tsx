import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { FadeInView } from '@/components/FadeInView';
import { AppButton } from '@/components/ui/AppButton';
import { AppInput } from '@/components/ui/AppInput';
import { AppText } from '@/components/ui/AppText';
import { Colors, Spacing } from '@/constants/app-theme';
import { signIn, signUp } from '@/lib/supabase/auth';
import { notify } from '@/lib/utils/notify';

export default function LoginScreen() {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!email.trim() || !password.trim()) {
      notify('Missing fields', 'Email and password are required.');
      return;
    }

    setLoading(true);
    const action = mode === 'login' ? signIn : signUp;
    const { error, needsConfirmation } = await action(email.trim(), password);
    setLoading(false);

    if (error) {
      notify('Authentication failed', error);
    } else if (needsConfirmation) {
      notify('Check your email', 'Open the link we sent you, then sign in.');
      setMode('login');
    } else if (mode === 'signup') {
      notify('Welcome', 'Your account has been created.');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <FadeInView style={styles.header}>
            <AppText variant="display">Itiraf</AppText>
            <AppText variant="body" muted>
              Anonymous confessions, done simply.
            </AppText>
          </FadeInView>

          <FadeInView delay={80} style={styles.form}>
            <AppText variant="label" muted>
              {mode === 'login' ? 'Sign in' : 'Create account'}
            </AppText>

            <AppText variant="caption" muted>
              Email
            </AppText>
            <AppInput
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              autoComplete="email"
              placeholder="you@email.com"
            />

            <AppText variant="caption" muted>
              Password
            </AppText>
            <AppInput
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              placeholder="••••••••"
            />
          </FadeInView>

          <FadeInView delay={140}>
            <AppButton
              label={loading ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'}
              onPress={handleSubmit}
              disabled={loading}
            />
          </FadeInView>

          <FadeInView delay={180}>
            <AppButton
              label={mode === 'login' ? 'Create an account' : 'Already have an account?'}
              variant="ghost"
              onPress={() => setMode(mode === 'login' ? 'signup' : 'login')}
              disabled={loading}
              style={styles.switchBtn}
            />
          </FadeInView>

          <AppText variant="caption" muted style={styles.note}>
            Your email is never shown. A random codename is assigned on signup.
          </AppText>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  flex: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    padding: Spacing.lg,
    justifyContent: 'center',
    gap: Spacing.md,
  },
  header: {
    gap: 8,
    marginBottom: Spacing.md,
  },
  form: {
    gap: Spacing.sm,
  },
  switchBtn: {
    marginTop: Spacing.xs,
  },
  note: {
    textAlign: 'center',
    marginTop: Spacing.md,
    lineHeight: 18,
  },
});
