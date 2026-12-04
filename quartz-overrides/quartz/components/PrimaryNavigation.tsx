import { FullSlug, resolveRelative } from "../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import style from "./styles/primaryNavigation.scss"
import siteConfig from "../../site.config.json"
// @ts-expect-error Quartz's .inline loader imports this client script as a string at build time.
import script from "./scripts/primaryNavigation.inline"

const PrimaryNavigation: QuartzComponent = ({ cfg, fileData }: QuartzComponentProps) => {
  const current = fileData.slug ?? ("index" as FullSlug)
  const basePath = new URL(`https://${cfg.baseUrl ?? "example.com"}`).pathname.replace(/\/?$/, "/")
  const href = (slug: FullSlug) =>
    current === "404"
      ? `${basePath}${slug === "index" ? "" : slug}`
      : resolveRelative(current, slug)

  return (
    <>
      <a class="skip-to-content" data-router-ignore href="#main-content">דילוג לתוכן הראשי</a>
      <a class="atlas-brand internal" href={href("index" as FullSlug)}>
        <svg viewBox="0 0 36 40" width="30" height="34" fill="none" stroke="currentColor"
          stroke-width="2" aria-hidden="true">
          <path d="M3 37V18Q18 0 33 18V37M10 37V22Q18 10 26 22V37M1 37H35M18 1V8" />
        </svg>
        <span>{siteConfig.siteTitle}</span>
      </a>
      <nav class="primary-navigation" aria-label="ניווט ראשי">
        <button class="primary-navigation-toggle" type="button"
          aria-expanded="false" aria-controls="primary-navigation-items">
          תפריט
        </button>
        <ul id="primary-navigation-items">
          {siteConfig.navigation.map(({ label, slug }) => (
            <li>
              <a href={href(slug as FullSlug)} class={slug.endsWith(".html") ? undefined : "internal"}
                data-router-ignore={slug.endsWith(".html") ? "true" : undefined}
                aria-current={current === slug ? "page" : undefined}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}

PrimaryNavigation.css = style
PrimaryNavigation.afterDOMLoaded = script
export default (() => PrimaryNavigation) satisfies QuartzComponentConstructor
