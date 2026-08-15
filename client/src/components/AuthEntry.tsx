import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, ArrowUpRight, ShieldCheck } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { Button } from "@/components/ui/button";
import { startLogin } from "@/const";
import { useAuth } from "@/_core/hooks/useAuth";

type AuthEntryProps = {
  mode: "login" | "signup";
};

export function AuthEntry({ mode }: AuthEntryProps) {
  const { isAuthenticated, loading } = useAuth();
  const [, setLocation] = useLocation();
  const isLogin = mode === "login";

  useEffect(() => {
    if (isAuthenticated) setLocation("/dashboard");
  }, [isAuthenticated, setLocation]);

  return (
    <main className="auth-grid relative min-h-screen overflow-hidden bg-background px-5 py-5 text-foreground sm:px-8 sm:py-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_88%_5%,oklch(0.31_0.06_198_/_0.24),transparent_28%),radial-gradient(circle_at_0%_92%,oklch(0.22_0.025_250_/_0.5),transparent_25%)]" />
      <div className="relative mx-auto grid min-h-[calc(100vh-2.5rem)] w-full max-w-6xl overflow-hidden rounded-[1.75rem] border border-border/90 bg-card shadow-2xl shadow-black/20 lg:grid-cols-[1.05fr_0.95fr]">
        <section className="hidden flex-col justify-between border-r border-border/80 bg-secondary/35 p-10 lg:flex">
          <BrandMark />
          <div>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground">
              <ShieldCheck className="size-3.5 text-primary" aria-hidden="true" />
              Privacy-first money management
            </span>
            <h1 className="max-w-md text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-foreground">
              The calm, clear place for your financial life.
            </h1>
            <p className="mt-5 max-w-sm text-sm leading-6 text-muted-foreground">
              Begin with a secure account foundation. Your financial data will remain empty until you choose to add it in a future phase.
            </p>
          </div>
          <p className="text-xs text-muted-foreground">FinTrack AI · Personal finance, thoughtfully designed</p>
        </section>

        <section className="flex min-h-full flex-col p-6 sm:p-10 lg:p-12">
          <div className="flex items-center justify-between lg:hidden">
            <BrandMark />
            <Button variant="ghost" size="icon" asChild aria-label="Back to home">
              <Link href="/"><ArrowLeft className="size-4" /></Link>
            </Button>
          </div>
          <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12 lg:py-0">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Secure access</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em]">
              {isLogin ? "Welcome back" : "Start your FinTrack account"}
            </h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              {isLogin
                ? "Sign in through your secure account provider to return to your private dashboard."
                : "Create your secure account through the sign-in provider, then set your name and currency preference in Settings."}
            </p>

            <div className="mt-8 rounded-2xl border border-border bg-background p-5">
              <div className="flex gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-secondary text-primary"><ShieldCheck className="size-4" /></span>
                <div>
                  <p className="text-sm font-medium">Platform-managed authentication</p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">Credentials and persistent sessions are handled securely by the authentication provider; FinTrack never stores a password.</p>
                </div>
              </div>
              <Button className="mt-5 h-11 w-full rounded-xl" onClick={() => startLogin()} disabled={loading}>
                {loading ? "Checking session…" : isLogin ? "Continue to sign in" : "Continue to create account"}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Button>
            </div>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              {isLogin ? "New to FinTrack?" : "Already have an account?"}{" "}
              <Link className="font-medium text-primary underline-offset-4 hover:underline" href={isLogin ? "/signup" : "/login"}>
                {isLogin ? "Create an account" : "Sign in"}
              </Link>
            </p>
          </div>
          <Link className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground lg:inline-flex lg:items-center lg:gap-2" href="/">
            <ArrowLeft className="size-4" /> Back to home
          </Link>
        </section>
      </div>
    </main>
  );
}
