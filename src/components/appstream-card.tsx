import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface AppstreamCardProps {
  id: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
}

export function AppstreamCard({ id, title, description, className }: AppstreamCardProps) {
  return (
    <a
      href={`appstream://${id}`}
      className={cn(
        "block rounded-xl border bg-fd-card p-4 text-fd-card-foreground no-underline transition-colors @max-lg:col-span-full hover:bg-fd-accent/80",
        className,
      )}
    >
      <p className="text-sm font-medium">{title}</p>
      {description && (
        <p className="text-sm text-fd-muted-foreground mt-1">{description}</p>
      )}
    </a>
  );
}
