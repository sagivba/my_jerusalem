import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { resolveRelative } from "../util/path"

const RouteIndex: QuartzComponent = ({ fileData, allFiles }: QuartzComponentProps) => {
  const slug = fileData.slug
  if (slug !== "00-Index/Routes") return null

  const routes = allFiles
    .filter((file) => file.slug?.startsWith("80-Routes/") && file.frontmatter?.type === "route"
      && file.frontmatter?.draft === false)
    .sort((left, right) => (left.slug ?? "").localeCompare(right.slug ?? ""))

  return (
    <ol class="route-index">
      {routes.map((file) => (
        <li>
          <a href={resolveRelative(slug, file.slug!)} class="internal">
            {String(file.frontmatter?.name_he ?? file.frontmatter?.title)}
          </a>
        </li>
      ))}
    </ol>
  )
}

export default (() => RouteIndex) satisfies QuartzComponentConstructor
