import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Avatar } from '@/components/Avatar';
import { FadeInView } from '@/components/FadeInView';
import { AppButton } from '@/components/ui/AppButton';
import { AppInput } from '@/components/ui/AppInput';
import { AppText } from '@/components/ui/AppText';
import { Colors, Radius, Spacing } from '@/constants/app-theme';
import { useAuth } from '@/context/AuthContext';
import { signOut } from '@/lib/supabase/auth';
import { updateProfile } from '@/lib/supabase/profiles';
import { getNextRank, getRankFromKarma } from '@/lib/utils/rank';
import { notify } from '@/lib/utils/notify';

export default function ProfileScreen() {
  const { profile, refreshProfile } = useAuth();
  const [bio, setBio] = useState(profile?.bio ?? '');
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    setBio(profile?.bio ?? '');
  }, [profile?.bio]);

  const rank = getRankFromKarma(profile?.karma ?? 0);
  const nextRank = getNextRank(profile?.karma ?? 0);

  const handleSaveBio = async () => {
    if (!profile?.id) return;
    setSaving(true);
    const { error } = await updateProfile(profile.id, { bio: bio.trim() });
    setSaving(false);

    if (error) {
      notify('Could not save', error);
    } else {
      setEditing(false);
      await refreshProfile();
    }
  };

  const handleSignOut = async () => {
    const { error } = await signOut();
    if (error) notify('Error', error);
  };

  if (!profile) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <AppText variant="body" muted>
            Loading profile…
          </AppText>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <FadeInView style={styles.header}>
          <AppText variant="headline">Profile</AppText>
          <AppText variant="body" muted>
            Your anonymous identity
          </AppText>
        </FadeInView>

        <FadeInView delay={60} style={styles.identityBlock}>
          <Avatar seed={profile.codename} size={72} />
          <View style={styles.identityInfo}>
            <AppText variant="title">{profile.codename}</AppText>
            <View style={styles.rankBadge}>
              <AppText variant="caption" color={Colors.black}>
                {rank}
              </AppText>
            </View>
          </View>
        </FadeInView>

        <FadeInView delay={100} style={styles.statsRow}>
          <View style={styles.statBox}>
            <AppText variant="title">{profile.karma}</AppText>
            <AppText variant="caption" muted>
              Karma
            </AppText>
          </View>
          {nextRank ? (
            <View style={[styles.statBox, styles.statBoxWide]}>
              <AppText variant="caption" muted>
                Next rank
              </AppText>
              <AppText variant="label">
                {nextRank.title} · {nextRank.minKarma} karma
              </AppText>
            </View>
          ) : null}
        </FadeInView>

        <FadeInView delay={140} style={styles.bioSection}>
          <View style={styles.bioHeader}>
            <AppText variant="label" muted>
              Bio
            </AppText>
            {!editing ? (
              <AppButton
                label="Edit"
                variant="ghost"
                size="md"
                onPress={() => setEditing(true)}
                style={styles.editBtn}
              />
            ) : null}
          </View>

          {editing ? (
            <>
              <AppInput
                value={bio}
                onChangeText={setBio}
                placeholder="A short line about you"
                maxLength={80}
              />
              <View style={styles.bioActions}>
                <AppButton
                  label={saving ? 'Saving…' : 'Save'}
                  size="md"
                  onPress={handleSaveBio}
                  disabled={saving}
                  style={styles.bioActionBtn}
                />
                <AppButton
                  label="Cancel"
                  variant="secondary"
                  size="md"
                  onPress={() => {
                    setBio(profile.bio ?? '');
                    setEditing(false);
                  }}
                  style={styles.bioActionBtn}
                />
              </View>
            </>
          ) : (
            <AppText variant="body" muted style={styles.bioText}>
              {profile.bio?.trim() || 'No bio yet.'}
            </AppText>
          )}
        </FadeInView>

        <FadeInView delay={180}>
          <AppButton
            label="Sign out"
            variant="danger"
            onPress={handleSignOut}
            style={styles.signOut}
          />
        </FadeInView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  header: {
    gap: 4,
    marginBottom: Spacing.xs,
  },
  identityBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    backgroundColor: Colors.surface,
  },
  identityInfo: {
    flex: 1,
    gap: 10,
  },
  rankBadge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.text,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  statBox: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.surface,
  },
  statBoxWide: {
    flex: 2,
    alignItems: 'flex-start',
    gap: 6,
  },
  bioSection: {
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    gap: Spacing.sm,
    backgroundColor: Colors.surface,
  },
  bioHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  editBtn: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  bioText: {
    lineHeight: 22,
  },
  bioActions: {
    flexDirection: 'row',
    gap: 8,
  },
  bioActionBtn: {
    flex: 1,
  },
  signOut: {
    marginTop: Spacing.lg,
  },
});
