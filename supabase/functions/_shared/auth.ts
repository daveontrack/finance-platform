// Verifies that a scheduled invocation carries the service-role key, so the
// publicly-reachable function URL can't be used by anyone to trigger emails
// across all users. The cron jobs in scripts/cron_jobs.sql send exactly this
// header.
export function isAuthorizedCronRequest(req: Request): boolean {
  const expected = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!expected) return false;
  return req.headers.get("Authorization") === `Bearer ${expected}`;
}
