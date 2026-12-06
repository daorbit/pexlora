import { getCurrentUser } from "@/lib/auth/dal";
import { env } from "@/lib/env";
import { GoogleOneTap } from "@/components/auth/GoogleOneTap";

export async function OneTapGate() {
  if (!env.googleClientId) return null;

  const user = await getCurrentUser().catch(() => null);
  if (user) return null;

  return <GoogleOneTap />;
}
