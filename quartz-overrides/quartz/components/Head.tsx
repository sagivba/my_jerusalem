import { i18n } from "../i18n";
import { joinSegments } from "../util/path";
import {
  CSSResourceToStyleElement,
  JSResourceToScriptElement,
} from "../util/resources";
import { googleFontHref } from "../util/theme";
import {
  QuartzComponent,
  QuartzComponentConstructor,
  QuartzComponentProps,
} from "./types";
import { unescapeHTML } from "../util/escape";
export default (() => {
  const Head: QuartzComponent = ({
    cfg,
    fileData,
    externalResources,
  }: QuartzComponentProps) => {
    const titleSuffix = cfg.pageTitleSuffix ?? "";
    const title =
      (fileData.frontmatter?.title ?? i18n(cfg.locale).propertyDefaults.title) +
      titleSuffix;
    const description =
      fileData.frontmatter?.socialDescription ??
      fileData.frontmatter?.description ??
      unescapeHTML(
        fileData.description?.trim() ??
          i18n(cfg.locale).propertyDefaults.description,
      );

    const { css, js, additionalHead } = externalResources;

    const url = new URL(`https://${cfg.baseUrl ?? "example.com"}`);
    const staticBaseUrl = `https://${cfg.baseUrl ?? "example.com"}/static`;
    const iconPath = `${staticBaseUrl}/app-icon-512-2521d933ce88.png`;
    const smallIconPath = `${staticBaseUrl}/app-icon-192-ee2c2e0d5999.png`;
    const appleTouchIconPath = `${staticBaseUrl}/app-icon-180-924e9b03fe86.png`;
    const faviconPath = `${staticBaseUrl}/favicon-8541b928a715.ico`;

    // Url of current page
    const socialUrl =
      fileData.slug === "404"
        ? url.toString()
        : joinSegments(url.toString(), fileData.slug!);

    const ogImageDefaultPath = `${staticBaseUrl}/og-image-1b58466904e1.png`;

    return (
      <head>
        <title>{title}</title>
        <meta charSet="utf-8" />
        {cfg.theme.cdnCaching && cfg.theme.fontOrigin === "googleFonts" && (
          <>
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" />
            <link rel="stylesheet" href={googleFontHref(cfg.theme)} />
          </>
        )}
        <link
          rel="preconnect"
          href="https://cdnjs.cloudflare.com"
          crossOrigin="anonymous"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />

        <meta name="og:site_name" content={cfg.pageTitle}></meta>
        <meta property="og:title" content={title} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta property="og:description" content={description} />
        <meta
          property="og:image:alt"
          content="איור של ירושלים: חומות העיר העתיקה, טחנת רוח וגשר המיתרים"
        />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image" content={ogImageDefaultPath} />
        <meta property="og:image:url" content={ogImageDefaultPath} />
        <meta name="twitter:image" content={ogImageDefaultPath} />

        {cfg.baseUrl && (
          <>
            <meta property="twitter:domain" content={cfg.baseUrl}></meta>
            <meta property="og:url" content={socialUrl}></meta>
            <meta property="twitter:url" content={socialUrl}></meta>
          </>
        )}

        <link rel="icon" type="image/x-icon" href={faviconPath} />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href={`${staticBaseUrl}/app-icon-32-f56b54f33a61.png`}
        />
        <link
          rel="icon"
          type="image/png"
          sizes="192x192"
          href={smallIconPath}
        />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href={appleTouchIconPath}
        />
        <link rel="shortcut icon" href={faviconPath} />
        <link rel="icon" type="image/png" sizes="512x512" href={iconPath} />
        <meta name="description" content={description} />
        <meta name="generator" content="Quartz" />

        {css.map((resource) => CSSResourceToStyleElement(resource, true))}
        {js
          .filter((resource) => resource.loadTime === "beforeDOMReady")
          .map((res) => JSResourceToScriptElement(res, true))}
        {additionalHead.map((resource) => {
          if (typeof resource === "function") {
            return resource(fileData);
          } else {
            return resource;
          }
        })}
      </head>
    );
  };

  return Head;
}) satisfies QuartzComponentConstructor;
