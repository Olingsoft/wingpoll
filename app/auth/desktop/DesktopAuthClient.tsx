"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Lock,
  Mail,
  MonitorSmartphone,
} from "lucide-react";
import {
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase";

const API_KEY = process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "";
const IDENTITY_TOOLKIT = "https://identitytoolkit.googleapis.com/v1";

interface DesktopTokens {
  state: string;
  idToken: string;
  refreshToken: string;
  uid: string;
  email: string;
  displayName?: string;
}

async function postJson(url: string, body: unknown) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(
      (data as { error?: { message?: string } })?.error?.message ||
        "Authentication request failed."
    );
  }
  return data as Record<string, string>;
}

/** Email/password: REST sign-in returns a refresh token the desktop app can renew. */
async function tokensForEmail(email: string, password: string) {
  const data = await postJson(
    `${IDENTITY_TOOLKIT}/accounts:signInWithPassword?key=${API_KEY}`,
    { email, password, returnSecureToken: true }
  );
  return {
    idToken: data.idToken,
    refreshToken: data.refreshToken,
    uid: data.localId,
    email: data.email,
  };
}

/** Google: exchange the Google ID token for Firebase tokens via signInWithIdp. */
async function tokensForGoogle(googleIdToken: string) {
  const data = await postJson(
    `${IDENTITY_TOOLKIT}/accounts:signInWithIdp?key=${API_KEY}`,
    {
      postBody: `id_token=${encodeURIComponent(
        googleIdToken
      )}&providerId=google.com`,
      requestUri: `${window.location.origin}${window.location.pathname}`,
      returnIdpCredential: true,
      returnSecureToken: true,
    }
  );
  return {
    idToken: data.idToken,
    refreshToken: data.refreshToken,
    uid: data.localId,
    email: data.email,
    displayName: data.displayName,
  };
}

async function deliverToDesktop(port: number, tokens: DesktopTokens) {
  let res: Response;
  try {
    res = await fetch(`http://127.0.0.1:${port}/auth/callback`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(tokens),
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    throw new Error(
      "Couldn't reach the Wingpoll desktop app. Make sure it is open, then try signing in again."
    );
  }
  if (!res.ok) {
    throw new Error("Desktop app rejected the sign-in response.");
  }
}

export function DesktopAuthClient() {
  const searchParams = useSearchParams();
  const portParam = searchParams.get("port") || "";
  const stateParam = searchParams.get("state") || "";
  const refParam = (searchParams.get("ref") || "").trim();

  const port = Number(portParam);
  const validPort = Number.isInteger(port) && port >= 1024 && port <= 65535;
  const validState = /^[a-zA-Z0-9_-]{8,64}$/.test(stateParam);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState<"email" | "google" | null>(null);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const bridgeError = !validPort
    ? "Missing or invalid desktop port. Reopen sign-in from the Wingpoll desktop app."
    : !validState
    ? "Missing or invalid sign-in state. Reopen sign-in from the Wingpoll desktop app."
    : null;

  const finish = async (tokens: Omit<DesktopTokens, "state">) => {
    await deliverToDesktop(port, { ...tokens, state: stateParam });
    setDone(true);
  };

  const onEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }
    setBusy("email");
    try {
      // Establish the normal web session (also refreshes the Firestore profile)
      await signInWithEmailAndPassword(auth, email.trim(), password);
      const tokens = await tokensForEmail(email.trim(), password);
      await finish(tokens);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Sign-in failed. Please try again."
      );
    } finally {
      setBusy(null);
    }
  };

  const onGoogle = async () => {
    setError(null);
    setBusy("google");
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const credential = GoogleAuthProvider.credentialFromResult(result);
      const googleIdToken = credential?.idToken;
      if (!googleIdToken) {
        throw new Error("Could not retrieve Google credentials. Try again.");
      }
      const tokens = await tokensForGoogle(googleIdToken);
      await finish(tokens);
    } catch (err) {
      const code =
        typeof err === "object" && err !== null && "code" in err
          ? String((err as { code: unknown }).code)
          : "";
      setError(
        code === "auth/popup-closed-by-user"
          ? "Google sign-in was cancelled."
          : err instanceof Error
          ? err.message
          : "Google sign-in failed. Please try again."
      );
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] px-4 py-12">
      <div className="max-w-md w-full bg-white border border-slate-200 rounded-lg p-6 sm:p-8 shadow-xs">
        <div className="text-center mb-6">
          <MonitorSmartphone className="w-10 h-10 text-[#16A34A] mx-auto mb-3" />
          <h1 className="text-xl font-bold text-slate-900">
            Sign in to Wingpoll Desktop
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Use your normal Wingpoll account — the desktop app will be signed in
            automatically.
          </p>
        </div>

        {done ? (
          <div className="p-4 rounded-md bg-[#F0FDF4] border border-emerald-200 flex items-start gap-2.5 text-xs text-[#14532D]">
            <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
            <span>
              <strong>Signed in!</strong> You can close this tab and return to
              the Wingpoll desktop app.
            </span>
          </div>
        ) : bridgeError ? (
          <div className="p-4 rounded-md bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs text-red-700">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <span>{bridgeError}</span>
          </div>
        ) : (
          <>
            {error && (
              <div className="mb-4 p-3 rounded-md bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs text-red-700">
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={onEmailSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@gmail.com"
                    className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:bg-white focus:border-[#16A34A]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-md focus:outline-none focus:bg-white focus:border-[#16A34A]"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={busy !== null}
                className="w-full py-2.5 px-4 bg-[#16A34A] hover:bg-[#15803d] text-white text-sm font-semibold rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                {busy === "email" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Signing in...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="relative my-5">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-[11px] uppercase tracking-wider">
                <span className="bg-white px-3 text-slate-400 font-semibold">
                  Or continue with
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onGoogle}
              disabled={busy !== null}
              className="w-full py-2.5 px-4 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-sm font-semibold rounded-md transition-colors flex items-center justify-center gap-2.5 shadow-2xs cursor-pointer disabled:opacity-60"
            >
              {busy === "google" ? (
                <Loader2 className="w-4 h-4 animate-spin text-slate-600" />
              ) : (
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
              )}
              <span>
                {busy === "google"
                  ? "Connecting to Google..."
                  : "Continue with Google"}
              </span>
            </button>

            <p className="mt-5 text-[11px] text-slate-400 text-center leading-relaxed">
              Don&apos;t have an account?{" "}
              <a
                href={`https://www.wingpoll.co.ke/en-ke/register${
                  refParam
                    ? `?ref=${encodeURIComponent(refParam)}`
                    : ""
                }`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#16A34A] hover:underline"
              >
                Create one on wingpoll.co.ke
              </a>{" "}
              first, then come back and sign in.
              {refParam && (
                <span className="block mt-1.5 text-[#16A34A] font-semibold">
                  Referral code {refParam} will be applied.
                </span>
              )}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
