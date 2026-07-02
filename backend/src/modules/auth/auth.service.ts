import { createClient } from "@supabase/supabase-js";
import type { User } from "@supabase/supabase-js";
import type { Request } from "express";

let verifier: ReturnType<typeof createClient> | null = null;

function getAuthVerifier() {
  if (verifier) return verifier;

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error("Missing SUPABASE_URL or SUPABASE_ANON_KEY environment variables");
  }

  verifier = createClient(supabaseUrl, supabaseAnonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  return verifier;
}

export function getBearerToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) return null;
  return header.slice(7);
}

export async function getUserFromRequest(req: Request): Promise<User | null> {
  const token = getBearerToken(req);
  if (!token) return null;

  const { data, error } = await getAuthVerifier().auth.getUser(token);
  if (error || !data.user) return null;

  return data.user;
}

export async function getVerifiedUserFromRequest(req: Request): Promise<User | null> {
  const user = await getUserFromRequest(req);
  if (!user?.email_confirmed_at) return null;
  return user;
}

export function isUserStoragePath(storagePath: string, userId: string) {
  return (
    storagePath.startsWith(`incoming/${userId}/`) && !storagePath.includes("..")
  );
}
