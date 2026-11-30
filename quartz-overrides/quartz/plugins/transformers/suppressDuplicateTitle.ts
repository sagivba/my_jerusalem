import { Root, Heading } from "mdast"
import { toString } from "mdast-util-to-string"
import { QuartzTransformerPlugin } from "../types"

const normalize = (value: string) => value.trim().replace(/\s+/g, " ")

export const SuppressDuplicateTitle: QuartzTransformerPlugin = () => ({
  name: "SuppressDuplicateTitle",
  markdownPlugins() {
    return [
      () => (tree: Root, file) => {
        const firstContentIndex = tree.children.findIndex((node) => node.type !== "yaml")
        const first = tree.children[firstContentIndex] as Heading | undefined
        const frontmatter = file.data.frontmatter
        if (!frontmatter) return

        const heading = first?.type === "heading" && first.depth === 1 ? normalize(toString(first)) : ""
        const hebrewName = typeof frontmatter.name_he === "string" ? normalize(frontmatter.name_he) : ""
        if (frontmatter.title === file.stem) {
          frontmatter.title = hebrewName || heading || frontmatter.title
        }

        const pageTitle = normalize(frontmatter.title)
        if (!heading || !pageTitle) return
        const suffix = heading.slice(pageTitle.length).trimStart()
        const duplicatesTitle =
          heading === pageTitle || (heading.startsWith(pageTitle) && /^(?:\(|-|\u2013|\u2014|:)/.test(suffix))

        if (duplicatesTitle) tree.children.splice(firstContentIndex, 1)
      },
    ]
  },
})
