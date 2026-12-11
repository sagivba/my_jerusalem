import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { resolveRelative } from "../util/path"
import { VisitGuideIcon } from "./atlasPages"

import { noteTitle, publicAtlas, routeIsPreview, routeStopCount } from "./atlasData"

const RouteIndex: QuartzComponent = ({ fileData, allFiles }: QuartzComponentProps) => {
  const slug = fileData.slug
  if (slug !== "00-Index/Routes") return null

  const { routes } = publicAtlas(allFiles)

  return (
    <ol class="route-index">
      {routes.map((file) => {
        const stops = routeStopCount(file)
        const visitGuide = Boolean(file.frontmatter?.visit_map)
        const preview = !visitGuide && routeIsPreview(file)
        const description = visitGuide ? "תיאור הביקור" : "תיאור המסלול"
        const summary = file.frontmatter?.route_summary
        const paragraphs = typeof summary === "string"
          ? summary.split(/\n\s*\n/).map((paragraph) => paragraph.trim()).filter(Boolean)
          : []
        const title = noteTitle(file)
        return (
          <li>
            <a href={resolveRelative(slug, file.slug)} class="internal">
              {title}
              {visitGuide && <span role="img" aria-label="ללא מסלול הליכה" title="ללא מסלול הליכה"><VisitGuideIcon /></span>}
              {!visitGuide && typeof file.frontmatter?.route_access_notice === "string" && file.frontmatter.route_access_notice.trim() !== "" && (
                <span class="atlas-route-access-icon" role="img"
                  aria-label="בדיקת גישה לפני היציאה" title="בדיקת גישה לפני היציאה">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"
                    stroke-linecap="round" aria-hidden="true" focusable="false">
                    <circle cx="12" cy="12" r="9.5" />
                    <path d="M12 7.5v5.25m0 3.3h.01" />
                  </svg>
                </span>
              )}
            </a>
            <div>
              <span class="atlas-route-row-meta">
                {visitGuide && <strong>מדריך ביקור</strong>}
                {preview && <strong>גרסה מוקדמת</strong>}
                {stops !== undefined && <span><bdi>{stops}</bdi> תחנות</span>}
              </span>
              {paragraphs.length > 0 && (
                <details class="route-index-details">
                  <summary aria-label={`${description} — ${title}`}>{description}</summary>
                  <div class="route-index-summary">
                    {paragraphs.map((paragraph) => <p>{paragraph}</p>)}
                  </div>
                </details>
              )}
            </div>
          </li>
        )
      })}
    </ol>
  )
}

export default (() => RouteIndex) satisfies QuartzComponentConstructor
