import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import { AtlasPageHeading, AtlasRouteSummary } from "./quartz/components/atlasPages"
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
  header: [Component.PrimaryNavigation(), Component.Search(), Component.Darkmode()],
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
    AtlasPageHeading,
    Component.ArticleTitle(),
    AtlasRouteSummary,
    Component.VisitStatus(),
    Component.ContentMeta({ showComma: false }),
    Component.TagList(),
    Component.RouteMap(),
  ],
  left: [travelExplorer],
  right: [
    Component.DesktopOnly(Component.TableOfContents()),
    Component.Graph(),
    Component.Backlinks(),
  ],
}

export const defaultListPageLayout: PageLayout = {
  beforeBody: [breadcrumbs, Component.ArticleTitle(), Component.ContentMeta({ showComma: false })],
  left: [travelExplorer],
  right: [],
}
