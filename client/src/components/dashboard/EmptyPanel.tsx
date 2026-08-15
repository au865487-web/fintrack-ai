import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type EmptyPanelProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  className?: string;
};

export function EmptyPanel({ title, description, icon: Icon, className }: EmptyPanelProps) {
  return (
    <Card className={className}>
      <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0 border-b border-border/80 px-5 py-4">
        <CardTitle className="text-sm font-semibold tracking-[-0.01em]">{title}</CardTitle>
        <ArrowUpRight className="size-4 text-muted-foreground" aria-hidden="true" />
      </CardHeader>
      <CardContent className="grid min-h-52 place-items-center px-5 py-7 text-center">
        <div className="max-w-[235px]">
          <span className="mx-auto grid size-10 place-items-center rounded-xl border border-border bg-secondary text-primary">
            <Icon className="size-[18px]" aria-hidden="true" />
          </span>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">{description}</p>
          <span className="mt-3 inline-block text-xs font-medium text-primary">Coming in a future update</span>
        </div>
      </CardContent>
    </Card>
  );
}
