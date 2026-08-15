import { Link } from "wouter";
import { ArrowRight, BarChart3, CheckCircle2, Landmark, LockKeyhole, Sparkles, WalletCards } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/_core/hooks/useAuth";

const features = [
  { icon: WalletCards, number: "01", title: "Track", description: "Bring accounts and transactions into one considered workspace when those tools are ready." },
  { icon: BarChart3, number: "02", title: "Understand", description: "Turn everyday activity into a clear picture of where your money is going." },
  { icon: Sparkles, number: "03", title: "Decide", description: "Build better financial habits with context that stays grounded in your real life." },
];

export default function Home() {
  const { isAuthenticated } = useAuth();
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <header className="container flex h-20 items-center justify-between">
        <BrandMark />
        <nav className="flex items-center gap-2" aria-label="Main navigation">
          <Button asChild variant="ghost" className="hidden sm:inline-flex"><Link href={isAuthenticated ? "/dashboard" : "/login"}>{isAuthenticated ? "Dashboard" : "Log in"}</Link></Button>
          <Button asChild className="rounded-xl"><Link href={isAuthenticated ? "/dashboard" : "/signup"}>{isAuthenticated ? "Open workspace" : "Get started"}<ArrowRight className="size-4" /></Link></Button>
        </nav>
      </header>

      <section className="container relative grid items-center gap-12 pb-20 pt-16 sm:pb-28 sm:pt-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="absolute -left-24 top-8 -z-0 size-72 rounded-full bg-primary/[0.07] blur-3xl" />
        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground"><LockKeyhole className="size-3.5 text-primary" />Private by design</span>
          <h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-[0.99] tracking-[-0.06em] sm:text-6xl lg:text-7xl">Understand your money.<br /><span className="text-primary">Build better habits.</span></h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">FinTrack AI is a calm, secure financial workspace for seeing the bigger picture and making more deliberate decisions. Start with an account foundation today.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row"><Button asChild size="lg" className="h-12 rounded-xl px-5"><Link href={isAuthenticated ? "/dashboard" : "/signup"}>{isAuthenticated ? "Go to dashboard" : "Get started"}<ArrowRight className="size-4" /></Link></Button><Button asChild size="lg" variant="outline" className="h-12 rounded-xl border-border bg-card px-5"><Link href="/login">Sign in</Link></Button></div>
          <div className="mt-8 flex items-center gap-2 text-xs text-muted-foreground"><CheckCircle2 className="size-4 text-primary" />No financial data is created until you add it.</div>
        </div>
        <div className="relative mx-auto w-full max-w-lg rounded-[1.6rem] border border-border bg-card p-4 shadow-2xl shadow-black/20 sm:p-5">
          <div className="flex items-center justify-between border-b border-border/80 pb-4"><div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground"><Landmark className="size-5" /></span><div><p className="text-sm font-semibold">Your money, in focus</p><p className="text-xs text-muted-foreground">Financial overview</p></div></div><span className="rounded-full border border-border bg-secondary px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">Foundation</span></div>
          <div className="mt-4 grid grid-cols-2 gap-3">{["Total balance", "Monthly income", "Monthly expenses", "Monthly savings"].map(label => <div key={label} className="rounded-xl border border-border bg-secondary/40 p-4"><p className="text-xs text-muted-foreground">{label}</p><div className="mt-5 h-px w-full bg-border" /><p className="mt-3 text-xs text-muted-foreground">No data yet</p></div>)}</div>
          <div className="mt-3 rounded-xl border border-dashed border-border bg-secondary/30 p-5"><div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-lg bg-background text-primary"><BarChart3 className="size-4" /></span><p className="text-sm text-muted-foreground">Your spending overview will appear here.</p></div></div>
        </div>
      </section>

      <section className="border-y border-border/80 bg-card/50 py-16 sm:py-20"><div className="container"><div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">A deliberate starting point</p><h2 className="mt-3 text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">The foundation for clearer decisions.</h2></div><p className="max-w-sm text-sm leading-6 text-muted-foreground">Start private, stay organised, and expand only when the financial features you need are ready.</p></div><div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">{features.map(feature => <article key={feature.title} className="bg-card p-6 sm:p-7"><div className="flex items-center justify-between"><span className="grid size-10 place-items-center rounded-xl border border-border bg-secondary text-primary"><feature.icon className="size-5" /></span><span className="text-xs font-medium text-muted-foreground">{feature.number}</span></div><h3 className="mt-8 text-xl font-semibold tracking-[-0.03em]">{feature.title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{feature.description}</p></article>)}</div></div></section>
      <footer className="container flex flex-col gap-3 py-7 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between"><BrandMark className="opacity-80" /><p>© {new Date().getFullYear()} FinTrack AI. Built for thoughtful financial foundations.</p></footer>
    </main>
  );
}
