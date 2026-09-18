// Adminのユーザ管理画面から呼び出す、User向け特権操作専用のEdge Function。
// 新規登録の自己受付は行わない方針のため、アカウント発行・有効/無効切替は
// service_role（RLSを完全にバイパスする鍵）を必要とし、ブラウザに直接置けない。
// そのためこの関数がサーバー側でservice_roleを保持し、呼び出し元がAdminであることを
// 都度検証してから特権操作（ctx.supabaseAdmin）を実行する。

import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

interface CreateUserBody {
  action: "create";
  email: string;
  password: string;
}

interface SetActiveBody {
  action: "setActive";
  userId: string;
  isActive: boolean;
}

type RequestBody = CreateUserBody | SetActiveBody;

function badRequest(message: string, status = 400) {
  return Response.json({ error: message }, { status });
}

export default {
  fetch: withSupabase({ auth: "user" }, async (req, ctx) => {
    // ctx.supabaseは呼び出し元のJWTでRLSスコープされたクライアント。
    // これで「誰が呼んだか」を確認してから、Adminかどうかをusersテーブルで判定する。
    const {
      data: { user: caller },
      error: getCallerError,
    } = await ctx.supabase.auth.getUser();

    if (getCallerError || !caller) {
      return badRequest("認証に失敗しました", 401);
    }

    const { data: callerProfile, error: callerProfileError } = await ctx.supabase
      .from("users")
      .select("role")
      .eq("id", caller.id)
      .single();

    if (callerProfileError || callerProfile?.role !== "admin") {
      return badRequest("Admin権限が必要です", 403);
    }

    let body: RequestBody;
    try {
      body = (await req.json()) as RequestBody;
    } catch {
      return badRequest("リクエストの形式が不正です");
    }

    if (body.action === "create") {
      const { email, password } = body;
      if (!email || !password) {
        return badRequest("email/passwordは必須です");
      }
      if (password.length < 8) {
        return badRequest("パスワードは8文字以上にしてください");
      }

      // 新規発行されるのは常にUserアカウント（role='admin'の発行はこの画面の対象外）。
      // public.usersへの行はhandle_new_userトリガーが自動生成し、role初期値は'user'。
      const { data: created, error: createError } =
        await ctx.supabaseAdmin.auth.admin.createUser({
          email,
          password,
          email_confirm: true,
        });

      if (createError || !created.user) {
        return badRequest(createError?.message ?? "作成に失敗しました");
      }

      return Response.json({ id: created.user.id, email: created.user.email });
    }

    if (body.action === "setActive") {
      const { userId, isActive } = body;
      if (!userId || typeof isActive !== "boolean") {
        return badRequest("userId/isActiveは必須です");
      }

      // Supabase Authには「無期限ban」が無いため、実用上十分に長い期間を無効化とみなす。
      const { error: banError } =
        await ctx.supabaseAdmin.auth.admin.updateUserById(userId, {
          ban_duration: isActive ? "none" : "876000h",
        });

      if (banError) {
        return badRequest(banError.message);
      }

      // 一覧表示用のミラーカラムを実際のban状態に同期させる。
      const { error: updateError } = await ctx.supabaseAdmin
        .from("users")
        .update({ is_active: isActive })
        .eq("id", userId);

      if (updateError) {
        return badRequest(updateError.message);
      }

      return Response.json({ ok: true });
    }

    return badRequest("不明なactionです");
  }),
};
