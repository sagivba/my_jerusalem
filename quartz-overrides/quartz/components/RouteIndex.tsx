import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { resolveRelative } from "../util/path"

import { noteTitle, publicAtlas } from "./atlasData"

const RouteIndex: QuartzComponent = ({ fileData, allFiles }: QuartzComponentProps) => {
  const slug = fileData.slug
  if (slug !== "00-Index/Routes") return null

  const { routes } = publicAtlas(allFiles)

  return (
    <ol class="route-index">
      {routes.map((file) => (
        <li>
          <a href={resolveRelative(slug, file.slug)} class="internal">
            {noteTitle(file)}
          </a>
        </li>
      ))}
    </ol>
  )
}

export default (() => RouteIndex) satisfies QuartzComponentConstructor
