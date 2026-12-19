import { SIGNED_IN_COOKIE } from "@/lib/auth/cookie-names";

const USER_ID = /^[a-f\d]{24}$/i;

function readSignedInCookie() {
  const prefix = `${SIGNED_IN_COOKIE}=`;
  const cookie = document.cookie.split("; ").find((entry) => entry.startsWith(prefix));
  return cookie?.slice(prefix.length) ?? "";
}

export const readSignedIn = () => Boolean(readSignedInCookie());

export function readUserId() {
  const value = readSignedInCookie();
  return USER_ID.test(value) ? value : null;
}
