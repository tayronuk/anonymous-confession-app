import type { Post } from '@/lib/types/database';

const BURN_HOURS = 24;

export interface PostLifecycleState {
  /** 0–1 remaining life of the post */
  lifeRatio: number;
  /** Hours/minutes until expiration */
  expiresInMs: number;
  isExpired: boolean;
  /** Visual opacity based on downvote degradation */
  opacity: number;
  isDegraded: boolean;
}

export function getPostLifecycle(post: Post, now = Date.now()): PostLifecycleState {
  const createdAt = new Date(post.created_at).getTime();
  const expiresAt = createdAt + BURN_HOURS * 60 * 60 * 1000;
  const expiresInMs = Math.max(0, expiresAt - now);
  const totalLifeMs = BURN_HOURS * 60 * 60 * 1000;
  const lifeRatio = Math.max(0, expiresInMs / totalLifeMs);
  const isExpired = expiresInMs <= 0;

  const totalVotes = post.upvotes + post.downvotes;
  let opacity = 1;

  if (totalVotes > 0) {
    const downRatio = post.downvotes / totalVotes;
    if (downRatio > 0.75) opacity = 0.25;
    else if (downRatio > 0.6) opacity = 0.45;
    else if (downRatio > 0.5) opacity = 0.65;
  }

  return {
    lifeRatio,
    expiresInMs,
    isExpired,
    opacity,
    isDegraded: opacity < 1,
  };
}

export function formatTimeRemaining(ms: number): string {
  if (ms <= 0) return 'Expired';

  const hours = Math.floor(ms / (1000 * 60 * 60));
  const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));

  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
}
