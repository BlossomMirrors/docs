import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { appName, gitConfig } from "./shared";
import { CodebergIcon } from "@/components/icons/codeberg";

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: appName,
    },
    links: [
      {
        type: "icon",
        url: `https://codeberg.org/${gitConfig.user}/${gitConfig.repo}`,
        text: "Codeberg",
        label: "Codeberg",
        icon: <CodebergIcon />,
        external: true,
      },
    ],
  };
}
