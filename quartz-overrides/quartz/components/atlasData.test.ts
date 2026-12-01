import assert from "node:assert/strict"
import { test } from "node:test"
import type { QuartzPluginData } from "../plugins/vfile"
import type { FullSlug } from "../util/path"
import { publicAtlas, routeIsPreview } from "./atlasData"

function note(slug: string, fields: Record<string, unknown> = {}): QuartzPluginData {
  return { slug: slug as FullSlug, frontmatter: { title: slug, ...fields } }
}

test("counts and lists canonical public notes, with overlapping place and nature subsets", () => {
  const place = note("01-Destination/Place", { type: "place", content_status: "draft" })
  const naturePlace = note("60-Nature/Place", { type: "place" })
  const natureTopic = note("60-Nature/Topic", { type: "nature" })
  const publishedRoute = note("80-Routes/JWR-01", { type: "route", draft: false, route_readiness: "R1" })
  const anotherRoute = note("80-Routes/JWR-02", { type: "route", draft: false })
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
  assert.equal(routeIsPreview(data.routes[0]), true)
  assert.equal(routeIsPreview(data.routes[1]), false)
})

test("an empty public inventory has zero results", () => {
  const data = publicAtlas([])
  assert.equal(data.notes.size, 0)
  assert.deepEqual([data.knowledge, data.places, data.nature, data.routes], [[], [], [], []])
})
