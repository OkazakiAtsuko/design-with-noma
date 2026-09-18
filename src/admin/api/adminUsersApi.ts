import { FunctionsHttpError } from '@supabase/supabase-js';
import { supabase } from '../../lib/supabase';

interface CreateUserResult {
  id: string;
  email: string;
}

interface ApiResult<T> {
  data: T | null;
  error: string | null;
}

async function invoke<T>(body: Record<string, unknown>): Promise<ApiResult<T>> {
  const { data, error } = await supabase.functions.invoke('admin-users', { body });

  if (error) {
    if (error instanceof FunctionsHttpError) {
      const errorBody = (await error.context.json()) as { error?: string };
      return { data: null, error: errorBody.error ?? error.message };
    }
    return { data: null, error: error.message };
  }

  return { data: data as T, error: null };
}

// Admin用ユーザ管理画面専用。新規登録の自己受付は行わず、Adminだけがこの経路で
// Userアカウントを発行する（実体はsupabase/functions/admin-usersのEdge Function）。
export function createUser(email: string, password: string) {
  return invoke<CreateUserResult>({ action: 'create', email, password });
}

// アカウントの有効/無効切替（Supabase Authのban設定を実際に変更する）。
export function setUserActive(userId: string, isActive: boolean) {
  return invoke<{ ok: true }>({ action: 'setActive', userId, isActive });
}
