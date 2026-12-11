import { loadLeaflet, osmTiles, type Coordinate, type LeafletMap } from "./leaflet"

type RouteStop = { lat: number; lon: number; label: string }

export async function renderRouteMap(container: HTMLElement) {
  if (container.dataset.mapInitialized === "true") return
  container.dataset.mapInitialized = "true"

  const orientation = container.dataset.orientation === "true"
  const status = container.querySelector<HTMLElement>(".route-map__status")
  const showFailure = () => {
    if (!status) return
    status.textContent = orientation
      ? "המפה אינה זמינה כרגע. פרטי הכניסות מופיעים במדריך."
      : "המפה אינה זמינה כרגע. אפשר להשתמש ברשימת התחנות ובקישורי Google Maps."
    status.hidden = false
  }

  let map: LeafletMap | undefined
  try {
    const stops: RouteStop[] = JSON.parse(container.dataset.stops ?? "[]")
    const leaflet = await loadLeaflet()
    if (!container.isConnected) return

    const renderedMap = leaflet.map(container, { scrollWheelZoom: false, doubleClickZoom: !orientation })
    map = renderedMap
    const tiles = osmTiles(leaflet)
    tiles.on("tileerror", showFailure)
    tiles.on("tileload", () => { if (status) status.hidden = true })
    tiles.addTo(map)

    const points: Coordinate[] = stops.map(({ lat, lon }) => [lat, lon])
    const path: Coordinate[] = JSON.parse(container.dataset.path ?? "[]")
    const measured = path.length >= 2
    if (!orientation) {
      const color = getComputedStyle(container).getPropertyValue("--secondary").trim()
      leaflet.polyline(measured ? path : points, { color, dashArray: measured ? undefined : "5 7" }).addTo(map)
    }
    stops.forEach(({ label }, index) => {
      const symbol = document.createElement("span")
      if (!orientation) symbol.textContent = String(index + 1)
      const icon = leaflet.divIcon({ className: "route-map__marker", html: symbol, iconSize: [30, 30] })
      const marker = leaflet.marker(points[index], { icon, title: orientation ? label : `${index + 1}. ${label}` })
      marker.addTo(renderedMap)
      if (orientation) {
        const popup = document.createElement("div")
        popup.dir = "rtl"
        popup.textContent = label
        marker.bindPopup(popup, { autoPan: false, maxWidth: 150 })
      }
    })
    map.fitBounds([...path, ...points], orientation
      ? { padding: [75, 26], paddingTopLeft: [75, 78], maxZoom: 17 }
      : { padding: [24, 24], maxZoom: 17 })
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
