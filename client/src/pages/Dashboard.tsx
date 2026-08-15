import { useMemo } from "react";
import { ChartNoAxesCombined, CircleDollarSign, Landmark, ReceiptText, Sparkles, WalletCards } from "lucide-react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { EmptyPanel } from "@/components/dashboard/EmptyPanel";
import { SummaryCard } from "@/components/dashboard/SummaryCard";
import { Skeleton } from "@/components/ui/skeleton";
import { trpc } from "@/lib/trpc";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export default function Dashboard() {
  const profileQuery = trpc.profile.me.useQuery();
  const firstName = useMemo(() => profileQuery.data?.fullName.split(" ")[0] ?? "there", [profileQuery.data?.fullName]);

  return (
    <DashboardLayout title="Overview" profile={profileQuery.data}>
      <div className="mx-auto max-w-7xl">
        <section className="border-b border-border/80 pb-7 pt-1 sm:pb-9">
          {profileQuery.isLoading ? <Skeleton className="h-8 w-52" /> : <h1 className="text-2xl font-semibold tracking-[-0.04em] sm:text-[1.75rem]">{getGreeting()}, {firstName}.</h1>}
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">Here’s your financial overview. Add accounts and transactions in the next product phase to bring this workspace to life.</p>
        </section>

        <section className="grid gap-3 py-6 sm:grid-cols-2 xl:grid-cols-4">
          <SummaryCard icon={WalletCards} label="Total balance" emptyLabel="Connect your finances to see your balance." />
          <SummaryCard icon={CircleDollarSign} label="Monthly income" emptyLabel="No income data yet." />
          <SummaryCard icon={ReceiptText} label="Monthly expenses" emptyLabel="No transactions yet." />
          <SummaryCard icon={Landmark} label="Monthly savings" emptyLabel="Savings will appear once activity is added." />
        </section>

        <section className="grid gap-4 xl:grid-cols-[1.25fr_0.75fr]">
          <EmptyPanel title="Spending overview" description="Your spending patterns will appear here once transactions are available." icon={ChartNoAxesCombined} />
          <EmptyPanel title="Budget progress" description="Budget tracking will be ready when you create your first plan." icon={Sparkles} />
        </section>
        <section className="mt-4 pb-8">
          <EmptyPanel title="Recent transactions" description="Your latest activity will appear here after transactions have been added." icon={ReceiptText} />
        </section>
      </div>
    </DashboardLayout>
  );
}
