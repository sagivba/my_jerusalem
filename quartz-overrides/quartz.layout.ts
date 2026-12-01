import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import siteConfig from "./site.config.json"

const travelExplorer = Component.Explorer({
  title: siteConfig.explorerTitle,
  // Quartz serializes this callback for the browser, so it cannot close over siteConfig.
  filterFn: (node) => !["tags", "Templates", "assets"].includes(node.slugSegment),
})

const breadcrumbs = Component.Breadcrumbs({
  rootName: "בית",
  spacerSymbol: "‹",
  folderLabels: {
    "00-Index": "מדורים",
    "01-Destination": "מקומות",
    "80-Routes": "מסלולי הליכה",
    "60-Nature": "טבע",
    "60-Nature/Birds": "ציפורים",
    "60-Nature/Mammals": "יונקים ובעלי חיים נוספים",
    "60-Nature/Plants": "צמחייה",
    "60-Nature/Reptiles": "זוחלים",
    tags: "תגיות",
  },
})

export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [Component.PrimaryNavigation()],
  afterBody: [],
  footer: Component.Footer({
    links: {
      Quartz: "https://quartz.jzhao.xyz/",
      GitHub: "https://github.com/jackyzha0/quartz",
    },
  }),
}

export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    breadcrumbs,
    Component.ArticleTitle(),
    Component.VisitStatus(),
    Component.ContentMeta({ separator: "·" }),
    Component.TagList(),
    Component.RouteIndex(),
    Component.RouteMap(),
  ],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        { Component: Component.Search(), grow: true },
        { Component: Component.Darkmode() },
      ],
    }),
    travelExplorer,
  ],
  right: [
    Component.Graph(),
    Component.DesktopOnly(Component.TableOfContents()),
    Component.Backlinks(),
  ],
}

export const defaultListPageLayout: PageLayout = {
  beforeBody: [breadcrumbs, Component.ArticleTitle(), Component.ContentMeta({ separator: "·" })],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        { Component: Component.Search(), grow: true },
        { Component: Component.Darkmode() },
      ],
    }),
    travelExplorer,
  ],
  right: [],
}
