import * as Haptics from 'expo-haptics';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import { AudioPlayer } from '@/components/AudioPlayer';
import { Avatar } from '@/components/Avatar';
import { ExpiryBar } from '@/components/ExpiryBar';
import { AppText } from '@/components/ui/AppText';
import { Colors, Motion, Radius, Shadow } from '@/constants/app-theme';
import { setVote } from '@/lib/supabase/posts';
import type { Post } from '@/lib/types/database';
import { getPostLifecycle } from '@/lib/utils/post-lifecycle';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface PostCardProps {
  post: Post;
  userId: string | null;
  index?: number;
  onVote?: () => void;
}

function formatTimestamp(iso: string): string {
  const date = new Date(iso);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  return date.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
}

function VoteButton({
  active,
  count,
  type,
  onPress,
  disabled,
}: {
  active: boolean;
  count: number;
  type: 'up' | 'down';
  onPress: () => void;
  disabled: boolean;
}) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      style={[
        styles.voteBtn,
        active && styles.voteActive,
        animatedStyle,
      ]}
      onPressIn={() => {
        scale.value = withSpring(0.92, Motion.spring);
      }}
      onPressOut={() => {
        scale.value = withSpring(1, Motion.spring);
      }}
      onPress={() => {
        if (!disabled) {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          onPress();
        }
      }}
      disabled={disabled}>
      <AppText
        variant="label"
        color={active ? Colors.black : Colors.textSecondary}>
        {type === 'up' ? '↑' : '↓'} {count}
      </AppText>
    </AnimatedPressable>
  );
}

export function PostCard({ post, userId, index = 0, onVote }: PostCardProps) {
  const [localUpvotes, setLocalUpvotes] = useState(post.upvotes);
  const [localDownvotes, setLocalDownvotes] = useState(post.downvotes);
  const [userVote, setUserVote] = useState<1 | -1 | null>(post.my_vote ?? null);
  const [voting, setVoting] = useState(false);

  const lifecycle = getPostLifecycle({ ...post, upvotes: localUpvotes, downvotes: localDownvotes });

  const handleVote = useCallback(
    async (vote: 1 | -1) => {
      if (!userId || voting) return;
      setVoting(true);

      const prevUp = localUpvotes;
      const prevDown = localDownvotes;
      const prevVote = userVote;

      if (userVote === vote) {
        setUserVote(null);
        if (vote === 1) setLocalUpvotes((v) => v - 1);
        else setLocalDownvotes((v) => v - 1);
      } else if (userVote === null) {
        setUserVote(vote);
        if (vote === 1) setLocalUpvotes((v) => v + 1);
        else setLocalDownvotes((v) => v + 1);
      } else {
        setUserVote(vote);
        if (vote === 1) {
          setLocalUpvotes((v) => v + 1);
          setLocalDownvotes((v) => v - 1);
        } else {
          setLocalUpvotes((v) => v - 1);
          setLocalDownvotes((v) => v + 1);
        }
      }

      const { error } = await setVote(post.id, userId, userVote === vote ? null : vote);
      if (error) {
        setLocalUpvotes(prevUp);
        setLocalDownvotes(prevDown);
        setUserVote(prevVote);
      } else {
        onVote?.();
      }
      setVoting(false);
    },
    [userId, voting, localUpvotes, localDownvotes, userVote, post.id, onVote],
  );

  if (lifecycle.isExpired) return null;

  return (
    <Animated.View
      entering={FadeInDown.duration(420).delay(index * 55).springify().damping(22)}
      style={[
        styles.card,
        { opacity: lifecycle.opacity },
        lifecycle.isDegraded && styles.degraded,
      ]}>
      <View style={styles.header}>
        <View style={styles.authorRow}>
          <Avatar seed={post.author?.codename ?? post.author_id} size={38} />
          <View>
            <AppText variant="bodyMedium">{post.author?.codename ?? 'Anonymous'}</AppText>
            <AppText variant="caption" muted>
              {formatTimestamp(post.created_at)}
            </AppText>
          </View>
        </View>
        {post.location_tag ? (
          <View style={styles.locationTag}>
            <AppText variant="caption" color={Colors.textSecondary}>
              {post.location_tag}
            </AppText>
          </View>
        ) : null}
      </View>

      {post.content_type === 'text' ? (
        <AppText variant="body" style={styles.content}>
          {post.content}
        </AppText>
      ) : (
        <AudioPlayer uri={post.content} />
      )}

      <ExpiryBar lifeRatio={lifecycle.lifeRatio} expiresInMs={lifecycle.expiresInMs} />

      <View style={styles.voteRow}>
        <VoteButton
          type="up"
          active={userVote === 1}
          count={localUpvotes}
          onPress={() => handleVote(1)}
          disabled={!userId || voting}
        />
        <VoteButton
          type="down"
          active={userVote === -1}
          count={localDownvotes}
          onPress={() => handleVote(-1)}
          disabled={!userId || voting}
        />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.borderSubtle,
    padding: 18,
    gap: 14,
    marginBottom: 12,
    ...Shadow.card,
  },
  degraded: {
    borderColor: Colors.borderSubtle,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  locationTag: {
    backgroundColor: Colors.surfaceElevated,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.full,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  content: {
    color: Colors.text,
  },
  voteRow: {
    flexDirection: 'row',
    gap: 10,
  },
  voteBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: Colors.surfaceMuted,
  },
  voteActive: {
    backgroundColor: Colors.text,
    borderColor: Colors.text,
  },
});
