// Admin初期アカウントを1件作成する。新規登録の自己受付は行わない運用のため、
// 最初のAdminだけはこのスクリプトで手動発行する（以降のUser発行はAdminがユーザ管理画面から行う想定）。
//
// 実行例:
//   node --env-file=.env scripts/create-admin-user.js admin@example.com "password123"
//
// SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY が必要（.env.example参照）。
// SERVICE_ROLE_KEYはRLSを完全にバイパスするため、このスクリプトはサーバー/開発者の手元でのみ実行し、
// クライアント（ブラウザ）向けのコードには絶対に含めないこと。

import { createClient } from '@supabase/supabase-js';

const [, , email, password] = process.argv;
const supabaseUrl = process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!email || !password) {
  console.error(
    '使い方: node --env-file=.env scripts/create-admin-user.js <email> <password>',
  );
  process.exit(1);
}

if (!supabaseUrl || !serviceRoleKey) {
  console.error(
    'SUPABASE_URL と SUPABASE_SERVICE_ROLE_KEY を環境変数で指定してください（.env.example参照）。',
  );
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const { data: created, error: createError } =
  await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });

if (createError) {
  console.error('ユーザー作成に失敗しました:', createError.message);
  process.exit(1);
}

const { error: updateError } = await supabase
  .from('users')
  .update({ role: 'admin' })
  .eq('id', created.user.id);

if (updateError) {
  console.error('roleの更新に失敗しました:', updateError.message);
  process.exit(1);
}

console.log(`Adminアカウントを作成しました: ${email} (id: ${created.user.id})`);
