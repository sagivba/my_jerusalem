# My Jerusalem Design System v1

- Baseline: `V0.1.0` at `a39378fc040fa670fa96788312ca3a065d267074`, verified on GitHub. This is the owner-provided recovery tag.
- Baseline build: Node 24.22.3, Quartz 4.5.0, 311 emitted HTML paths, 19 numbered public routes. Pages run 46615348257 passed.
- Stage 1: design tokens, shared header and footer, navigation, RTL, search, dark mode, Explorer, and skip link. Local build and 36 Quartz utility tests passed. Chromium responsive, theme, navigation and keyboard checks passed. HTML inventory and route order reconciled against baseline. GitHub Actions and live publication are tracked by this stage's pull request.
- Stage 2: home and public knowledge catalog pending. Start from the merged Stage 1 revision. Derive counts from the filtered Quartz data. Reuse the route index predicate. Verify actual emitted counts, featured routes, and homepage links.
- Stage 3: internal page templates pending. Preserve canonical links, anchors and route data. Run the full release QA and verify publication from the final merge.

## Stage 2 checkpoint

- Stage 1 merged in PR #40 at `ff28fb9ba4f410eebe06809bd1b1ab73f7c74498`. GitHub Pages run 46619206059 passed and the live home HTML contained the new header, main and footer.
- Stage 2 local checks passed. The canonical data used for the home and catalog contains 248 knowledge notes, 175 places, 19 routes and 61 nature notes. The built catalog contains exactly 248 unique matching links. All 21 home links resolve, including the five Destination section anchors. The numbered route list retains the same 19 route IDs.
- Quartz Node 24 build passed. All 38 utility and atlas fixture tests passed. A separate throwaway build included one eligible note and excluded one draft, with the corresponding dashboard, catalog and search-index changes. Chromium checked both themes at 320, 360, 390, 768, 800, 1024, 1200 and 1440 px.
- Next: verify this PR's CI and deployment, then continue to internal templates against the deployed revision.
