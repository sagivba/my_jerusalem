import type { QuartzComponent } from "./types"
import { atlasSlugs, hasRouteAccessNotice, isWalkingTour, isVisitGuide, routeIsPreview, routeStopCount } from "./atlasData"
import type { QuartzPluginData } from "../plugins/vfile"
import type { FullSlug } from "../util/path"

const categorySlugs = new Set<FullSlug>([
  atlasSlugs.places, atlasSlugs.routes, atlasSlugs.architecture, atlasSlugs.nature,
])

export function isAtlasCategory(slug: FullSlug | undefined) {
  return slug !== undefined && categorySlugs.has(slug)
}

export const AtlasPageHeading: QuartzComponent = ({ fileData }) => {
  const slug = fileData.slug
  if (!slug || slug === atlasSlugs.home) return null
  const section = slug.split("/")[0]
  const themes: Record<string, string> = {
    "01-Destination": fileData.frontmatter?.type === "place" ? "מקומות ושכונות" : "היסטוריה ואדריכלות",
    "02-Day-Trips": "סביב ירושלים",
    "60-Nature": "טבע בירושלים",
    "70-People": "אנשים בירושלים",
    "80-Routes": "סיור הליכה",
  }
  const label = isVisitGuide(fileData)
    ? "מדריך ביקור"
    : isAtlasCategory(slug) || slug === atlasSlugs.knowledge ? "מפת הידע" : themes[section]
  return label ? <p class="atlas-page-kicker">{label}</p> : null
}

export function isAtlasRoute(fileData: QuartzPluginData) {
  return fileData.slug?.startsWith("80-Routes/") === true && fileData.frontmatter?.type === "route"
}

export const AtlasPlaceAccessNotice: QuartzComponent = ({ fileData }) => {
  const note = fileData.frontmatter?.place_access_notice
  if (fileData.frontmatter?.type !== "place" || typeof note !== "string" || !note.trim()) return null

  return (
    <aside class="atlas-route-access-notice" aria-labelledby="place-access-title">
      <strong id="place-access-title">בדיקת גישה לפני היציאה</strong>
      <p>{note}{" "}
        <a href="https://www.gov.il/he/service/protests_and_marches">הודעות משטרת ישראל</a>
      </p>
    </aside>
  )
}

export function VisitGuideIcon() {
  return (
    <svg class="atlas-visit-guide-icon" viewBox="0 0 24 24" width="20" height="20"
      fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
      <circle cx="5.5" cy="17.5" r="2.5" />
      <circle cx="18.5" cy="6.5" r="2.5" />
      <path d="M8 17.5h6a3 3 0 0 0 0-6h-2a2.5 2.5 0 0 1 0-5h4M3 3l18 18" />
    </svg>
  )
}

export function RouteAccessIcon() {
  return (
    <span class="atlas-route-access-icon" role="img"
      aria-label="בדיקת גישה לפני היציאה" title="בדיקת גישה לפני היציאה">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"
        stroke-linecap="round" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="9.5" />
        <path d="M12 7.5v5.25m0 3.3h.01" />
      </svg>
    </span>
  )
}

export const AtlasRouteTitle: QuartzComponent = ({ fileData }) => {
  if (!isAtlasRoute(fileData)) return null
  return (
    <h1 class="article-title atlas-route-title" dir="rtl">
      {isWalkingTour(fileData) && hasRouteAccessNotice(fileData) && <RouteAccessIcon />}
      <span>{fileData.frontmatter?.title}</span>
    </h1>
  )
}

export const AtlasRouteAccessNotice: QuartzComponent = ({ fileData }) => {
  if (!isAtlasRoute(fileData)) return null
  const notice = fileData.frontmatter?.route_access_notice
  const hasSpecificNotice = typeof notice === "string" && notice.trim() !== ""

  if (isVisitGuide(fileData)) {
    return (
      <aside class="atlas-route-access-notice atlas-visit-guide-notice" aria-labelledby="route-access-title">
        <strong id="route-access-title"><VisitGuideIcon />מדריך ביקור ללא מסלול הליכה מאומת</strong>
        {hasSpecificNotice && <p>{notice}</p>}
        {(fileData.frontmatter?.route_map as { preview?: boolean } | undefined)?.preview === true &&
          <p>המפה והתוואי המוצגים בהמשך הם גרסה מוקדמת לתכנון בלבד, ולא מסלול הליכה מאומת.</p>}
      </aside>
    )
  }

  return (
    <aside class="atlas-route-access-notice" aria-labelledby="route-access-title">
      <strong id="route-access-title">בדיקת גישה לפני היציאה</strong>
      <p>בדיקת המסלול משקפת את המידע שהיה זמין בזמן הכנתו, ולכן לפני היציאה יש לוודא שהתוואי, החציות והגישה לתחנות מתאימים להליכה.</p>
      {hasSpecificNotice && (
        <p>{notice}{" "}
          <a href="https://www.gov.il/he/pages/police_information_center_110">מוקד המידע של משטרת ישראל 110</a>
        </p>
      )}
    </aside>
  )
}

export const AtlasRouteSummary: QuartzComponent = ({ fileData }) => {
  const slug = fileData.slug
  if (!slug || !isAtlasRoute(fileData) || isVisitGuide(fileData)) return null
  const note = { ...fileData, slug }
  const stops = routeStopCount(note)
  const preview = routeIsPreview(note)
  if (!preview && stops === undefined) return null

  return (
    <div class="atlas-route-summary">
      {preview && <strong>גרסה מוקדמת · תנאי גישה טעונים בדיקה</strong>}
      {stops !== undefined && <span><bdi>{stops}</bdi> תחנות</span>}
    </div>
  )
}
