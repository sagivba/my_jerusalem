import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"
import { EditorialContent, EditorialFolderContent } from "./quartz/components/EditorialContent"
import { HistoryTimeline } from "./quartz/plugins/emitters/historyTimeline"
import siteConfig from "./site.config.json"

const config: QuartzConfig = {
  configuration: {
    pageTitle: siteConfig.siteTitle,
    pageTitleSuffix: "",
    enableSPA: true,
    enablePopovers: true,
    analytics: {
      provider: "google",
      tagId: "G-XSL08JQMGB",
    },
    locale: "he-IL",
    baseUrl: process.env.QUARTZ_BASE_URL ?? siteConfig.baseUrl,
    ignorePatterns: ["private", "Templates", ".obsidian"],
    defaultDateType: "created",
    theme: {
      fontOrigin: "local",
      cdnCaching: false,
      typography: {
        header: "Arial",
        body: "Arial",
        code: "Arial",
      },
      colors: {
        lightMode: {
          light: "#F5F0E6",
          lightgray: "#E9E2D2",
          gray: "#B8B5A8",
          darkgray: "#242722",
          dark: "#242722",
          secondary: "#243D35",
          tertiary: "#954F3A",
          highlight: "rgba(81, 91, 81, 0.12)",
          textHighlight: "#fff23688",
        },
        darkMode: {
          light: "#181E1B",
          lightgray: "#29382F",
          gray: "#536459",
          darkgray: "#F5F0E6",
          dark: "#F5F0E6",
          secondary: "#BCD4C1",
          tertiary: "#E9A68F",
          highlight: "rgba(189, 200, 188, 0.15)",
          textHighlight: "#b3aa0288",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.SuppressDuplicateTitle(),
      Plugin.CreatedModifiedDate({ priority: ["frontmatter", "filesystem"] }),
      Plugin.SyntaxHighlighting({
        theme: { light: "github-light", dark: "github-dark" },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage({ pageBody: EditorialContent }),
      Plugin.FolderPage({ pageBody: EditorialFolderContent }),
      Plugin.TagPage(),
      Plugin.ContentIndex({ enableSiteMap: true, enableRSS: true }),
      Plugin.Assets(),
      HistoryTimeline(),
      Plugin.Static(),
      Plugin.NotFoundPage(),
    ],
  },
}

export default config
