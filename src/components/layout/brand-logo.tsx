import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  href?: string;
  className?: string;
  subtitle?: string;
}

export function BrandLogo({
  href = "/",
  className,
  subtitle,
}: BrandLogoProps) {
  return (
    <Link
      href={href}
      className={cn("inline-flex items-center gap-2.5 group", className)}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs transition-transform group-hover:scale-105">
        <GraduationCap className="h-5 w-5" />
      </span>
      <span className="flex flex-col">
        <span className="text-base font-semibold tracking-tight text-foreground leading-none">
          PrepPulse
        </span>
        {subtitle ? (
          <span className="mt-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground leading-none">
            {subtitle}
          </span>
        ) : null}
      </span>
    </Link>
  );
}
