# Quartz build model

הטמפלייט משתמש ב־Quartz `v4.5.0` כ־runtime pinned ולא שומר עותק מלא של Quartz בתוך ה־repository.

בזמן build:

1. `scripts/prepare-quartz.*` מוריד את `jackyzha0/quartz` בגרסה `v4.5.0` אל `.quartz-runtime/`.
2. קבצי `quartz-overrides/` מועתקים מעל ה־runtime.
3. ה־Vault שבשורש מועתק זמנית ל־`.quartz-runtime/content/`.
4. `00-Index/Home.md` משמש גם כ־`content/index.md`.
5. Quartz בונה את האתר אל `.quartz-runtime/public/`.

`.quartz-runtime/` נמצא ב־`.gitignore`; הוא אינו מקור אמת ואפשר למחוק אותו בכל עת.

## Build מקומי

Linux / WSL / macOS:

```bash
bash scripts/build-site.sh
bash scripts/serve-site.sh
```

PowerShell:

```powershell
.\scripts\build-site.ps1
.\scripts\serve-site.ps1
```

לבנייה מקומית כמו ב־GitHub Actions, השתמשו ב־Git, ב־Node.js 24 LTS וב־npm שמגיע איתו.


Permanent version pin: `QUARTZ_VERSION`. `QUARTZ_VERSION` in the environment can override it for one validation run.

## מפה אינטראקטיבית

הרכיב `CityMap` מציג מפת עיר ומפות קומפקטיות לפי הגדרות העיר שמועברות אליו ב־`quartz.layout.ts`. לשימוש ברומא או ב־Template V2, העבירו את הרכיב, סגנונותיו וקוד המפות המשותף, והחליפו את המתאם `jerusalemMap.ts` בנתוני העיר ובדף המפה שלה.

סקריפטי ההכנה מעתיקים את נתוני ירושלים המאומתים אל סביבת הבנייה. הרכיב משלב רשומות שתואמות לדפים ש־Quartz מפרסם. הקואורדינטות להצגה מגיעות מ־`site_location`. המתאם מקבל יעדי ניווט מפורשים מתוך `recommended_navigation` ומשאיר את תיאורי הכניסה כטקסט.

### Place-to-route links

The links at the bottom of a published place page are built from routes in the
public route index. Use `route_map.stops[].page` for named stops; for a place
the written directions explicitly pass through without marking a stop, add its
note slug to the route's optional `route_passes_places` list. Use the full
vault slug if a basename is ambiguous. Do not add nearby places or references
that are merely mentioned. Do not maintain a second list on individual place pages.


### Walking tours and visit guides

The public route index, homepage metrics, folder index and place-to-route links
use the same classification in `atlasData.ts`. Published route notes (`draft: false`)
are walking tours only with R3/R4 readiness, `route_map.verified: true`, no preview
flag and no explicit visit-guide mode. All other published route notes are visit
guides; drafts remain excluded. An access notice does not change this classification.
Map rendering uses the original explicit map-mode flags, so a preliminary or
orientation map is not altered by the reader-facing label.
