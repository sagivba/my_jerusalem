import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { resolveRelative } from "../util/path"
import { RouteAccessIcon, VisitGuideIcon } from "./atlasPages"

import { hasRouteAccessNotice, isWalkingTour, noteTitle, publicAtlas, routeStopCount } from "./atlasData"

const RouteIndex: QuartzComponent = ({ fileData, allFiles }: QuartzComponentProps) => {
  const slug = fileData.slug
  if (slug !== "00-Index/Routes" && slug !== "80-Routes/index") return null

  const { walkingTours, visitGuides } = publicAtlas(allFiles)

  const featured = [...walkingTours, ...visitGuides].filter((file) => file.frontmatter?.tags?.includes("route-featured")).reverse()

  const renderList = (routes: typeof walkingTours, visitGuide: boolean) => (
    <ol class="route-index">
      {routes.map((file) => {
        const stops = routeStopCount(file)
        const description = visitGuide ? "תיאור הביקור" : "תיאור המסלול"
        const summary = file.frontmatter?.route_summary
        const paragraphs = typeof summary === "string"
          ? summary.split(/\n\s*\n/).map((paragraph) => paragraph.trim()).filter(Boolean)
          : []
        const title = noteTitle(file)
        return (
          <li>
            <a href={resolveRelative(slug, file.slug)} class="internal">
              {visitGuide && <span role="img" aria-label="ללא מסלול הליכה מאומת" title="ללא מסלול הליכה מאומת"><VisitGuideIcon /></span>}
              {!visitGuide && hasRouteAccessNotice(file) && <RouteAccessIcon />}
              <span>{title}</span>
            </a>
            <div>
              <span class="atlas-route-row-meta">
                {visitGuide && <strong>מדריך ביקור</strong>}
                {!visitGuide && stops !== undefined && <span><bdi>{stops}</bdi> תחנות</span>}
              </span>
              {paragraphs.length > 0 && (
                <details class="route-index-details">
                  <summary aria-label={`${description} - ${title}`}>{description}</summary>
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
  return (
    <>
      {featured.length > 0 && (
        <section aria-labelledby="featured-routes">
          <h2 id="featured-routes">מסלולים חדשים</h2>
          <ul class="route-index">
            {featured.map((file) => (
              <li>
                <a href={resolveRelative(slug, file.slug)} class="internal">{noteTitle(file)}</a>
                <div class="atlas-route-row-meta"><strong>{file.frontmatter?.visit_status === "visited" ? "בוצע בשטח" : "מתוכנן לבדיקה בשטח"}</strong><span> · {isWalkingTour(file) ? "תוואי מאומת" : file.frontmatter?.tags?.includes("route-reconstructed") ? "תוואי משוחזר בקירוב" : "תוואי טרם אומת"}</span></div>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section aria-labelledby="walking-tours">
        <h2 id="walking-tours">סיורי הליכה</h2>
        <p>מסלולים רציפים ומאומתים לפי מצב האימות במאגר. יש לבדוק תנאי גישה לפני היציאה.</p>
        {renderList(walkingTours, false)}
      </section>
      <section aria-labelledby="visit-guides">
        <h2 id="visit-guides">מדריכי ביקור</h2>
        <p>מידע לביקור במקומות ובאתרים שעדיין אין עבורם מסלול הליכה רציף ומאומת.</p>
        {renderList(visitGuides, true)}
      </section>
    </>
  )
}

export default (() => RouteIndex) satisfies QuartzComponentConstructor
