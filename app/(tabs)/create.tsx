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
import { Colors, Radius, Spacing } from '@/constants/app-theme';
import { useAuth } from '@/context/AuthContext';
import { createPost } from '@/lib/supabase/posts';
import { notify } from '@/lib/utils/notify';

const LOCATION_PRESETS = ['Library', 'Campus Gate', 'Rooftop', 'Café', 'Park'];

export default function CreatePostScreen() {
  const { session } = useAuth();
  const [content, setContent] = useState('');
  const [locationTag, setLocationTag] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!session?.user?.id) return;
    if (!content.trim()) {
      notify('Empty post', 'Write something before posting.');
      return;
    }

    setLoading(true);
    const { error } = await createPost(session.user.id, {
      content_type: 'text',
      content: content.trim(),
      location_tag: locationTag.trim() || null,
    });
    setLoading(false);

    if (error) {
      notify('Could not post', error);
    } else {
      setContent('');
      setLocationTag('');
      notify('Posted', 'Your confession is live for 24 hours.');
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <FadeInView style={styles.header}>
            <AppText variant="headline">New post</AppText>
            <AppText variant="body" muted>
              Share anonymously. Text only for now.
            </AppText>
          </FadeInView>

          <FadeInView delay={80} style={styles.field}>
            <AppText variant="label" muted>
              Message
            </AppText>
            <AppInput
              variant="multiline"
              value={content}
              onChangeText={setContent}
              placeholder="What's on your mind?"
              multiline
              maxLength={500}
            />
            <AppText variant="caption" muted style={styles.counter}>
              {content.length}/500
            </AppText>
          </FadeInView>

          <FadeInView delay={120} style={styles.field}>
            <AppText variant="label" muted>
              Location (optional)
            </AppText>
            <AppInput
              value={locationTag}
              onChangeText={setLocationTag}
              placeholder="e.g. Library"
              maxLength={30}
            />
          </FadeInView>

          <FadeInView delay={160} style={styles.presets}>
            {LOCATION_PRESETS.map((tag) => {
              const selected = locationTag === tag;
              return (
                <AppButton
                  key={tag}
                  label={tag}
                  variant={selected ? 'primary' : 'secondary'}
                  size="md"
                  onPress={() => setLocationTag(tag)}
                  style={styles.presetBtn}
                  labelStyle={styles.presetLabel}
                />
              );
            })}
          </FadeInView>

          <FadeInView delay={200}>
            <AppButton
              label={loading ? 'Posting…' : 'Post'}
              onPress={handleSubmit}
              disabled={loading || !content.trim()}
              style={styles.submit}
            />
          </FadeInView>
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
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  header: {
    gap: 4,
    marginBottom: Spacing.sm,
  },
  field: {
    gap: Spacing.sm,
  },
  counter: {
    textAlign: 'right',
  },
  presets: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  presetBtn: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: Radius.full,
  },
  presetLabel: {
    fontSize: 12,
  },
  submit: {
    marginTop: Spacing.md,
  },
});
