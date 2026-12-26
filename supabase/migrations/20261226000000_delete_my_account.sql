-- Lets a signed-in parent delete their own Lullumi account, and nothing else.
-- Run once in the Supabase project's SQL editor (it is already applied there).
create or replace function public.delete_my_account()
returns void
language sql
security definer
set search_path = ''
as $$
  delete from auth.users where id = auth.uid();
$$;

revoke execute on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
