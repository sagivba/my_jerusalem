import verified from "../../city-map-data.json"
import type { FullSlug } from "../util/path"
import type { CityMapOptions, CityMapPlace } from "./cityMapData"

const categories = {
  built: { id: "built", label: "מבנים, שערים וכתובות", color: "#8a4938" },
  areas: { id: "areas", label: "מתחמים, אזורים ורחובות", color: "#315b84" },
  landmarks: { id: "landmarks", label: "אתרים, מונומנטים ומוצגים", color: "#68498a" },
  outdoors: { id: "outdoors", label: "מעיינות ותצפיות", color: "#336649" },
} as const

const pointTypes = {
  address_reference: ["built", "נקודת ייחוס לכתובת"],
  area_reference: ["areas", "נקודת ייחוס לאזור"],
  attraction_reference: ["landmarks", "נקודת ייחוס לאתר ביקור"],
  building_reference: ["built", "נקודת ייחוס למבנה"],
  complex_reference: ["areas", "נקודת ייחוס למתחם"],
  exhibit_reference: ["landmarks", "נקודת ייחוס למוצג"],
  gate_reference: ["built", "נקודת ייחוס לשער"],
  interpretive_marker_reference: ["landmarks", "נקודת ייחוס לשלט הסבר"],
  linear_reference: ["areas", "נקודת ייחוס לאורך התוואי"],
  monument_reference: ["landmarks", "נקודת ייחוס למונומנט"],
  plaza_reference: ["areas", "נקודת ייחוס לרחבה"],
  site_reference: ["landmarks", "נקודת ייחוס לאתר"],
  spring_reference: ["outdoors", "נקודת ייחוס למעיין"],
  viewpoint_reference: ["outdoors", "נקודת ייחוס לתצפית"],
} as const

const places = new Map<FullSlug, CityMapPlace>()
for (const record of verified.pages) {
  const { page_path, page_id, site_location, visitor_entrance, recommended_navigation } = record
  const slug = page_path.replace(/\.md$/, "") as FullSlug
  if (record.repo_revision.draft || !page_path.endsWith(`/${page_id}.md`) || places.has(slug)) {
    throw new Error(`Invalid verified Jerusalem map page: ${page_path}`)
  }

  const { latitude, longitude, point_type } = site_location
  const pointType = pointTypes[point_type as keyof typeof pointTypes]
  if (!pointType || !Number.isFinite(latitude) || !Number.isFinite(longitude)
      || Math.abs(latitude) > 90 || Math.abs(longitude) > 180) {
    throw new Error(`Invalid verified Jerusalem map point: ${page_path}`)
  }
  const [category, pointLabel] = pointType
  const destination = recommended_navigation.status === "operator_published_destination"
    ? recommended_navigation.point : undefined

  places.set(slug, {
    slug,
    title: page_id,
    searchTerms: [page_id.replaceAll("-", " ")],
    category: categories[category],
    latitude,
    longitude,
    pointType: point_type,
    pointLabel,
    entranceDescription: visitor_entrance.status === "description_verified"
      ? visitor_entrance.description : undefined,
    navigation: destination?.point_type === "operator_navigation_destination"
      && destination.source_url.startsWith("https://www.waze.com/")
      ? { href: destination.source_url, label: "ניווט ליעד ההגעה ב־Waze" }
      : undefined,
  })
}

export const jerusalemMap: CityMapOptions = {
  slug: "00-Index/Jerusalem-Map" as FullSlug,
  title: "ירושלים על המפה",
  categories: Object.values(categories),
  places,
}
