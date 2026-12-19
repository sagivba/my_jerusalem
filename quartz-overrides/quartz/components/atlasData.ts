import type { QuartzPluginData } from "../plugins/vfile"
import type { FullSlug } from "../util/path"

type PublicNote = QuartzPluginData & { slug: FullSlug }
const knowledgeFolders = new Set(["01-Destination", "02-Day-Trips", "60-Nature", "70-People"])
const publicFolders = new Set(["00-Index", ...knowledgeFolders, "80-Routes"])

export const atlasSlugs = {
  home: "index" as FullSlug,
  places: "00-Index/Destination" as FullSlug,
  routes: "00-Index/Routes" as FullSlug,
  architecture: "00-Index/Architecture" as FullSlug,
  nature: "00-Index/Nature" as FullSlug,
  knowledge: "00-Index/Knowledge" as FullSlug,
}

const topLevel = (slug: FullSlug) => slug.split("/")[0]

export function publicAtlas(allFiles: QuartzPluginData[]) {
  // Quartz passes the filtered emitter input here. Keep only canonical notes in the vault allowlist.
  const notes = new Map<FullSlug, PublicNote>()
  for (const file of allFiles) {
    const slug = file.slug
    if (!slug || !file.frontmatter || file.frontmatter.draft === true || slug.endsWith("/index")) {
      continue
    }
    if (slug !== atlasSlugs.home && !publicFolders.has(topLevel(slug))) continue
    if (!notes.has(slug)) notes.set(slug, { ...file, slug })
  }

  const content = [...notes.values()]
  const knowledge = content.filter(
    (note) => knowledgeFolders.has(topLevel(note.slug)) && note.frontmatter?.type !== "index",
  )
  const places = knowledge.filter((note) => note.frontmatter?.type === "place")
  const nature = knowledge.filter((note) => topLevel(note.slug) === "60-Nature")
  const routes = content.filter(isListedRoute).sort((left, right) => left.slug.localeCompare(right.slug))
  return { notes, knowledge, places, nature, routes,
    walkingTours: routes.filter(isWalkingTour), visitGuides: routes.filter(isVisitGuide) }
}

function isListedRoute(note: PublicNote) {
  return note.slug.startsWith("80-Routes/") &&
    note.frontmatter?.type === "route" && note.frontmatter.draft === false
}

// Match route metadata, not generic backlinks: a source or suggested reading is not a stop.
export function routesForPlace(slug: FullSlug, allFiles: QuartzPluginData[]) {
  const { places, walkingTours } = publicAtlas(allFiles)
  if (!places.some((place) => place.slug === slug)) return []

  const basename = slug.split("/").at(-1)
  const uniqueBasename = places.filter((place) => place.slug.split("/").at(-1) === basename).length === 1
  const matches = (target: unknown) =>
    target === slug || (uniqueBasename && target === basename)

  return walkingTours.filter((route) => {
    const map = route.frontmatter?.route_map as { stops?: Array<{ page?: unknown } | null> } | undefined
    if (Array.isArray(map?.stops) && map.stops.some((stop) => matches(stop?.page))) return true
    const passages = route.frontmatter?.route_passes_places
    return Array.isArray(passages) && passages.some(matches)
  })
}

export function noteTitle(note: PublicNote) {
  const name = note.frontmatter?.name_he
  return typeof name === "string" && name.trim() ? name : note.frontmatter?.title ?? note.slug
}

// Keep explicit map mode independent of the public classification, so existing
// orientation and preliminary route maps are preserved unchanged.
export function hasVisitGuideMapMode(note: QuartzPluginData) {
  return note.frontmatter?.visit_guide === true || Boolean(note.frontmatter?.visit_map)
}

export function isWalkingTour(note: QuartzPluginData) {
  const readiness = note.frontmatter?.route_readiness
  const map = note.frontmatter?.route_map as { verified?: boolean | string; preview?: boolean } | undefined
  return note.frontmatter?.type === "route" && !hasVisitGuideMapMode(note) && (readiness === "R3" || readiness === "R4") &&
    map?.verified === true &&
    map.preview !== true
}

export function isVisitGuide(note: QuartzPluginData) {
  return note.frontmatter?.type === "route" && !isWalkingTour(note)
}

export function hasRouteAccessNotice(note: QuartzPluginData) {
  const notice = note.frontmatter?.route_access_notice
  return typeof notice === "string" && notice.trim() !== ""
}

export function routeIsPreview(note: PublicNote) {
  const map = note.frontmatter?.route_map as { preview?: boolean } | undefined
  return note.frontmatter?.route_readiness === "R1" || map?.preview === true
}

export function routeStopCount(note: PublicNote) {
  const map = note.frontmatter?.route_map as { stops?: unknown[] } | undefined
  return Array.isArray(map?.stops) ? map.stops.length : undefined
}
