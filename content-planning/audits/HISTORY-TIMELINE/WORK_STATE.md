# Historical Timeline v0.1 Beta

- 2026-12-05 — הורחבו האולמות הקיימים `#first` ו־`#babylon`. ההרחבה כוללת את המחקר על הביצורים, מפעלי המים והחיים בעיר, וכן את חורבן ירושלים, ההמשכיות ביהודה וחיי הגולים. נשמרו התמונות הקיימות, הקרדיטים ומנגנון הגיבוי; הצעות לנכסים חדשים לא הוטמעו.

עדכון 14.12.2026 - [דוח קבלה ותוצאות בדיקות](BETA-ACCEPTANCE-2026-12-14.md). המפה של 1858 שוב משובצת באולם העות'מאני. ששת הנכסים מהסבב הקודם תועדו והועלו במסגרת PR #72. התיעוד להלן מתאר את מצבם בסבב ההוא.

The original HTML and manifest in this directory preserve the v4 snapshot. The active page is `quartz-overrides/history-timeline.html`. The snapshot began at `8a5b1894`. On 2026-12-04, `timeline/madaba-verified-source-20261204` was one commit ahead of `main` and two behind. The verified Madaba photograph from `ca4d353` was carried forward onto `main` (`6ce96d5`) with the other image updates.

## Image verification · 2026-12-04

The six selected files returned HTTP 200, decoded as images and were inspected visually. The page credits and `assets/licenses/images.yml` record the source, creator and license.

| Timeline section | Media, credit and rights | Historical fit and decision |
| --- | --- | --- |
| Babylonian destruction | [PLOS ONE Fig. 3](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0266085#pone-0266085-g003), PNG 2250 × 1627. Dafna Gazit / Israel Antiquities Authority, in Amir et al. (2022), CC BY 4.0. | Restored storage jars from Structure 17049, Area U, in the Jerusalem destruction layer. The figure credits the photographer and carries no separate rights restriction. [PLOS licensing policy](https://journals.plos.org/plosone/s/licenses-and-copyright). |
| Persian | [Yehud coin photograph](https://commons.wikimedia.org/wiki/File:JUDAEA,_Persian_Period._Anonymous._Circa_375-332_BCE.jpg), JPEG 800 × 394. Classical Numismatic Group, Inc., CC BY-SA 2.5, with permission recorded by Wikimedia VRT. | Replaces the modern drawing with both faces of the silver half-gerah, dated c. 375–332 BCE in [the CNG catalogue](https://www.cngcoins.com/Coin.aspx?CoinID=175477). |
| Hellenistic and Hasmonean | [Alexander Jannaeus bronze prutah](https://commons.wikimedia.org/wiki/File:Alexander_Jannaeus_coin.JPG), JPEG 1274 × 616. Atzmonit, Itamar Atzmon Collection, CC BY-SA 4.0. | The [wall photograph](https://commons.wikimedia.org/wiki/File:Old_City_wall_layers.jpg) opened and its credit and CC BY-SA 4.0 license were confirmed. The identification of the exact masonry in the photo could not be verified independently. The alternative shows a Hasmonean coin with a palaeo-Hebrew inscription and paired cornucopias. [Field report, catalogue entry 11](https://bethsaidaarchaeology.org/wp-content/uploads/2017/01/bethsaida-2013-field-report.pdf#page=115). |
| Roman | [Old gate beneath Damascus Gate](https://commons.wikimedia.org/wiki/File:Old_Gate_beneath_Damascus_Gate.jpg), JPEG 960 × 640. Davidbena, CC BY-SA 4.0. | The photo shows the surviving gateway below the Ottoman gate. The excavated structure is associated with Roman Aelia Capitolina. [Archaeology in Jerusalem](https://www.gov.il/en/pages/archeology-in-jerusalem). |
| Byzantine | [Jerusalem in the Madaba mosaic](https://commons.wikimedia.org/wiki/File:Madaba_Jerusalem_Mosaic.jpg), JPEG 960 × 640. David Bjorgen, CC BY-SA 2.5. | The sixth-century depiction was visually verified in the prior session and reopened. The 1024px URL returned HTTP 400. The original returned HTTP 200, then 429 during repeated external requests. The page uses the separately opened 960px preview listed by Commons. [National Library of Israel record](https://www.nli.org.il/en/manuscripts/NNL_ALEPH990023698130205171/NLI). |
| Ottoman | [Van de Velde's 1858 map](https://commons.wikimedia.org/wiki/File:National_Library_of_Israel_-_Carel_Willem_Meredith_van_de_Velde_Plan_of_the_town_and_environs_of_Jerusalem.jpg), original JPEG 2660 × 2041. C. W. M. van de Velde, Eran Laor Cartographic Collection, National Library of Israel, public domain (PD-Art). | The map depicts Jerusalem and its surroundings in 1858. The 781px URL returned HTTP 400. The page uses the original scan so the source remains readable. [National Library record and reuse terms](https://www.nli.org.il/en/maps/NNL_MAPS_JER990023681940205171/NLI). |

The previous review matched 35 destination links to the content backlog and recorded 11 previously licensed images. The 1946 map and the hidden schematic comparison are outside this image batch.

## Build and browser checks

Quartz v4.5.0 built twice with concurrency 1. On both builds the standalone output matched the source byte for byte and the homepage linked to it.

All 36 same-site links in the built timeline resolved. Chromium 158 checked the full page at 320, 390, 768 and 1280 px in both light and dark mode. All six added images rendered in each size/theme combination using the downloaded source bytes. With image requests deliberately blocked, the illustration or map placeholder appeared in each case. The test also exercised the period panels, table of contents and theme toggle. No horizontal document overflow or JavaScript exceptions were detected.

A direct browser check at 390 px in light mode loaded all six additions. Wikimedia rate-limited some repeated live requests during QA. The existing Cotton Market image returned HTTP 429 on refetch and used the fallback during the direct browser check. The branch retains external delivery and the established fallback.

## Synchronization with current main · 2026-12-04

The PR's HTML changes overlapped newer edits to the timeline. Ported only the thirteen media and credit replacements onto main at `31224c1`; reversing those replacements reproduces main's original HTML byte for byte, preserving the expanded Bronze Age hall and later link removals. The 1858 map retains its existing position in the map comparison after the Madaba exhibit.

Reopened all six source pages and decoded all six media responses (HTTP 200). Two consecutive Quartz builds passed, with the standalone output matching the source and linked from the homepage. Checked all internal timeline links and fragment IDs. Chromium rendered all six assets at 320, 390, 768 and 1440 pixels using the retrieved source bytes. Blocking image requests at 390 pixels confirmed the illustrations or map fallbacks; the page showed no horizontal overflow or script errors in these checks.
