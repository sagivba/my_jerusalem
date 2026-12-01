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

## Stage 3 checkpoint

- Stage 2 merged in PR #41 at `b8d6ba40f65f504444360769cc4eb43f233616db`. GitHub Pages run 46620373144 passed and the live homepage counters and catalog were checked.
- Stage 3 applies the shared design to the category indexes, catalog, numbered route list, articles, route detail, tables and native Quartz search. The reading column, native TOC, Graph and Backlinks are retained where applicable. Verified and early-version route pages retain the existing Leaflet map, links, stop order and elevation profile.
- Local build, TypeScript check and 38 tests passed. 312 generated HTML paths reconcile against baseline (the catalog is the only new path). The audit checked 12,352 internal links and fragments. All 19 listed routes reconcile with the source coordinates, stop order and profile assets. The protected corpus, runtime pin, Pages workflow and build scripts match the recovery commit.
- Chromium interaction evidence covers navigation, search, Explorer, theme, TOC, Backlinks, Graph, direct links and browser history, the existing Leaflet map and elevation profiles, and reflow with 200% text sizing. Merge and live deployment are tracked by this stage's pull request.

## Acceptance follow-up

- PR #43 resolved mobile search layout, keyboard focus and route TOC contrast. Pages run 46643525801 published commit `43a23cb54a8d3708200f90cf98ad5ea228dc6a55`. Live Chromium checks verified the search at 320, 390, 800 and 1440 px in both themes, including Tab, Shift+Tab, Enter and Escape.
- This follow-up places the existing route TOC above the map and article with mobile access. Article TOCs remain in their desktop sidebar. Route content, map data and profile assets are unchanged. Publication and live checks for this follow-up are tracked in its pull request.
- The independent report also notes small chart labels on mobile (F04). That usability improvement is outside the three prioritized fixes.

## Elevation profile follow-up

- PR #44 placed route tables of contents before the map and body. The Pages deployment for `7078d4427c52987f9b4ab268d07e6a6d5d1425a3` passed, as did live checks at 320, 390, 800 and 1440 px in both themes.
- The F04 follow-up adds a keyboard-operable disclosure that expands the existing profile to its original size within a horizontal scroll region. The control is available when the profile is narrower than its original width. Markdown, explanatory text, measurements and all 19 SVG assets are preserved.
- Verify CI and Pages for the F04 pull request before creating the final design release tag.
