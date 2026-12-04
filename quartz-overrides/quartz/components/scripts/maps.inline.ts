import { renderCityMap } from "./cityMap"
import { renderRouteMap } from "./routeMap"

document.addEventListener("nav", () => {
  document.querySelectorAll<HTMLElement>("[data-city-map]").forEach(renderCityMap)
  document.querySelectorAll<HTMLElement>(".route-map__canvas[data-stops]").forEach(renderRouteMap)
})
