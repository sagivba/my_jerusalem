import Content from "./pages/Content"
import FolderContent from "./pages/FolderContent"
import RouteIndex from "./RouteIndex"
import { isAtlasCategory } from "./atlasPages"
import type { QuartzComponent, QuartzComponentProps } from "./types"
import { FullSlug, resolveRelative } from "../util/path"
import { atlasSlugs, noteTitle, publicAtlas, routeIsPreview, routeStopCount, routesForPlace } from "./atlasData"
import { jerusalemMap } from "./jerusalemMap"
import styles from "./styles/editorialContent.scss"

const OriginalContent = Content()
const NumberedRoutes = RouteIndex()
const OriginalFolderContent = FolderContent()
const numberFormat = new Intl.NumberFormat("he-IL")
const featuredRouteSlugs = ["80-Routes/JWR-12", "80-Routes/JWR-30", "80-Routes/JWR-01"]

const themes = {
  archaeology: "ארכאולוגיה ומערכות מים",
  museums: "מוזיאונים, מוסדות תרבות ומבני ציבור",
  oldCity: "ממילא, שער יפו והעיר העתיקה",
  cityCenter: "רחוב יפו ומרכז העיר",
  mountOfOlives: "הר הזיתים ונחל קדרון",
}

function ArchArt({ className }: { className: string }) {
  return (
    <svg class={className} aria-hidden="true" viewBox="0 0 480 380" preserveAspectRatio="xMidYMid slice" fill="none">
      <rect width="480" height="380" fill="var(--atlas-art-surface)" />
      <circle cx="325" cy="90" r="43" fill="var(--atlas-accent)" opacity=".65" />
      <g stroke="#C7B58C" stroke-width="1.5">
        <path d="M18 380V155Q112 38 206 155V380M45 380V166Q112 81 179 166V380M68 380V176Q112 117 156 176V380" />
        <path d="M232 380V205Q340 65 448 205V380M260 380V217Q340 111 420 217V380M289 380V230Q340 150 391 230V380" />
        <path d="M0 300H480M0 326H480M0 354H480" opacity=".4" />
      </g>
      <path d="M0 380V275H34V257H72V275H105V257H144V275H184V257H221V275H255V380Z" fill="var(--atlas-brand)" />
    </svg>
  )
}

