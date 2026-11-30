import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, ChefHat, LoaderCircle } from "lucide-react";
import { z } from "zod";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";

import { useAuth } from "@/components/auth-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { lovable } from "@/integrations/lovable";
import { supabase } from "@/integrations/supabase/client";
import heroImg from "@/assets/hero.jpg";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in or Join — DormBites" },
      {
        name: "description",
        content: "Sign in to DormBites or create an account with your display name.",
      },
      { property: "og:title", content: "Sign in or Join — DormBites" },
      {
        property: "og:description",
        content: "Sign in to DormBites or create an account with your display name.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AuthPage,
});

const signInSchema = z.object({
  email: z.string().trim().email("Enter a valid email address.").max(255, "Email is too long."),
  password: z.string().min(8, "Password must be at least 8 characters.").max(72, "Password is too long."),
});

const signUpSchema = signInSchema.extend({
  displayName: z.string().trim().min(1, "Enter a display name.").max(60, "Display name must be 60 characters or fewer."),
});

function friendlyError(message: string) {
  if (message.toLowerCase().includes("invalid login credentials")) {
    return "That email and password don't match. Please check them and try again.";
  }
  if (message.toLowerCase().includes("already registered")) {
    return "An account with this email already exists. Try signing in instead.";
  }
  return message;
}

function AuthPage() {
  const navigate = useNavigate();
  const { user, isReady } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ kind: "error" | "success"; text: string } | null>(null);

  useEffect(() => {
    if (isReady && user) void navigate({ to: "/", replace: true });
  }, [isReady, navigate, user]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(null);
    const parsed = mode === "signup"
      ? signUpSchema.safeParse({ email, password, displayName })
      : signInSchema.safeParse({ email, password });

    if (!parsed.success) {
      setMessage({ kind: "error", text: parsed.error.issues[0]?.message ?? "Check your details and try again." });
      return;
    }

    setBusy(true);
    try {
      if (mode === "signup") {
        const data = parsed.data;
        const { data: result, error } = await supabase.auth.signUp({
          email: data.email,
          password: data.password,
          options: {
            emailRedirectTo: window.location.origin,
            data: { display_name: "displayName" in data ? data.displayName : "" },
          },
        });
        if (error) throw error;
        if (!result.session) {
          setMessage({
            kind: "success",
            text: "Check your email for a confirmation link before signing in.",
          });
          return;
        }
      } else {
        const data = parsed.data;
        const { error } = await supabase.auth.signInWithPassword({
          email: data.email,
          password: data.password,
        });
        if (error) throw error;
      }
      await navigate({ to: "/", replace: true });
    } catch (error) {
      const description = error instanceof Error ? friendlyError(error.message) : "Please try again.";
      setMessage({ kind: "error", text: description });
    } finally {
      setBusy(false);
    }
  };

  const handleSocialSignIn = async (provider: "google" | "lovable") => {
    setBusy(true);
    setMessage(null);
    try {
      const result = await lovable.auth.signInWithOAuth(provider, {
        redirect_uri: window.location.origin,
      });
      if (result.error) throw result.error;
      if (result.redirected) return;
      await navigate({ to: "/", replace: true });
    } catch (error) {
      const description = error instanceof Error ? friendlyError(error.message) : "Please try again.";
      setMessage({ kind: "error", text: description });
      setBusy(false);
    }
  };

  const isSigningUp = mode === "signup";

  return (
    <main className="min-h-screen bg-background lg:grid lg:grid-cols-[0.95fr_1.05fr]">
      <aside className="relative isolate flex min-h-52 flex-col justify-between overflow-hidden border-b border-border p-6 sm:p-9 lg:min-h-screen lg:border-b-0 lg:border-r lg:p-12">
        <img
          src={heroImg}
          alt="Fresh ingredients ready for a quick meal"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-background/75" />
        <Link to="/" className="inline-flex w-fit items-center gap-2 text-sm font-medium text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to recipes
        </Link>
        <div className="mt-12 max-w-lg lg:mb-16 lg:mt-0">
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
            <ChefHat className="h-5 w-5" /> DormBites
          </Link>
          <h1 className="mt-6 text-4xl font-bold text-foreground sm:text-5xl">Make something with what’s on hand.</h1>
          <p className="mt-4 max-w-md text-base text-muted-foreground">
            Good food starts with what you already have.
          </p>
        </div>
      </aside>

      <section className="flex items-center justify-center px-6 py-12 sm:px-10 lg:px-16">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
              <ChefHat className="h-5 w-5" /> DormBites
            </Link>
          </div>
          <p className="text-sm font-medium text-primary">Your kitchen, your way</p>
          <h2 className="mt-2 text-3xl font-bold text-foreground">
            {isSigningUp ? "Create your account" : "Welcome back"}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {isSigningUp ? "Save a name to use with your account." : "Sign in to your DormBites account."}
          </p>

          <form className="mt-8 space-y-4" onSubmit={(event) => void handleSubmit(event)} noValidate>
            {isSigningUp && (
              <div className="space-y-2">
                <Label htmlFor="display-name">Display name</Label>
                <Input
                  id="display-name"
                  name="displayName"
                  autoComplete="name"
                  maxLength={60}
                  value={displayName}
                  onChange={(event) => setDisplayName(event.target.value)}
                  placeholder="How should we call you?"
                  disabled={busy}
                />
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={255}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                disabled={busy}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete={isSigningUp ? "new-password" : "current-password"}
                minLength={8}
                maxLength={72}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="At least 8 characters"
                disabled={busy}
                required
              />
            </div>

            {message && (
              <p
                role={message.kind === "error" ? "alert" : "status"}
                className={`text-sm ${message.kind === "error" ? "text-destructive" : "text-primary"}`}
              >
                {message.text}
              </p>
            )}

            <Button type="submit" className="h-11 w-full" disabled={busy}>
              {busy ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
              {isSigningUp ? "Create account" : "Sign in"}
            </Button>
          </form>

          <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="h-px flex-1 bg-border" />
            <span>or continue with</span>
            <span className="h-px flex-1 bg-border" />
          </div>

          <div className="grid gap-3">
            <Button
              type="button"
              variant="outline"
              className="h-11 w-full border-[#8E918F] bg-[#131314] text-[#E3E3E3] hover:bg-[#242427] hover:text-[#E3E3E3]"
              onClick={() => void handleSocialSignIn("google")}
              disabled={busy}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px]">
                <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
                <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
                <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
                <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
              </svg>
              Continue with Google
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-11 w-full"
              onClick={() => void handleSocialSignIn("lovable")}
              disabled={busy}
            >
              <LovableMark className="h-[18px] w-[18px]" />
              Continue with Lovable
            </Button>
          </div>

          <p className="mt-7 text-center text-sm text-muted-foreground">
            {isSigningUp ? "Already have an account?" : "New to DormBites?"}{" "}
            <button
              type="button"
              className="font-semibold text-primary underline-offset-4 hover:underline"
              onClick={() => {
                setMode(isSigningUp ? "signin" : "signup");
                setMessage(null);
              }}
            >
              {isSigningUp ? "Sign in" : "Create an account"}
            </button>
          </p>
        </div>
      </section>
    </main>
  );
}