"use client";
import { useMemo } from "react";
import { usePathname } from "fumadocs-core/framework";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "fumadocs-ui/components/ui/popover";
import { buttonVariants } from "fumadocs-ui/components/ui/button";
import { cn } from "@/lib/cn";
import { ChevronDown, ExternalLink, Text } from "lucide-react";
import { CodebergIcon } from "@/components/icons/codeberg";

interface ViewOptionsProps {
  markdownUrl?: string;
  codebergUrl?: string;
  className?: string;
}

export function ViewOptionsPopover({
  markdownUrl,
  codebergUrl,
  className,
}: ViewOptionsProps) {
  const pathname = usePathname();

  const items = useMemo(() => {
    const pageUrl =
      typeof window === "undefined"
        ? pathname
        : new URL(pathname, window.location.origin).toString();

    return [
      codebergUrl && {
        title: "Open in Codeberg",
        href: codebergUrl,
        icon: <CodebergIcon />,
      },
      markdownUrl && {
        title: "View as Markdown",
        href: markdownUrl,
        icon: <Text className="size-4" />,
      },
    ].filter(Boolean) as {
      title: string;
      href: string;
      icon: React.ReactNode;
    }[];
  }, [codebergUrl, markdownUrl, pathname]);

  if (items.length === 0) return null;

  return (
    <Popover>
      <PopoverTrigger
        className={cn(
          buttonVariants({ color: "secondary", size: "sm" }),
          "gap-2 data-[state=open]:bg-fd-accent data-[state=open]:text-fd-accent-foreground",
          className,
        )}
      >
        Open
        <ChevronDown className="size-3.5 text-fd-muted-foreground" />
      </PopoverTrigger>
      <PopoverContent className="flex flex-col">
        {items.map((item) => (
          <a
            key={item.href}
            href={item.href}
            rel="noreferrer noopener"
            target="_blank"
            className="inline-flex items-center gap-2 rounded-lg p-2 text-sm hover:bg-fd-accent hover:text-fd-accent-foreground [&_svg]:size-4"
          >
            {item.icon}
            {item.title}
            <ExternalLink className="ms-auto size-3.5 text-fd-muted-foreground" />
          </a>
        ))}
      </PopoverContent>
    </Popover>
  );
}
