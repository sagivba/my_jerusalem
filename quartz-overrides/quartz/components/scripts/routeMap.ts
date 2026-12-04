import { loadLeaflet, osmTiles, type Coordinate, type LeafletMap } from "./leaflet"

type RouteStop = { lat: number; lon: number; label: string }

export async function renderRouteMap(container: HTMLElement) {
  if (container.dataset.mapInitialized === "true") return
  container.dataset.mapInitialized = "true"

  const status = container.querySelector<HTMLElement>(".route-map__status")
  const showFailure = () => {
    if (!status) return
    status.textContent = "המפה אינה זמינה כרגע. אפשר להשתמש ברשימת התחנות ובקישורי Google Maps."
    status.hidden = false
  }

  let map: LeafletMap | undefined
  try {
    const stops: RouteStop[] = JSON.parse(container.dataset.stops ?? "[]")
    const leaflet = await loadLeaflet()
    if (!container.isConnected) return

    const renderedMap = leaflet.map(container, { scrollWheelZoom: false })
    map = renderedMap
    const tiles = osmTiles(leaflet)
    tiles.on("tileerror", showFailure)
    tiles.on("tileload", () => { if (status) status.hidden = true })
    tiles.addTo(map)

    const points: Coordinate[] = stops.map(({ lat, lon }) => [lat, lon])
    const path: Coordinate[] = JSON.parse(container.dataset.path ?? "[]")
    const measured = path.length >= 2
    const color = getComputedStyle(container).getPropertyValue("--secondary").trim()
    leaflet.polyline(measured ? path : points, { color, dashArray: measured ? undefined : "5 7" }).addTo(map)
    stops.forEach(({ label }, index) => {
      const number = document.createElement("span")
      number.textContent = String(index + 1)
      const icon = leaflet.divIcon({ className: "route-map__marker", html: number, iconSize: [30, 30] })
      leaflet.marker(points[index], { icon, title: `${index + 1}. ${label}` }).addTo(renderedMap)
    })
    map.fitBounds([...path, ...points], { padding: [24, 24], maxZoom: 17 })
    window.addCleanup(() => {
      map?.remove()
      delete container.dataset.mapInitialized
    })
  } catch {
    map?.remove()
    delete container.dataset.mapInitialized
    showFailure()
  }
}
