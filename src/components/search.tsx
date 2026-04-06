"use client";
import {
  SearchDialog,
  SearchDialogClose,
  SearchDialogContent,
  SearchDialogFooter,
  SearchDialogHeader,
  SearchDialogIcon,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogOverlay,
  type SearchItemType,
  type SharedProps,
} from "fumadocs-ui/components/dialog/search";
import { useDocsSearch } from "fumadocs-core/search/client";
import { create } from "@orama/orama";
import { useI18n } from "fumadocs-ui/contexts/i18n";
import { useEffect, useMemo, useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "fumadocs-ui/components/ui/popover";
import { ChevronDown } from "lucide-react";
import { buttonVariants } from "fumadocs-ui/components/ui/button";
import { cn } from "@/lib/cn";
import { useRouterState } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { staticFunctionMiddleware } from "@tanstack/start-static-server-functions";
import { getDocSections, type DocSection } from "@/lib/source";

const loadSections = createServerFn({ method: "GET" })
  .inputValidator((locale: string) => locale)
  .middleware([staticFunctionMiddleware])
  .handler(({ data: locale }): DocSection[] => getDocSections(locale));

function initOrama(language: string) {
  return create({
    schema: { _: "string" },
    language,
  });
}

export default function DefaultSearchDialog({ open, onOpenChange }: SharedProps) {
  const { locale } = useI18n();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [sections, setSections] = useState<DocSection[]>([]);

  useEffect(() => {
    loadSections({ data: locale ?? "en" }).then(setSections).catch(() => {});
  }, [locale]);

  const defaultTag = useMemo(
    () =>
      sections.find((s) => pathname.startsWith(s.urlPrefix))?.urlPrefix,
    [sections, pathname],
  );

  const [activePrefix, setActivePrefix] = useState<string | undefined>(
    defaultTag,
  );
  const [popoverOpen, setPopoverOpen] = useState(false);

  // Re-apply section filter each time the dialog opens
  useEffect(() => {
    if (open) setActivePrefix(defaultTag);
  }, [open, defaultTag]);

  const oramaLanguage = locale === "de" ? "german" : "english";
  const { search, setSearch, query } = useDocsSearch({
    type: "static",
    initOrama: () => initOrama(oramaLanguage),
    locale,
  });

  const activeSection = sections.find((s) => s.urlPrefix === activePrefix);

  const filteredItems = useMemo<SearchItemType[] | null>(() => {
    if (!query.data || query.data === "empty") return null;
    if (!activePrefix) return query.data;
    return query.data.filter((item) => item.url.startsWith(activePrefix));
  }, [query.data, activePrefix]);

  return (
    <SearchDialog
      open={open}
      onOpenChange={onOpenChange}
      search={search}
      onSearchChange={setSearch}
      isLoading={query.isLoading}
    >
      <SearchDialogOverlay />
      <SearchDialogContent>
        <SearchDialogHeader>
          <SearchDialogIcon />
          <SearchDialogInput />
          <SearchDialogClose />
        </SearchDialogHeader>
        <SearchDialogList items={filteredItems} />
        <SearchDialogFooter className="flex flex-row items-center gap-2">
          <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
            <PopoverTrigger
              className={buttonVariants({
                size: "sm",
                color: "ghost",
                className: "-m-1.5 me-auto",
              })}
            >
              <span className="text-fd-muted-foreground/80 me-2">Filter</span>
              {activeSection?.name ?? "All"}
              <ChevronDown className="size-3.5 text-fd-muted-foreground" />
            </PopoverTrigger>
            <PopoverContent className="flex flex-col gap-1 p-1" align="start">
              <button
                onClick={() => {
                  setActivePrefix(undefined);
                  setPopoverOpen(false);
                }}
                className={cn(
                  "rounded-lg px-2 py-1.5 text-start",
                  activePrefix === undefined
                    ? "bg-fd-primary/10 text-fd-primary"
                    : "hover:bg-fd-accent hover:text-fd-accent-foreground",
                )}
              >
                <p className="mb-0.5 font-medium">All</p>
              </button>
              {sections.map((section) => (
                <button
                  key={section.urlPrefix}
                  onClick={() => {
                    setActivePrefix(section.urlPrefix);
                    setPopoverOpen(false);
                  }}
                  className={cn(
                    "rounded-lg px-2 py-1.5 text-start",
                    section.urlPrefix === activePrefix
                      ? "bg-fd-primary/10 text-fd-primary"
                      : "hover:bg-fd-accent hover:text-fd-accent-foreground",
                  )}
                >
                  <p className="mb-0.5 font-medium">{section.name}</p>
                </button>
              ))}
            </PopoverContent>
          </Popover>
        </SearchDialogFooter>
      </SearchDialogContent>
    </SearchDialog>
  );
}
