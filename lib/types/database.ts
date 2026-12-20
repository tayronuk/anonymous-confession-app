export type ContentType = 'text' | 'audio';

export interface Profile {
  id: string;
  codename: string;
  avatar_url: string | null;
  bio: string | null;
  karma: number;
  created_at?: string;
}

export interface Post {
  id: string;
  author_id: string;
  content_type: ContentType;
  content: string;
  location_tag: string | null;
  created_at: string;
  upvotes: number;
  downvotes: number;
  /** Joined from profiles when fetched with author */
  author?: Pick<Profile, 'codename' | 'avatar_url'>;
  /** The signed-in user's vote */
  my_vote?: 1 | -1 | null;
}

export interface PostVote {
  post_id: string;
  user_id: string;
  vote: 1 | -1;
}

export interface CreatePostInput {
  content_type: ContentType;
  content: string;
  location_tag?: string | null;
}

export interface UpdateProfileInput {
  bio?: string | null;
}
