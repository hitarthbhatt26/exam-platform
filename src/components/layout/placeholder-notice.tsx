import { Info } from "lucide-react";

interface PlaceholderNoticeProps {
  message?: string;
}

export function PlaceholderNotice({
  message = "Phase 1 UI Preview: Displaying temporary placeholder records. Live data and authentication will connect via Supabase in a later phase.",
}: PlaceholderNoticeProps) {
  return (
    <div className="mb-6 flex items-start gap-3 rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 text-xs text-muted-foreground">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
      <p className="leading-relaxed">{message}</p>
    </div>
  );
}
