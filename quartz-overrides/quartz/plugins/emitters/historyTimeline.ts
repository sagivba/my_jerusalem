import fs from "fs"
import { FilePath, joinSegments } from "../../util/path"
import { QuartzEmitterPlugin } from "../types"

// Quartz Assets strips the .html extension; publish this standalone page verbatim.
export const HistoryTimeline: QuartzEmitterPlugin = () => ({
  name: "HistoryTimeline",
  async *emit({ argv }) {
    const destination = joinSegments(argv.output, "history-timeline.html") as FilePath
    await fs.promises.mkdir(argv.output, { recursive: true })
    await fs.promises.copyFile("history-timeline.html", destination)
    yield destination
  },
})
