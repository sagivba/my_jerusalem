import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { hasVisitGuideMapMode } from "./atlasData"
import style from "./styles/routeMap.scss"
import { resolveRelative } from "../util/path"
// @ts-expect-error Quartz loads inline client scripts as strings.
import script from "./scripts/maps.inline"

type MapPoint = { lat: number; lon: number }
type MapStop = MapPoint & { page?: string; label: string; via?: MapPoint[] }
type RouteMapData = {
  stops?: MapStop[]
  path?: [number, number][]
  verified?: string | boolean
  preview?: boolean
  source?: string
}

type GooglePoint = MapPoint | string
const googlePoint = (point: GooglePoint) => typeof point === "string" ? point : `${point.lat},${point.lon}`
const googleDirectionsUrl = (stops: GooglePoint[]) => {
  const params = new URLSearchParams({
    api: "1",
    origin: googlePoint(stops[0]),
    destination: googlePoint(stops.at(-1)!),
    travelmode: "walking",
  })
  if (stops.length > 2) {
    params.set("waypoints", stops.slice(1, -1).map(googlePoint).join("|"))
  }
  return `https://www.google.com/maps/dir/?${params}`
}

const RouteMap: QuartzComponent = ({ fileData, allFiles }: QuartzComponentProps) => {
  // A planned guide can provide only external Google Maps navigation without asserting
  // verified geometry or loading the embedded map. Limit each link to three waypoints.
  const googleOnly = fileData.frontmatter?.route_google as string[] | undefined
  if (fileData.frontmatter?.type === "route" && Array.isArray(googleOnly) && googleOnly.length >= 2 &&
      googleOnly.every((point) => typeof point === "string" && point.trim().length > 0)) {
    const segments: string[][] = []
    for (let start = 0; start < googleOnly.length - 1; start += 4) {
      segments.push(googleOnly.slice(start, start + 5))
    }
    return (
      <section class="route-map" aria-labelledby="route-map-title">
        <h2 id="route-map-title">ניווט ב-Google Maps</h2>
        <p class="route-map__intro">Google Maps מחשב מסלול הליכה מוצע; אין כאן תוואי מדוד. יש ללכת במעברים ציבוריים פתוחים בלבד.</p>
        <div class="route-map__actions">
          {segments.map((segment, index) => (
            <a class="route-map__button" href={googleDirectionsUrl(segment)} target="_blank" rel="noopener">
              {segments.length === 1 ? "פתיחת המסלול ב-Google Maps" : `פתיחת חלק ${index + 1} ב-Google Maps`}
            </a>
          ))}
        </div>
        {segments.length > 1 && <p class="route-map__note">המסלול פוצל כדי לשמור את כל תחנות הביניים גם בטלפון. פתחו כל חלק לפי הסדר; נקודת הסיום של כל חלק היא נקודת ההתחלה של החלק הבא.</p>}
      </section>
    )
  }
  const map = fileData.frontmatter?.route_map as RouteMapData | undefined
  const visitMap = fileData.frontmatter?.visit_map as { points: MapStop[] } | undefined
  const orientation = hasVisitGuideMapMode(fileData)
  const preview = !orientation && map?.verified === false
  if (preview && map?.preview !== true) return null

  const stops = (orientation ? visitMap?.points : map?.stops)?.filter((stop) => stop.label && Number.isFinite(stop.lat) && Number.isFinite(stop.lon))
  if (!stops || stops.length < 2) return null

  const path = orientation ? undefined : map?.path
  const Legend = orientation ? "ul" : "ol"
  const pages = new Map(allFiles.map((file) => [file.slug?.split("/").at(-1), file.slug] as const))
  const pageHref = (page: string) => {
    const slug = pages.get(page)
    return slug && fileData.slug ? resolveRelative(fileData.slug, slug) : undefined
  }

  const navigationPoints = orientation
    ? []
    : [stops[0], ...stops.slice(1).flatMap((stop) => [...(stop.via ?? []), stop])]
  const segments: MapPoint[][] = []
  for (let start = 0; start < navigationPoints.length - 1; start += 4) {
    segments.push(navigationPoints.slice(start, start + 5))
  }

  return (
    <section class="route-map" aria-labelledby="route-map-title">
      <h2 id="route-map-title">{orientation ? "מפת התמצאות" : "מפת המסלול"}</h2>
      {orientation ? (
        <p class="route-map__intro">הסמנים מציינים את כניסות המבקרים לשלושת המוסדות.</p>
      ) : <p class="route-map__intro">
        {path ? "הקו מציג את תוואי ההליכה שנמדד והמספרים מציינים את התחנות."
          : "המספרים והקו המקווקו מציגים את סדר התחנות."}
        {" Google Maps מחשב תוואי משלו ועשוי לבחור דרך שונה."}
      </p>}
      <div class="route-map__visual">
        <div
          class="route-map__canvas"
          data-stops={JSON.stringify(stops.map(({ label, lat, lon }) => ({ label, lat, lon })))}
          data-path={path ? JSON.stringify(path) : undefined}
          data-orientation={orientation ? "true" : undefined}
          role="region"
          aria-label={orientation ? "מפת כניסות המבקרים" : "מפה אינטראקטיבית של תחנות המסלול"}
        >
          <p class="route-map__status" role="status">המפה האינטראקטיבית נטענת.</p>
        </div>
        <Legend class="route-map__legend">
          {stops.map((stop) => {
            const href = stop.page ? pageHref(stop.page) : undefined
            return <li>{href ? <a href={href} class="internal">{stop.label}</a> : stop.label}</li>
          })}
        </Legend>
      </div>
      {segments.length > 0 && <div class="route-map__actions">
        {segments.map((segment, index) => (
          <a class="route-map__button" href={googleDirectionsUrl(segment)} target="_blank" rel="noopener">
            {segments.length === 1 ? "פתיחת המסלול ב-Google Maps" : `פתיחת חלק ${index + 1} ב-Google Maps`}
          </a>
        ))}
      </div>}
      {segments.length > 1 && <p class="route-map__note">המסלול פוצל כדי לשמור את כל תחנות הביניים גם בטלפון.</p>}
      {preview && (
        <p class="route-map__note">
          קישורי ההליכה מיועדים לתכנון. ליד המסילה ובחציות פעלו לפי השילוט וההערה בראש הדף.
        </p>
      )}
      {!orientation && map?.source && (
        <p class="route-map__source">
          <a href={map.source}>{preview ? "מקור נקודות התחנות" : "מקור האימות"}</a>
          {typeof map.verified === "string" && ` · נבדק ב-${map.verified}`}
        </p>
      )}
    </section>
  )
}
RouteMap.css = style
RouteMap.afterDOMLoaded = script
export default (() => RouteMap) satisfies QuartzComponentConstructor
