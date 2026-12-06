import { googleAuth } from "@/config/google-auth";
import { GOOGLE_IDENTITY_SCRIPT } from "@/config/google-drive";
import { authCopy } from "@/content/auth";
import { toast } from "@/lib/toast/store";
import { loadScript } from "@/lib/utils/load-script";
import { completeOneTap, fetchOneTapNonce } from "@/services/auth-api";

type SignedInHandler = () => void;

const busyListeners = new Set<() => void>();

let ready: Promise<GoogleIdentity> | null = null;
let buttonTarget: string | null = null;
let busy = false;
let promptSignedIn: SignedInHandler = () => window.location.reload();

function setBusy(value: boolean) {
  busy = value;
  busyListeners.forEach((listener) => listener());
}

export function subscribeGoogleBusy(listener: () => void) {
  busyListeners.add(listener);
  return () => {
    busyListeners.delete(listener);
  };
}

export function getGoogleBusy() {
  return busy;
}

export function armGoogleButton(target: string) {
  buttonTarget = target;
}

export function onGooglePromptSignIn(handler: SignedInHandler) {
  promptSignedIn = handler;
}

async function handleCredential({ credential }: GoogleCredentialResponse) {
  const target = buttonTarget;
  buttonTarget = null;
  ready = null;
  setBusy(true);

  try {
    await completeOneTap(credential);
  } catch (error) {
    console.error("Google sign-in failed", error);
    setBusy(false);
    if (target) toast.error(authCopy.googleFailed);
    initGoogleIdentity().catch(() => undefined);
    return;
  }

  window.google?.accounts.id?.cancel();
  if (target) {
    window.location.assign(target);
    return;
  }
  setBusy(false);
  promptSignedIn();
}

async function setUp() {
  const [nonce] = await Promise.all([
    fetchOneTapNonce(),
    loadScript(GOOGLE_IDENTITY_SCRIPT, () => Boolean(window.google?.accounts?.id)),
  ]);
  const identity = window.google?.accounts?.id;
  if (!identity) throw new Error("Google Identity Services is unavailable");

  identity.initialize({
    client_id: googleAuth.clientId,
    nonce,
    context: "signin",
    auto_select: false,
    cancel_on_tap_outside: true,
    itp_support: true,
    use_fedcm_for_prompt: true,
    use_fedcm_for_button: true,
    callback: handleCredential,
  });
  return identity;
}

export function initGoogleIdentity() {
  ready ??= setUp().catch((error: unknown) => {
    ready = null;
    throw error;
  });
  return ready;
}