function EditorialHome({ allFiles }: QuartzComponentProps) {
  const data = publicAtlas(allFiles)
  const required = Object.values(atlasSlugs)
  for (const slug of required) {
    if (!data.notes.has(slug)) throw new Error(`Editorial homepage requires public page ${slug}`)
  }

  const href = (slug: FullSlug) => resolveRelative(atlasSlugs.home, slug)
  const placeSection = (section: string) => {
    const anchor = data.notes.get(atlasSlugs.places)?.toc?.find(({ text }) => text === section)?.slug
    return href(atlasSlugs.places) + (anchor ? `#${encodeURIComponent(anchor)}` : "")
  }
  const metrics = [
    { key: "knowledge", title: "ערכי ידע", count: data.knowledge.length, url: href(atlasSlugs.knowledge) },
    { key: "places", title: "מקומות ואתרים", count: data.places.length, url: href(atlasSlugs.places) },
    { key: "routes", title: "סיורי הליכה", count: data.walkingTours.length, url: href(atlasSlugs.routes) + "#walking-tours" },
    { key: "visit-guides", title: "מדריכי ביקור", count: data.visitGuides.length, url: href(atlasSlugs.routes) + "#visit-guides" },
    { key: "nature", title: "ערכי טבע", count: data.nature.length, url: href(atlasSlugs.nature) },
  ]
  const gateways = [
    { title: "מקומות ושכונות", copy: "מהסמטאות והחצרות ועד למבני הציבור והשערים.", url: href(atlasSlugs.places) },
    { title: "סיורי הליכה ומדריכי ביקור", copy: "מסלולים מאומתים ומדריכים לביקור עצמאי.", url: href(atlasSlugs.routes) },
    { title: "היסטוריה וארכאולוגיה", copy: "שרידים ומערכות מים עתיקות.", url: placeSection(themes.archaeology) },
    { title: "אדריכלות ושיטות בנייה", copy: "אבן, קשתות, חצרות ושיטות בנייה.", url: href(atlasSlugs.architecture) },
    { title: "טבע בירושלים", copy: "צמחייה, בעלי חיים ונופי ההר.", url: href(atlasSlugs.nature) },
    { title: "מוזיאונים ותרבות", copy: "אוספים, אמנות ומוסדות ציבור.", url: placeSection(themes.museums) },
  ]
  const publicRoutes = new Map(data.walkingTours.map((route) => [route.slug, route]))
  const featured = featuredRouteSlugs.flatMap((slug) => {
    const route = publicRoutes.get(slug as FullSlug)
    return route ? [route] : []
  })
  const jaffaGate = data.notes.get("01-Destination/Jaffa-Gate" as FullSlug)
  const feature = jaffaGate ?? data.notes.get("01-Destination/Jerusalem-Stone" as FullSlug)

  return (
    <div class="atlas-home popover-hint">
      <section class="atlas-hero" aria-labelledby="atlas-home-title">
        <figure class="atlas-hero-banner">
          <img
            src="./assets/images/branding/jerusalem-home-banner.webp"
            alt="איור של ירושלים עם חומות העיר העתיקה, טחנת הרוח של מונטיפיורי וגשר המיתרים"
            width="1731"
            height="909"
            fetchPriority="high"
          />
          <figcaption>איור בהשראת ירושלים, נוצר באמצעות בינה מלאכותית.</figcaption>
        </figure>
        <div class="atlas-hero-copy">
          <p class="atlas-kicker">מדריך תרבות וטיולים עצמאי</p>
          <h1 id="atlas-home-title">ירושלים,<br />שכבה אחר שכבה</h1>
          <p>מדריך להיכרות עם העיר דרך רחובותיה, סיפורי המקום, האדריכלות והטבע שלה.{" "}<a class="internal" href={href("00-Index/About" as FullSlug)}>אודות האתר</a></p>
          <div class="atlas-actions">
            <a class="atlas-button" href={href(atlasSlugs.routes)}>בחרו סיור הליכה או מדריך ביקור</a>
            <a class="atlas-button atlas-button-alt" href={href(atlasSlugs.places)}>גלו מקומות ושכונות</a>
            <a class="atlas-button atlas-button-alt" href={href(jerusalemMap.slug)}>{jerusalemMap.title}</a>
            <a class="atlas-button atlas-button-alt" href="./static/guides/vitruvius-jerusalem.html" data-router-ignore="true">ירושלים בעיניו של ויטרוביוס</a>
            <a class="atlas-button atlas-button-alt" href="./history-timeline.html" data-router-ignore="true">ירושלים לאורך ההיסטוריה: מסע בין התקופות</a>
          </div>
        </div>
      </section>
      <section class="atlas-section" aria-labelledby="atlas-metrics">
        <h2 id="atlas-metrics">העיר במספרים</h2>
        <div class="atlas-metrics">
          {metrics.map(({ key, title, count, url }) => (
            <a class="atlas-metric" data-metric={key} href={url}>
              <bdi>{numberFormat.format(count)}</bdi>
              <span>{title}</span>
            </a>
          ))}
        </div>
        <p class="atlas-metric-note">
          המדדים חופפים. מקומות וערכי טבע נכללים בערכי הידע.{" "}
          {data.places.length > 0 && <a href={`${href(atlasSlugs.knowledge)}#places`}>לכל המקומות והאתרים בקטלוג</a>}
        </p>
      </section>
      <section class="atlas-section" aria-labelledby="מתחילים-כאן">
        <h2 id="מתחילים-כאן">מאיפה מתחילים?</h2>
        <div class="atlas-gateways">
          {gateways.map(({ title, copy, url }, index) => (
            <a class={index < 2 ? "atlas-card atlas-gateway-major" : "atlas-card"} href={url}>
              <h3>{title}</h3>
              <p>{copy}</p>
            </a>
          ))}
        </div>
      </section>
      {featured.length > 0 && (
        <section class="atlas-section" aria-labelledby="atlas-featured-routes">
          <div class="atlas-section-heading">
            <h2 id="atlas-featured-routes">מסלולים שכדאי להכיר</h2>
            <a href={href(atlasSlugs.routes)}>לכל סיורי ההליכה</a>
          </div>
          <div class="atlas-featured-routes">
            {featured.map((route) => {
              const stops = routeStopCount(route)
              const preview = routeIsPreview(route)
              return (
                <a class="atlas-card" href={href(route.slug)}>
                  <h3>{noteTitle(route)}</h3>
                  {preview && <p class="atlas-warning">גרסה מוקדמת · תנאי גישה טעונים בדיקה</p>}
                  {stops !== undefined && <p><bdi>{numberFormat.format(stops)}</bdi> תחנות</p>}
                </a>
              )
            })}
          </div>
        </section>
      )}
      <section class="atlas-section" aria-labelledby="atlas-reading">
        <h2 id="atlas-reading">לקרוא את העיר</h2>
        {feature && (
          <div class="atlas-feature">
            {jaffaGate ? (
              <figure class="atlas-feature-photo">
                <img
                  src="./assets/images/branding/jaffa-gate-two-entrances.webp"
                  alt="שער יפו המקושת משמאל והמעבר הרחב בין החומה למצודה במרכז"
                  width="1280"
                  height="585"
                  loading="lazy"
                />
                <figcaption>
                  צילום: <a href="https://commons.wikimedia.org/wiki/File:Jaffa_Gate_and_1898_breach_in_the_wall.jpg">Paul Arps</a>
                  {" · "}<a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>
                  {" · גרסה מוקטנת בפורמט WebP"}
                </figcaption>
              </figure>
            ) : <ArchArt className="atlas-feature-art" />}
            <div>
              <p class="atlas-kicker">סיפור מתוך המאגר</p>
              <h3><a href={href(feature.slug)}>{jaffaGate ? "שער יפו: שני פתחים ושני סיפורים" : noteTitle(feature)}</a></h3>
              {jaffaGate && <p>במקום שנראה היום כמו כניסה אחת נפגשות למעשה שתי כניסות שנוצרו בהפרש של מאות שנים.</p>}
            </div>
          </div>
        )}
        <ul class="atlas-topics">
          <li><a href={placeSection(themes.oldCity)}>שערי העיר העתיקה</a></li>
          <li><a href={placeSection(themes.cityCenter)}>מרכז העיר והחצרות</a></li>
          <li><a href={placeSection(themes.mountOfOlives)}>הר הזיתים ונחל קדרון</a></li>
        </ul>
      </section>
    </div>
  )
}

