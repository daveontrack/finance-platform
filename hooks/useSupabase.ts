import { createClerkSupabaseClient } from "@/lib/supabase";
import { useAuth } from "@clerk/expo";
import { useState } from "react";

/**
 * Creates a Clerk-authenticated Supabase client.
 *
 * Unlike the previous `useMemo`-based `useSupabase`, this keeps a single
 * memoized client but re-reads the Clerk token on every request through
 * `getToken()`, so sign-out and token rotation are picked up immediately.
 *
 * The client is created once and cached, avoiding repeated initialisation
 * and keeping the query cache stable across screen transitions.
 */
export function useSupabase() {
  const { getToken } = useAuth();
  const [client] = useState(() => createClerkSupabaseClient(() => getToken()));

  return client;
}
