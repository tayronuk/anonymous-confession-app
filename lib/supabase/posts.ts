import type { CreatePostInput, Post } from '@/lib/types/database';

import { supabase } from './client';

const PAGE_SIZE = 15;

interface FetchPostsResult {
  posts: Post[];
  hasMore: boolean;
}

/** Fetch paginated feed posts with author codename. Newest first. */
export async function fetchPosts(page = 0): Promise<FetchPostsResult> {
  const from = page * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  const { data, error } = await supabase
    .from('posts')
    .select(
      `
      id,
      author_id,
      content_type,
      content,
      location_tag,
      created_at,
      upvotes,
      downvotes,
      author:profiles!author_id ( codename, avatar_url )
    `,
    )
    .order('created_at', { ascending: false })
    .range(from, to);

  if (error) {
    console.error('[fetchPosts]', error.message);
    return { posts: [], hasMore: false };
  }

  const votes = await fetchOwnVotes((data ?? []).map((row) => row.id));

  const posts = (data ?? []).map((row) => {
    const author = Array.isArray(row.author) ? row.author[0] : row.author;
    return {
      ...row,
      author: author ?? undefined,
      my_vote: votes.get(row.id) ?? null,
    };
  }) as Post[];

  return {
    posts,
    hasMore: posts.length === PAGE_SIZE,
  };
}

/** Create a new confession post. */
export async function createPost(
  authorId: string,
  input: CreatePostInput,
): Promise<{ post: Post | null; error: string | null }> {
  const { data, error } = await supabase
    .from('posts')
    .insert({
      author_id: authorId,
      content_type: input.content_type,
      content: input.content.trim(),
      location_tag: input.location_tag?.trim() || null,
    })
    .select()
    .single();

  if (error) {
    return { post: null, error: error.message };
  }

  return { post: data as Post, error: null };
}

/** Set the user's vote on a post, or remove it with null. A trigger updates the counters. */
export async function setVote(
  postId: string,
  userId: string,
  vote: 1 | -1 | null,
): Promise<{ error: string | null }> {
  const { error } =
    vote === null
      ? await supabase.from('post_votes').delete().eq('post_id', postId).eq('user_id', userId)
      : await supabase.from('post_votes').upsert({ post_id: postId, user_id: userId, vote });

  return { error: error?.message ?? null };
}

/** The user's votes on the given posts, keyed by post id. */
async function fetchOwnVotes(postIds: string[]): Promise<Map<string, 1 | -1>> {
  if (postIds.length === 0) return new Map();

  const { data, error } = await supabase
    .from('post_votes')
    .select('post_id, vote')
    .in('post_id', postIds);

  if (error) console.error('[fetchOwnVotes]', error.message);
  return new Map((data ?? []).map((row) => [row.post_id, row.vote]));
}
