import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import style from "./styles/footer.scss"
import { version } from "../../package.json"
import { i18n } from "../i18n"

interface Options {
  links: Record<string, string>
}

export default ((opts?: Options) => {
  // The footer is rendered during the build, so this identifies the published build.
  const builtAt = new Date()
  const displayDate = new Intl.DateTimeFormat("he-IL", {
    timeZone: "Asia/Jerusalem",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(builtAt)
  const year = new Intl.DateTimeFormat("en", { timeZone: "Asia/Jerusalem", year: "numeric" }).format(builtAt)

  const Footer: QuartzComponent = ({ displayClass, cfg }: QuartzComponentProps) => (
    <footer class={`atlas-footer ${displayClass ?? ""}`} dir="rtl">
      <p dir="rtl">פרסום האתר האחרון: <time datetime={builtAt.toISOString()}>{displayDate}</time> (שעון ישראל)</p>
      <p>
        {i18n(cfg.locale).components.footer.createdWith}{" "}
        <a href="https://quartz.jzhao.xyz/">Quartz v{version}</a> © {year}
      </p>
      <ul>
        {Object.entries(opts?.links ?? {}).map(([text, link]) => (
          <li><a href={link}>{text}</a></li>
        ))}
      </ul>
    </footer>
  )
  Footer.css = style
  return Footer
}) satisfies QuartzComponentConstructor
