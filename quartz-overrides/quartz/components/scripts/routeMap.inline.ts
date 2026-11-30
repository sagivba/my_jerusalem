type RouteStop = { lat: number; lon: number; label: string }
type Coordinate = [number, number]
type RouteLeafletMap = {
  remove(): void
  fitBounds(points: Coordinate[], options: { padding: Coordinate; maxZoom: number }): void
}
type LeafletLayer = { addTo(map: RouteLeafletMap): void }
type LeafletTileLayer = LeafletLayer & { on(event: string, listener: () => void): void }
type RouteLeaflet = {
  map(node: HTMLElement, options: { scrollWheelZoom: boolean }): RouteLeafletMap
  tileLayer(url: string, options: { attribution: string; maxZoom: number }): LeafletTileLayer
  divIcon(options: { className: string; html: HTMLElement; iconSize: Coordinate }): unknown
  marker(point: Coordinate, options: { icon: unknown; title: string }): LeafletLayer
  polyline(points: Coordinate[], options: { color: string; dashArray?: string }): LeafletLayer
}

let leafletReady: Promise<RouteLeaflet> | undefined

function loadLeaflet(): Promise<RouteLeaflet> {
  if (leafletReady) return leafletReady

  const stylesheet = document.createElement("link")
  stylesheet.rel = "stylesheet"
  stylesheet.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
  stylesheet.integrity = "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
  stylesheet.crossOrigin = "anonymous"

  const script = document.createElement("script")
  script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
  script.integrity = "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="
  script.crossOrigin = "anonymous"

  const appendResource = (resource: HTMLLinkElement | HTMLScriptElement) =>
    new Promise<void>((resolve, reject) => {
      resource.addEventListener("load", () => resolve(), { once: true })
      resource.addEventListener("error", reject, { once: true })
      document.head.append(resource)
    })

  leafletReady = Promise.all([appendResource(stylesheet), appendResource(script)])
    .then(() => {
      const leaflet = (window as Window & { L?: RouteLeaflet }).L
      if (!leaflet) throw new Error("Leaflet did not load")
      return leaflet
    })
    .catch((error: unknown) => {
      stylesheet.remove()
      script.remove()
      leafletReady = undefined
      throw error
    })
  return leafletReady
}

async function renderRouteMap(container: HTMLElement) {
  if (container.dataset.mapInitialized === "true") return
  container.dataset.mapInitialized = "true"

  const status = container.querySelector<HTMLElement>(".route-map__status")
  const showFailure = () => {
    if (!status) return
    status.textContent = "המפה אינה זמינה כרגע. אפשר להשתמש ברשימת התחנות ובקישורי Google Maps."
    status.hidden = false
  }

  let map: RouteLeafletMap | undefined
  try {
    const stops: RouteStop[] = JSON.parse(container.dataset.stops ?? "[]")
    const leaflet = await loadLeaflet()
    if (!container.isConnected) return

    const renderedMap = leaflet.map(container, { scrollWheelZoom: false })
    map = renderedMap
    const tiles = leaflet.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    })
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

document.addEventListener("nav", () => {
  document.querySelectorAll<HTMLElement>(".route-map__canvas[data-stops]").forEach(renderRouteMap)
})
