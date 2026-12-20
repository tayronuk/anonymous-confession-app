-- Run this once in the Supabase SQL editor of a new project.

create table public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  codename    text not null unique,
  avatar_url  text,
  bio         text default '' check (char_length(bio) <= 80),
  karma       integer not null default 0,
  created_at  timestamptz not null default now()
);

create table public.posts (
  id            uuid primary key default gen_random_uuid(),
  author_id     uuid not null references public.profiles(id) on delete cascade,
  content_type  text not null check (content_type in ('text', 'audio')),
  content       text not null check (char_length(content) between 1 and 2000),
  location_tag  text,
  upvotes       integer not null default 0,
  downvotes     integer not null default 0,
  created_at    timestamptz not null default now()
);

create index posts_created_at_idx on public.posts (created_at desc);

create table public.post_votes (
  post_id   uuid not null references public.posts(id) on delete cascade,
  user_id   uuid not null references public.profiles(id) on delete cascade,
  vote      smallint not null check (vote in (1, -1)),
  primary key (post_id, user_id)
);

-- Supabase gives both roles full table access by default. Take it back and
-- allow only the columns the app writes, so counters and karma can't be faked.
revoke all on public.profiles, public.posts, public.post_votes from anon, authenticated;

grant select on public.profiles, public.posts, public.post_votes to authenticated;
grant update (bio, avatar_url) on public.profiles to authenticated;
grant insert (author_id, content_type, content, location_tag) on public.posts to authenticated;
grant insert, delete on public.post_votes to authenticated;
grant update (post_id, user_id, vote) on public.post_votes to authenticated;

alter table public.profiles enable row level security;
alter table public.posts enable row level security;
alter table public.post_votes enable row level security;

create policy "read profiles" on public.profiles
  for select to authenticated using (true);

create policy "edit own profile" on public.profiles
  for update to authenticated
  using (auth.uid() = id) with check (auth.uid() = id);

create policy "read posts from the last 24 hours" on public.posts
  for select to authenticated
  using (created_at > now() - interval '24 hours');

create policy "create own posts" on public.posts
  for insert to authenticated with check (auth.uid() = author_id);

create policy "read own votes" on public.post_votes
  for select to authenticated using (auth.uid() = user_id);

create policy "add own votes" on public.post_votes
  for insert to authenticated with check (auth.uid() = user_id);

create policy "change own votes" on public.post_votes
  for update to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "remove own votes" on public.post_votes
  for delete to authenticated using (auth.uid() = user_id);

-- Keeps the counters on posts and the author's karma in step with post_votes.
-- Voting on your own post counts on the post but gives no karma.
create function public.apply_vote(p_post uuid, p_user uuid, p_vote smallint, p_sign integer)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_author uuid;
begin
  update posts
     set upvotes   = upvotes   + case when p_vote = 1  then p_sign else 0 end,
         downvotes = downvotes + case when p_vote = -1 then p_sign else 0 end
   where id = p_post
   returning author_id into v_author;

  if p_vote = 1 and v_author is not null and v_author <> p_user then
    update profiles set karma = karma + p_sign where id = v_author;
  end if;
end;
$$;

revoke execute on function public.apply_vote(uuid, uuid, smallint, integer) from public, anon, authenticated;

create function public.on_vote_change()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op in ('UPDATE', 'DELETE') then
    perform apply_vote(old.post_id, old.user_id, old.vote, -1);
  end if;
  if tg_op in ('INSERT', 'UPDATE') then
    perform apply_vote(new.post_id, new.user_id, new.vote, 1);
  end if;
  return null;
end;
$$;

create trigger post_votes_count
  after insert or update or delete on public.post_votes
  for each row execute function public.on_vote_change();

-- Every new account gets a random codename. Tries again if it is taken.
create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  loop
    begin
      insert into profiles (id, codename)
      values (new.id, 'User_' || upper(substr(md5(random()::text), 1, 5)));
      return new;
    exception when unique_violation then
      null;
    end;
  end loop;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
