import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { appName, gitConfig } from "./shared";
import { CodebergIcon } from "@/components/icons/codeberg";
import { i18n } from "@/lib/i18n";
import { defineI18nUI } from "fumadocs-ui/i18n";
import { ThemeSwitch } from "fumadocs-ui/layouts/shared/slots/theme-switch";
import { LanguageSelect } from "fumadocs-ui/layouts/shared/slots/language-select";
import { Languages } from "lucide-react";
import type { ThemeSwitchProps } from "fumadocs-ui/layouts/shared/slots/theme-switch";

export const i18nUI = defineI18nUI(i18n, {
  en: {
    displayName: "English",
    search: "Search docs",
    searchNoResult: "No results found",
    toc: "On this page",
    tocNoHeadings: "No headings",
    lastUpdate: "Last updated on",
    chooseLanguage: "Choose a language",
    nextPage: "Next page",
    previousPage: "Previous page",
    chooseTheme: "Theme",
    editOnGithub: "Edit on GitHub",
  },
  de: {
    displayName: "Deutsch",
    search: "Suche",
    searchNoResult: "Keine Ergebnisse gefunden",
    toc: "Auf dieser Seite",
    tocNoHeadings: "Keine Überschriften",
    lastUpdate: "Zuletzt aktualisiert am",
    chooseLanguage: "Sprache wählen",
    nextPage: "Nächste Seite",
    previousPage: "Vorherige Seite",
    chooseTheme: "Design",
    editOnGithub: "Auf GitHub bearbeiten",
  },
});

function LangThemeSwitch({ className, ...props }: ThemeSwitchProps) {
  return (
    <div className={`flex items-center gap-1 ${className ?? ""}`}>
      <LanguageSelect>
        <Languages className="size-4.5" />
      </LanguageSelect>
      <ThemeSwitch {...props} />
    </div>
  );
}

export function baseOptions(locale?: string): BaseLayoutProps {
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
    slots: {
      languageSelect: false,
      themeSwitch: LangThemeSwitch,
    },
  };
}
