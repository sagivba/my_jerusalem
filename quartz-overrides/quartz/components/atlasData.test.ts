import assert from "node:assert/strict"
import { test } from "node:test"
import type { QuartzPluginData } from "../plugins/vfile"
import type { FullSlug } from "../util/path"
import { hasRouteAccessNotice, hasVisitGuideMapMode, isVisitGuide, isWalkingTour, publicAtlas, routeIsPreview, routesForPlace } from "./atlasData"

function note(slug: string, fields: Record<string, unknown> = {}): QuartzPluginData {
  return { slug: slug as FullSlug, frontmatter: { title: slug, ...fields } }
}

test("counts and lists canonical public notes, with overlapping place and nature subsets", () => {
  const place = note("01-Destination/Place", { type: "place", content_status: "draft" })
  const naturePlace = note("60-Nature/Place", { type: "place" })
  const natureTopic = note("60-Nature/Topic", { type: "nature" })
  const publishedRoute = note("80-Routes/JWR-01", { type: "route", draft: false, route_readiness: "R1" })
  const anotherRoute = note("80-Routes/JWR-02", { type: "route", draft: false, route_readiness: "R3", route_map: { verified: true } })
  const data = publicAtlas([
    place, place, naturePlace, natureTopic, anotherRoute, publishedRoute,
    note("01-Destination/Unpublished", { type: "place", draft: true }),
    note("60-Nature/Directory", { type: "index" }),
    note("60-Nature/index"),
    note("80-Routes/Draft", { type: "route", draft: true, route_readiness: "R3" }),
    note("80-Routes/MissingFlag", { type: "route" }),
    note("80-Routes/WrongType", { type: "place", draft: false }),
    ...["Templates", "90-Reference", "content-planning", "assets"].map((folder) =>
      note(`${folder}/Example`, { type: "place", draft: false })),
  ])
  assert.deepEqual(data.knowledge.map(({ slug }) => slug), [place.slug, naturePlace.slug, natureTopic.slug])
  assert.deepEqual(data.places.map(({ slug }) => slug), [place.slug, naturePlace.slug])
  assert.deepEqual(data.nature.map(({ slug }) => slug), [naturePlace.slug, natureTopic.slug])
  assert.deepEqual(data.routes.map(({ slug }) => slug), [publishedRoute.slug, anotherRoute.slug])
  assert.deepEqual(data.walkingTours.map(({ slug }) => slug), [anotherRoute.slug])
  assert.deepEqual(data.visitGuides.map(({ slug }) => slug), [publishedRoute.slug])
  assert.equal(routeIsPreview(data.routes[0]), true)
  assert.equal(routeIsPreview(data.routes[1]), false)
})

test("classification requires verified readiness, not access warnings or map presence", () => {
  const guide = (fields: Record<string, unknown>) => note("80-Routes/Guide", { type: "route", ...fields })
  for (const fields of [
    { visit_guide: true }, { visit_map: { points: [] } }, { route_readiness: "R1" },
    { route_readiness: "R1", route_map: { verified: false, preview: true } },
    { route_readiness: "R3", route_map: { verified: false } },
    { route_readiness: "R3", route_map: { verified: true, preview: true } },
    { route_readiness: "R2", route_map: { verified: true } },
    {},
  ]) assert.equal(isVisitGuide(guide(fields)), true)
  for (const route_readiness of ["R3", "R4"]) {
    const tour = guide({ route_readiness, route_map: { verified: true }, route_access_notice: "Check access" })
    assert.equal(isWalkingTour(tour), true)
    assert.equal(isVisitGuide(tour), false)
    assert.equal(hasRouteAccessNotice(tour), true)
  }
  assert.equal(isVisitGuide(note("01-Destination/Place", { type: "place" })), false)
  assert.equal(hasVisitGuideMapMode(guide({ route_readiness: "R1", route_map: { preview: true } })), false)
  assert.equal(hasVisitGuideMapMode(guide({ visit_map: { points: [] } })), true)
})

test("an empty public inventory has zero results", () => {
  const data = publicAtlas([])
  assert.equal(data.notes.size, 0)
  assert.deepEqual([data.knowledge, data.places, data.nature, data.routes], [[], [], [], []])
})

test("returns every public route that lists the place, once, in route index order", () => {
  const place = note("01-Destination/Example", { type: "place" })
  const other = note("02-Day-Trips/Other", { type: "place" })
  const route = (id: string, draft: boolean | undefined, fields: Record<string, unknown>) =>
    note(`80-Routes/${id}`, { type: "route", draft, ...fields })
  const stops = [{ page: "Example" }, { page: "Example" }, { label: "Other" }, null]
  const first = route("JWR-01", false, { route_map: { stops, verified: true }, route_readiness: "R3" })
  const second = route("JWR-02", false, { route_passes_places: [place.slug], route_readiness: "R3", route_map: { verified: true } })
  const draft = route("JWR-03", true, { route_map: { stops } })
  const absentFlag = route("JWR-04", undefined, { route_map: { stops } })
  const suggestedReading = route("JWR-05", false, { links: [place.slug], route_map: { stops: [] } })
  const guide = route("JWR-06", false, { route_readiness: "R1", route_map: { stops, verified: false } })
  const all = [place, other, second, first, draft, absentFlag, suggestedReading, guide]
  assert.deepEqual(routesForPlace(place.slug!, all).map(({ slug }) => slug), [first.slug, second.slug])
  assert.deepEqual(routesForPlace(other.slug!, all), [])
  assert.deepEqual(routesForPlace(first.slug!, all), [])
  assert.deepEqual(routesForPlace(place.slug!, [{ ...place, frontmatter: { ...place.frontmatter!, draft: true } }, first]), [])
})

test("uses an explicit vault path if more than one place shares a basename", () => {
  const first = note("01-Destination/Example", { type: "place" })
  const second = note("02-Day-Trips/Example", { type: "place" })
  const route = note("80-Routes/JWR-01", { type: "route", draft: false,
    route_readiness: "R3", route_map: { verified: true, stops: [{ page: "Example" }, { page: second.slug }] } })
  const all = [first, second, route]
  assert.deepEqual(routesForPlace(first.slug!, all), [])
  assert.deepEqual(routesForPlace(second.slug!, all).map(({ slug }) => slug), [route.slug])
})
