import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { FadeInView } from '@/components/FadeInView';
import { PostCard } from '@/components/PostCard';
import { AppText } from '@/components/ui/AppText';
import { Colors, Spacing } from '@/constants/app-theme';
import { useAuth } from '@/context/AuthContext';
import { fetchPosts } from '@/lib/supabase/posts';
import type { Post } from '@/lib/types/database';
import { getPostLifecycle } from '@/lib/utils/post-lifecycle';

export default function FeedScreen() {
  const { session } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const loadPosts = useCallback(async (pageNum: number, append = false) => {
    const { posts: fetched, hasMore: more } = await fetchPosts(pageNum);
    const alive = fetched.filter((p) => !getPostLifecycle(p).isExpired);

    setPosts((prev) => {
      if (!append) return alive;
      // New posts shift the pages, so the same post can come back twice.
      const seen = new Set(prev.map((p) => p.id));
      return [...prev, ...alive.filter((p) => !seen.has(p.id))];
    });
    setHasMore(more);
    setPage(pageNum);
  }, []);

  useEffect(() => {
    loadPosts(0).finally(() => setLoading(false));
  }, [loadPosts]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadPosts(0);
    setRefreshing(false);
  };

  const onEndReached = async () => {
    if (!hasMore || loadingMore) return;
    setLoadingMore(true);
    await loadPosts(page + 1, true);
    setLoadingMore(false);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <FadeInView style={styles.header}>
        <AppText variant="headline">Feed</AppText>
        <AppText variant="body" muted>
          Confessions disappear after 24 hours
        </AppText>
      </FadeInView>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator color={Colors.textSecondary} />
        </View>
      ) : (
        <FlatList
          data={posts}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <PostCard
              post={item}
              userId={session?.user?.id ?? null}
              index={index}
            />
          )}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={Colors.textSecondary}
            />
          }
          onEndReached={onEndReached}
          onEndReachedThreshold={0.4}
          ListEmptyComponent={
            <FadeInView style={styles.empty}>
              <AppText variant="title" muted>
                No posts yet
              </AppText>
              <AppText variant="body" muted style={styles.emptySub}>
                Be the first to share something.
              </AppText>
            </FadeInView>
          }
          ListFooterComponent={
            loadingMore ? (
              <ActivityIndicator color={Colors.textMuted} style={styles.footer} />
            ) : null
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.md,
    gap: 4,
  },
  list: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  empty: {
    alignItems: 'center',
    paddingTop: 80,
    gap: 8,
  },
  emptySub: {
    textAlign: 'center',
  },
  footer: {
    paddingVertical: 20,
  },
});
