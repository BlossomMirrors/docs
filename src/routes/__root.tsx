import {
  createRootRoute,
  HeadContent,
  Link,
  Outlet,
  Scripts,
  useParams,
} from "@tanstack/react-router";
import * as React from "react";
import appCss from "@/styles/app.css?url";
import { RootProvider } from "fumadocs-ui/provider/tanstack";
import SearchDialog from "@/components/search";
import { i18nUI } from "@/lib/layout.shared";

function DocsLink({ href, ...props }: React.ComponentProps<"a">) {
  if (href && (href.startsWith("./") || href.startsWith("../"))) {
    return <a href={href} {...props} />;
  }
  return <Link to={href as string} {...(props as object)} />;
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: "BlossomOS Help Center",
      },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
  }),
  component: RootComponent,
});

function RootComponent() {
  const { lang } = useParams({ strict: false });

  return (
    <html suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="flex flex-col min-h-screen">
        <RootProvider
          components={{ Link: DocsLink }}
          i18n={i18nUI.provider(lang)}
          search={{
            SearchDialog,
            hotKey: [
              { key: (e) => e.ctrlKey, display: "Ctrl" },
              { key: "k", display: "K" },
            ],
          }}
        >
          <Outlet />
        </RootProvider>
        <Scripts />
      </body>
    </html>
  );
}
