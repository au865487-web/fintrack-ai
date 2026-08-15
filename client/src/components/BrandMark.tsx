import { Landmark } from "lucide-react";
import { cn } from "@/lib/utils";

export function BrandMark({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm shadow-primary/20">
        <Landmark className="size-[18px]" aria-hidden="true" />
      </span>
      {!compact && (
        <span className="text-[15px] font-semibold tracking-[-0.025em] text-foreground">
          FinTrack <span className="text-muted-foreground">AI</span>
        </span>
      )}
    </div>
  );
}
