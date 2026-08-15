import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Check, CircleUserRound, Loader2, LogOut, UserRound } from "lucide-react";
import { toast } from "sonner";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { supportedCurrencies, updateProfileInput, type UpdateProfileInput } from "../../../server/profileSchemas";

export default function Settings() {
  const { user, logout } = useAuth();
  const profileQuery = trpc.profile.me.useQuery();
  const utils = trpc.useUtils();
  const form = useForm<UpdateProfileInput>({
    resolver: zodResolver(updateProfileInput),
    defaultValues: { fullName: "", currency: "USD" },
  });

  useEffect(() => {
    if (profileQuery.data) {
      form.reset({ fullName: profileQuery.data.fullName, currency: profileQuery.data.currency });
    }
  }, [form, profileQuery.data]);

  const updateMutation = trpc.profile.update.useMutation({
    onSuccess: async () => {
      await utils.profile.me.invalidate();
      toast.success("Profile saved", { description: "Your preferences have been updated." });
    },
    onError: () => toast.error("Unable to save profile", { description: "Please check your connection and try again." }),
  });

  const onSubmit = (values: UpdateProfileInput) => updateMutation.mutate(values);
  const initial = profileQuery.data?.fullName?.slice(0, 1).toUpperCase() || user?.name?.slice(0, 1).toUpperCase() || "F";

  return (
    <DashboardLayout title="Settings" profile={profileQuery.data}>
      <div className="mx-auto max-w-3xl pb-8">
        <section className="border-b border-border/80 pb-7 pt-1 sm:pb-9">
          <h1 className="text-2xl font-semibold tracking-[-0.04em] sm:text-[1.75rem]">Account settings</h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">Manage the personal details and preferences used throughout your FinTrack workspace.</p>
        </section>

        {profileQuery.isLoading ? (
          <div className="mt-6 space-y-4"><Skeleton className="h-72 w-full" /><Skeleton className="h-40 w-full" /></div>
        ) : profileQuery.isError ? (
          <Card className="mt-6"><CardContent className="p-6"><p className="font-medium">We couldn’t load your settings.</p><p className="mt-2 text-sm text-muted-foreground">Try refreshing the page. If the issue persists, sign out and sign back in.</p></CardContent></Card>
        ) : (
          <form className="mt-6 space-y-4" onSubmit={form.handleSubmit(onSubmit)} noValidate>
            <Card>
              <CardHeader className="border-b border-border/80"><CardTitle className="text-base">Profile</CardTitle><CardDescription>Choose how your name appears in your workspace.</CardDescription></CardHeader>
              <CardContent className="space-y-6 p-5 sm:p-6">
                <div className="flex items-center gap-4">
                  <Avatar className="size-14 border border-border"><AvatarFallback className="bg-secondary text-base font-semibold text-primary">{initial}</AvatarFallback></Avatar>
                  <div><p className="text-sm font-medium">Avatar placeholder</p><p className="mt-1 text-xs leading-5 text-muted-foreground">Avatar uploads are not part of this foundation phase.</p></div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2"><Label htmlFor="fullName">Full name</Label><Input id="fullName" autoComplete="name" {...form.register("fullName")} aria-invalid={Boolean(form.formState.errors.fullName)} />{form.formState.errors.fullName && <p className="text-xs text-destructive">{form.formState.errors.fullName.message}</p>}</div>
                  <div className="space-y-2"><Label htmlFor="email">Email</Label><Input id="email" value={user?.email ?? "Not available"} disabled readOnly /><p className="text-xs leading-5 text-muted-foreground">Managed securely by your sign-in provider.</p></div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="border-b border-border/80"><CardTitle className="text-base">Preferences</CardTitle><CardDescription>Set the currency that future financial features will use.</CardDescription></CardHeader>
              <CardContent className="p-5 sm:p-6"><div className="max-w-sm space-y-2"><Label htmlFor="currency">Currency</Label><Select value={form.watch("currency")} onValueChange={(value) => form.setValue("currency", value as UpdateProfileInput["currency"], { shouldDirty: true, shouldValidate: true })}><SelectTrigger id="currency"><SelectValue placeholder="Select a currency" /></SelectTrigger><SelectContent>{supportedCurrencies.map(currency => <SelectItem key={currency} value={currency}>{currency}</SelectItem>)}</SelectContent></Select>{form.formState.errors.currency && <p className="text-xs text-destructive">{form.formState.errors.currency.message}</p>}</div></CardContent>
            </Card>

            <div className="flex flex-col-reverse justify-between gap-3 pt-2 sm:flex-row sm:items-center"><Button type="button" variant="ghost" className="justify-start text-destructive hover:bg-destructive/10 hover:text-destructive sm:justify-center" onClick={() => logout()}><LogOut className="size-4" />Sign out</Button><Button type="submit" className="min-w-32 disabled:opacity-45" disabled={!form.formState.isDirty || updateMutation.isPending}>{updateMutation.isPending ? <><Loader2 className="size-4 animate-spin" />Saving…</> : <><Check className="size-4" />Save changes</>}</Button></div>
          </form>
        )}
      </div>
    </DashboardLayout>
  );
}