function KnowledgeCatalog(props: QuartzComponentProps) {
  const { knowledge, places, nature } = publicAtlas(props.allFiles)
  const placeSet = new Set(places.map(({ slug }) => slug))
  const natureSet = new Set(nature.map(({ slug }) => slug))
  const groups = [
    { id: "places", title: "מקומות ואתרים", notes: places },
    { id: "nature-notes", title: "טבע", notes: nature.filter(({ slug }) => !placeSet.has(slug)) },
    { id: "people", title: "אנשים", notes: knowledge.filter(({ slug }) =>
      slug.startsWith("70-People/") && !placeSet.has(slug)) },
    { id: "background", title: "היסטוריה, אדריכלות וערכי רקע", notes: knowledge.filter(({ slug }) =>
      !placeSet.has(slug) && !natureSet.has(slug) && !slug.startsWith("70-People/")) },
  ].filter(({ notes }) => notes.length > 0)
  return (
    <>
      <OriginalContent {...props} />
      <div class="knowledge-catalog">
        <nav aria-label="סוגי ערכים">
          <ul class="atlas-topics">
            {groups.map(({ id, title }) => <li><a href={`#${id}`}>{title}</a></li>)}
          </ul>
        </nav>
        {groups.map(({ id, title, notes }) => (
          <section class="atlas-section" aria-labelledby={id}>
            <h2 id={id}>{title}</h2>
            <ul class="knowledge-entries">
              {notes.sort((left, right) => noteTitle(left).localeCompare(noteTitle(right), "he")).map((note) => (
                <li>
                  <a href={resolveRelative(atlasSlugs.knowledge, note.slug)}>{noteTitle(note)}</a>
                  {typeof note.frontmatter?.place_access_notice === "string" &&
                    note.frontmatter.place_access_notice.trim() !== "" && (
                      <span class="atlas-place-access-icon" role="img" aria-label="בדיקת גישה לפני היציאה"
                        title="בדיקת גישה לפני היציאה">!</span>
                    )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}

function AtlasCategory(props: QuartzComponentProps) {
  const sections = props.fileData.toc?.filter(({ depth }) => depth === 0) ?? []
  const routeIndex = props.fileData.slug === atlasSlugs.routes
  return (
    <div class="atlas-category">
      {(routeIndex || sections.length > 0) && (
        <nav aria-label="מדורים בדף">
          <ul class="atlas-topics">
            {routeIndex && <>
              <li><a href="#walking-tours">סיורי הליכה</a></li>
              <li><a href="#visit-guides">מדריכי ביקור</a></li>
            </>}
            {!routeIndex && sections.map(({ text, slug }) => <li><a href={`#${encodeURIComponent(slug)}`}>{text}</a></li>)}
          </ul>
        </nav>
      )}
      {routeIndex && <NumberedRoutes {...props} />}
      <OriginalContent {...props} />
    </div>
  )
}

function PlaceContent(props: QuartzComponentProps) {
  const slug = props.fileData.slug!
  const routes = routesForPlace(slug, props.allFiles)
  return (
    <>
      <OriginalContent {...props} />
      {routes.length > 0 && (
        <section class="place-walking-routes" aria-labelledby="place-walking-routes-title" dir="rtl">
          <h2 id="place-walking-routes-title">סיורי הליכה שעוברים כאן</h2>
          <ul>
            {routes.map((route) => (
              <li key={route.slug}><a class="internal" href={resolveRelative(slug, route.slug)}>{noteTitle(route)}</a></li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}

export const EditorialContent: QuartzComponent = (props) => {
  switch (props.fileData.slug) {
    case atlasSlugs.home:
      return <EditorialHome {...props} />
    case atlasSlugs.knowledge:
      return <KnowledgeCatalog {...props} />
    default:
      if (props.fileData.slug && props.fileData.frontmatter?.type === "place") return <PlaceContent {...props} />
      return isAtlasCategory(props.fileData.slug)
        ? <AtlasCategory {...props} />
        : <OriginalContent {...props} />
  }
}
EditorialContent.css = styles

export const EditorialFolderContent: QuartzComponent = (props) =>
  props.fileData.slug === "80-Routes/index"
    ? <div class="atlas-category"><NumberedRoutes {...props} /></div>
    : <OriginalFolderContent {...props} />
Object.assign(EditorialFolderContent, OriginalFolderContent)
