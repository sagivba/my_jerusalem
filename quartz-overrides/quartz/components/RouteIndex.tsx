import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { resolveRelative } from "../util/path"

import { noteTitle, publicAtlas, routeIsPreview, routeStopCount } from "./atlasData"

const RouteIndex: QuartzComponent = ({ fileData, allFiles }: QuartzComponentProps) => {
  const slug = fileData.slug
  if (slug !== "00-Index/Routes") return null

  const { routes } = publicAtlas(allFiles)

  return (
    <ol class="route-index">
      {routes.map((file) => {
        const stops = routeStopCount(file)
        const preview = routeIsPreview(file)
        const summary = file.frontmatter?.route_summary
        const paragraphs = typeof summary === "string" ? summary.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean) : []
        return (
          <li>
            <a href={resolveRelative(slug, file.slug)} class="internal">
              {noteTitle(file)}
            </a>
            {paragraphs.length > 0 && <div class="route-index-summary">{paragraphs.map((paragraph) => <p>{paragraph}</p>)}</div>}
            <span class="atlas-route-row-meta">
              {preview && <strong>גרסה מוקדמת</strong>}
              {stops !== undefined && <span><bdi>{stops}</bdi> תחנות</span>}
            </span>
          </li>
        )
      })}
    </ol>
  )
}

export default (() => RouteIndex) satisfies QuartzComponentConstructor
