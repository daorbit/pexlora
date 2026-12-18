import { SIGNED_IN_COOKIE } from "@/lib/auth/cookie-names";

export const readSignedIn = () => document.cookie.split("; ").some((cookie) => cookie === `${SIGNED_IN_COOKIE}=1`);
