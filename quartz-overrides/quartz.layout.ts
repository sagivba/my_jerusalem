import { h } from "preact"
import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import type { QuartzComponent } from "./quartz/components/types"
import { AtlasPageHeading, AtlasPlaceAccessNotice, AtlasRouteAccessNotice, AtlasRouteSummary, AtlasRouteTitle, isAtlasRoute } from "./quartz/components/atlasPages"
import CityMap from "./quartz/components/CityMap"
import { jerusalemMap } from "./quartz/components/jerusalemMap"
import siteConfig from "./site.config.json"

const travelExplorer = Component.Explorer({
  title: siteConfig.explorerTitle,
  // Quartz serializes these callbacks for the browser, so they cannot close over local variables.
  filterFn: (node) => !["tags", "Templates", "assets"].includes(node.slugSegment),
  // Sort by the original names before applying the Hebrew display labels.
  order: ["filter", "sort", "map"],
  mapFn: (node) => {
    if (!node.isFolder) return
    const labels: Record<string, string> = {
      "00-Index/index": "מדריכי האתר",
      "01-Destination/index": "אתרים ומקומות",
      "02-Day-Trips/index": "טיולי יום מחוץ לעיר",
      "60-Nature/index": "טבע ונוף",
      "70-People/index": "אישים ודמויות",
      "80-Routes/index": "סיורי הליכה ומדריכי ביקור",
    }
    const label = labels[node.slug]
    if (label) node.displayName = label
  },
})

const breadcrumbs = Component.Breadcrumbs({
  rootName: "בית",
  spacerSymbol: "‹",
  folderLabels: {
    "00-Index": "מדורים",
    "01-Destination": "מקומות",
    "80-Routes": "סיורים ומדריכי ביקור",
    "60-Nature": "טבע",
    "60-Nature/Birds": "ציפורים",
    "60-Nature/Mammals": "יונקים ובעלי חיים נוספים",
    "60-Nature/Plants": "צמחייה",
    "60-Nature/Reptiles": "זוחלים",
    tags: "תגיות",
  },
})

const ArticleTitle = Component.ArticleTitle()
const ContentTitle: QuartzComponent = (props) =>
  isAtlasRoute(props.fileData) ? h(AtlasRouteTitle, props) : h(ArticleTitle, props)
Object.assign(ContentTitle, ArticleTitle)

const TableOfContents = Component.TableOfContents()
const RouteTableOfContents: QuartzComponent = ({ fileData, ...props }) => {
  if (!isAtlasRoute(fileData) || !fileData.toc?.length) return null
  return h("div", { class: "atlas-route-toc" }, h(TableOfContents, { fileData, ...props }))
}
const ArticleTableOfContents: QuartzComponent = (props) =>
  isAtlasRoute(props.fileData) ? null : h(TableOfContents, props)

Object.assign(RouteTableOfContents, TableOfContents)
Object.assign(ArticleTableOfContents, TableOfContents)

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
    ContentTitle,
    AtlasRouteAccessNotice,
    AtlasPlaceAccessNotice,
    AtlasRouteSummary,
    Component.VisitStatus(),
    Component.ContentMeta({ showComma: false }),
    Component.TagList(),
    RouteTableOfContents,
    Component.RouteMap(),
    CityMap(jerusalemMap),
  ],
  left: [travelExplorer],
  right: [
    Component.DesktopOnly(ArticleTableOfContents),
    Component.Graph(),
    Component.Backlinks(),
  ],
}

export const defaultListPageLayout: PageLayout = {
  beforeBody: [breadcrumbs, Component.ArticleTitle(), Component.ContentMeta({ showComma: false })],
  left: [travelExplorer],
  right: [],
}
