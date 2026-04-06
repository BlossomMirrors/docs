"use client";
import { useState } from "react";

export function ProtonDBSearch({ placeholder = "Search a game on ProtonDB..." }: { placeholder?: string }) {
  const [query, setQuery] = useState("");

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    window.open(
      `https://www.protondb.com/search?q=${encodeURIComponent(trimmed)}`,
      "_blank",
      "noopener noreferrer",
    );
  }

  return (
    <form onSubmit={handleSearch} className="flex gap-2 my-4 not-prose">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className="flex-1 rounded-lg border border-fd-border bg-fd-background px-3 py-2 text-sm text-fd-foreground placeholder:text-fd-muted-foreground focus:outline-none focus:ring-2 focus:ring-fd-primary"
      />
      <button
        type="submit"
        className="rounded-lg bg-fd-primary px-4 py-2 text-sm font-medium text-fd-primary-foreground transition-colors hover:bg-fd-primary/90"
      >
        Search
      </button>
    </form>
  );
}
