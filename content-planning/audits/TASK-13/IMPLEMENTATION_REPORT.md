# TASK-13 — הטמעת קישורים פנימיים

- תאריך: 2026-12-01.
- SHA התחלה של `main` ושל בסיס המחקר: `a33b31edf94aa11cf0da684f8cbb3666562a7b95`.
- ענף עבודה: `codex-cli/TASK-13-internal-links`.
- מקור ההחלפות: `INTERNAL_LINK_REPLACEMENTS.json` מתוך `MY_JERUSALEM_TASK-13_WORK.zip`. הרשומות עובדו לפי מזהה עולה.

| תוצאה | רשומות |
|---|---:|
| APPLIED | 110 |
| ALREADY_PRESENT | 0 |
| BLOCKED | 0 |
| סך הכול | 110 |

רשומה 9 נחסמה בסבב הראשון משום שה־JSON הצביע על `01-Destination/Stevens-Colchicum.md`. הערך כבר היה קיים בגרסת הבסיס בנתיב `60-Nature/Plants/Stevens-Colchicum.md`. בהמשך הטיפול בסתווניות ובעמק המצלבה הוטמעה ההחלפה המדויקת, עם יעד שנבדק בתוצרי הבנייה. קישור 140 הוטמע לפי ההנחיה בחבילה. תיקון G-002 מחוץ להיקף.

## אימות מקומי בסבב הראשון

- בניית Quartz v4.5.0 עם Node.js 24.22.3 עברה לפני ואחרי ההטמעה באמצעות `bash scripts/build-site.sh --concurrency 1`.
- כל 109 הקישורים החדשים הופיעו בכיתוב המאושר, פעם אחת ליעד הנכון בגוף הדף ובאינדקס הקישורים של Quartz. הטקסט הגלוי של כל 92 הדפים שהשתנו זהה לזה של גרסת הבסיס.
- נסרקו 312 קובצי HTML, 12,880 מופעי קישורים מקומיים ו־38 הפניות לתמונות מקומיות. לא נמצאו יעד או עוגן חסרים. קישור השורש מדף 404 אומת מול GitHub Pages כמפנה לכתובת השורש עם לוכסן סופי.
- רשימות 312 דפי ה־HTML ו־277 פריטי אינדקס התוכן זהות לפני ואחרי. כל 22 הטיוטות נעדרות מן התוצרים ומאינדקס התוכן.
- הסרה של תחביר ה־WikiLink החדש בכל החלפה משחזרת בדיוק את העוגן המקורי. היפוך 109 ההחלפות בסדר הפוך משחזר את 92 קובצי המקור בשלמותם. מעבר להחלפות ולתיעוד המעקב, ה־diff נקי. `git diff --check` עבר.
- כל 38 בדיקות Quartz וההתאמות למאגר עברו בהרצה באמצעות `node --import tsx --test` על קובצי הבדיקה. הפקודה `npm test` נעצרה תחילה ב־`EPERM` ביצירת שקע IPC של tsx בסביבה המקומית. בדיקת TypeScript עם `tsc --noEmit` עברה.

## אימות לאחר השלמת רשומה 9 ועדכון ערכי הסתווניות

- בניית Quartz עברה. כל 110 הקישורים שבחבילה אומתו ב־HTML ב־92 דפים עם כיתוב ויעד תואמים. הטקסט הגלוי של 92 הדפים נשאר זהה לטקסט בגרסת הבסיס.
- בסריקת 313 דפי HTML נמצאו 12,941 קישורים מקומיים ו־38 הפניות לתמונות מקומיות, ללא יעד או עוגן חסרים. כל 22 הטיוטות אינן בתוצרים. דף סתוונית ירושלים הוא הדף החדש היחיד.
- אומת שניתן להגיע מעמק המצלבה לערכים הנפרדים של שני המינים, מכל אחד מהם בחזרה לעמק, ומאינדקס הצמחייה לערך החדש.

## תוצאות לפי רשומה

| מזהה | קובץ מקור | יעד מאושר | תוצאה | פירוט |
|---:|---|---|---|---|
| 1 | `01-Destination/Armenian-Quarter.md` | `01-Destination/Dome-of-the-Rock.md` | APPLIED |  |
| 3 | `01-Destination/Batei-Broida.md` | `01-Destination/Courtyard-Neighborhoods.md` | APPLIED |  |
| 6 | `01-Destination/Benei-Hezir-Tomb.md` | `01-Destination/Absaloms-Pillar.md` | APPLIED |  |
| 7 | `01-Destination/Bethphage.md` | `01-Destination/Old-City.md` | APPLIED |  |
| 8 | `01-Destination/Bible-Hill.md` | `01-Destination/Old-City.md` | APPLIED |  |
| 9 | `01-Destination/Bible-Hill.md` | `60-Nature/Plants/Stevens-Colchicum.md` | APPLIED | הנתיב שבחבילה שויך לתיקייה שגויה. היעד הקיים והקישור אליו אומתו בבנייה. |
| 13 | `01-Destination/Courtyard-Neighborhoods.md` | `01-Destination/Even-Israel.md` | APPLIED |  |
| 14 | `01-Destination/Courtyard-Neighborhoods.md` | `01-Destination/Nahalat.md` | APPLIED |  |
| 16 | `01-Destination/Damascus-Gate.md` | `01-Destination/Jaffa-Gate.md` | APPLIED |  |
| 18 | `01-Destination/David-Tomb.md` | `01-Destination/City-of-David.md` | APPLIED |  |
| 21 | `01-Destination/Dedication-Inscriptions.md` | `01-Destination/Nahalat.md` | APPLIED |  |
| 24 | `01-Destination/Dung-Gate.md` | `01-Destination/City-of-David.md` | APPLIED |  |
| 25 | `01-Destination/Dung-Gate.md` | `01-Destination/Mughrabi-Quarter.md` | APPLIED |  |
| 26 | `01-Destination/Even-Israel.md` | `01-Destination/Nahalat.md` | APPLIED |  |
| 29 | `01-Destination/Friends-of-Zion-Museum.md` | `01-Destination/Yad-Vashem.md` | APPLIED |  |
| 30 | `01-Destination/Garden-of-Gethsemane.md` | `01-Destination/Church-of-All-Nations.md` | APPLIED |  |
| 31 | `01-Destination/Golden-Gate.md` | `01-Destination/Mount-of-Olives.md` | APPLIED |  |
| 32 | `01-Destination/Goldsmiths-Market.md` | `01-Destination/Stone-Vaults.md` | APPLIED |  |
| 33 | `01-Destination/Greek-Colony.md` | `01-Destination/Tile-Roofs.md` | APPLIED |  |
| 35 | `01-Destination/Hebrew-University-Mount-Scopus.md` | `01-Destination/National-Library-of-Israel.md` | APPLIED |  |
| 39 | `01-Destination/Jaffa-Gate.md` | `01-Destination/Old-City.md` | APPLIED |  |
| 40 | `01-Destination/Jaffa-Gate.md` | `01-Destination/Ramparts-Walk.md` | APPLIED |  |
| 41 | `01-Destination/Jaffa-Jerusalem-Railway.md` | `01-Destination/Refaim-Stream.md` | APPLIED |  |
| 43 | `01-Destination/Jewish-Quarter.md` | `01-Destination/Mughrabi-Quarter.md` | APPLIED |  |
| 45 | `01-Destination/Lions-Gate.md` | `01-Destination/Mount-of-Olives.md` | APPLIED |  |
| 46 | `01-Destination/Mazkeret-Moshe.md` | `01-Destination/Nahalat.md` | APPLIED |  |
| 47 | `01-Destination/Mekor-Baruch.md` | `01-Destination/Old-City.md` | APPLIED |  |
| 48 | `01-Destination/Mekor-Baruch.md` | `01-Destination/Davidka-Square.md` | APPLIED |  |
| 49 | `01-Destination/Mishkenot-Shaananim.md` | `01-Destination/Old-City.md` | APPLIED |  |
| 51 | `01-Destination/Mount-Scopus-Viewpoint.md` | `01-Destination/Old-City.md` | APPLIED |  |
| 52 | `01-Destination/Mount-of-Olives-Jewish-Cemetery.md` | `01-Destination/Old-City.md` | APPLIED |  |
| 53 | `01-Destination/Mount-of-Olives.md` | `01-Destination/City-of-David.md` | APPLIED |  |
| 54 | `01-Destination/Mughrabi-Quarter.md` | `01-Destination/Old-City.md` | APPLIED |  |
| 55 | `01-Destination/Muristan.md` | `01-Destination/Church-of-the-Redeemer.md` | APPLIED |  |
| 56 | `01-Destination/Muslim-Quarter.md` | `01-Destination/Via-Dolorosa.md` | APPLIED |  |
| 57 | `01-Destination/Muslim-Quarter.md` | `01-Destination/Cotton-Market.md` | APPLIED |  |
| 58 | `01-Destination/Musrara.md` | `01-Destination/Old-City.md` | APPLIED |  |
| 60 | `01-Destination/National-Library-of-Israel.md` | `01-Destination/Knesset.md` | APPLIED |  |
| 62 | `01-Destination/New-Gate.md` | `01-Destination/Christian-Quarter.md` | APPLIED |  |
| 63 | `01-Destination/New-Gate.md` | `01-Destination/Jaffa-Street.md` | APPLIED |  |
| 64 | `01-Destination/Notre-Dame-Jerusalem.md` | `01-Destination/Christian-Quarter.md` | APPLIED |  |
| 65 | `01-Destination/Ohel-Moshe.md` | `01-Destination/Nahalat.md` | APPLIED |  |
| 66 | `01-Destination/Ohel-Moshe.md` | `01-Destination/Old-City.md` | APPLIED |  |
| 70 | `01-Destination/Old-City.md` | `01-Destination/Gihon-Spring.md` | APPLIED |  |
| 71 | `01-Destination/Old-City.md` | `01-Destination/Armenian-Quarter.md` | APPLIED |  |
| 72 | `01-Destination/Old-City.md` | `01-Destination/Ramparts-Walk.md` | APPLIED |  |
| 73 | `01-Destination/Ottoman-City-Walls.md` | `01-Destination/Old-City.md` | APPLIED |  |
| 75 | `01-Destination/Rainwater-Cisterns.md` | `01-Destination/Mazkeret-Moshe.md` | APPLIED |  |
| 76 | `01-Destination/Rainwater-Cisterns.md` | `01-Destination/Nahalat.md` | APPLIED |  |
| 77 | `01-Destination/Refaim-Stream.md` | `01-Destination/Ein-Haniya.md` | APPLIED |  |
| 79 | `01-Destination/Room-of-Last-Supper.md` | `01-Destination/Stone-Vaults.md` | APPLIED |  |
| 82 | `01-Destination/Saint-Anne-Church.md` | `01-Destination/Stone-Vaults.md` | APPLIED |  |
| 83 | `01-Destination/Saint-James-Cathedral.md` | `01-Destination/Stone-Vaults.md` | APPLIED |  |
| 85 | `01-Destination/Siloam-Tunnel.md` | `01-Destination/Siloam-Inscription.md` | APPLIED |  |
| 86 | `01-Destination/Spice-Market.md` | `01-Destination/Goldsmiths-Market.md` | APPLIED |  |
| 87 | `01-Destination/Stone-Arches.md` | `01-Destination/Goldsmiths-Market.md` | APPLIED |  |
| 88 | `01-Destination/Stone-Vaults.md` | `01-Destination/Old-City.md` | APPLIED |  |
| 91 | `01-Destination/Temple-Mount.md` | `01-Destination/Dome-of-the-Rock.md` | APPLIED |  |
| 93 | `01-Destination/Ticho-House.md` | `01-Destination/Israel-Museum.md` | APPLIED |  |
| 95 | `01-Destination/Tile-Roofs.md` | `01-Destination/Mea-Shearim.md` | APPLIED |  |
| 96 | `01-Destination/Tower-of-David.md` | `01-Destination/Old-City.md` | APPLIED |  |
| 99 | `01-Destination/Wall-Builders-Garden.md` | `01-Destination/Armenian-Quarter.md` | APPLIED |  |
| 100 | `01-Destination/Western-Wall-Tunnels.md` | `01-Destination/Stone-Vaults.md` | APPLIED |  |
| 102 | `01-Destination/Western-Wall.md` | `01-Destination/Mughrabi-Quarter.md` | APPLIED |  |
| 103 | `01-Destination/Western-Wall.md` | `01-Destination/Western-Wall-Tunnels.md` | APPLIED |  |
| 104 | `01-Destination/Windows-and-Shutters.md` | `01-Destination/Zikhron-Moshe.md` | APPLIED |  |
| 106 | `01-Destination/Yemin-Moshe.md` | `01-Destination/Old-City.md` | APPLIED |  |
| 107 | `01-Destination/Zechariahs-Tomb.md` | `01-Destination/Benei-Hezir-Tomb.md` | APPLIED |  |
| 108 | `01-Destination/Zikhron-Moshe.md` | `01-Destination/Tile-Roofs.md` | APPLIED |  |
| 109 | `01-Destination/Zikhron-Moshe.md` | `01-Destination/Lemel-School.md` | APPLIED |  |
| 112 | `01-Destination/Zion-Gate.md` | `01-Destination/Armenian-Quarter.md` | APPLIED |  |
| 113 | `01-Destination/Zion-Gate.md` | `01-Destination/Jewish-Quarter.md` | APPLIED |  |
| 114 | `60-Nature/Birds/Eurasian-Coot.md` | `01-Destination/Gazelle-Valley.md` | APPLIED |  |
| 115 | `60-Nature/Birds/Eurasian-Moorhen.md` | `01-Destination/Gazelle-Valley.md` | APPLIED |  |
| 116 | `60-Nature/Birds/Spur-Winged-Lapwing.md` | `01-Destination/Gazelle-Valley.md` | APPLIED |  |
| 117 | `60-Nature/Birds/Tristrams-Starling.md` | `60-Nature/Birds/Eurasian-Blackbird.md` | APPLIED |  |
| 118 | `60-Nature/Birds/White-Throated-Kingfisher.md` | `01-Destination/Gazelle-Valley.md` | APPLIED |  |
| 119 | `60-Nature/Mammals/Green-Toad.md` | `01-Destination/Gazelle-Valley.md` | APPLIED |  |
| 120 | `60-Nature/Mammals/Levant-Water-Frog.md` | `01-Destination/Gazelle-Valley.md` | APPLIED |  |
| 121 | `60-Nature/Mammals/Mountain-Gazelle.md` | `01-Destination/Gazelle-Valley.md` | APPLIED |  |
| 122 | `60-Nature/Plants/Carob.md` | `01-Destination/Bible-Hill.md` | APPLIED |  |
| 123 | `60-Nature/Plants/Crown-Anemone.md` | `01-Destination/Gazelle-Valley.md` | APPLIED |  |
| 124 | `60-Nature/Plants/Honeysuckle.md` | `01-Destination/Gazelle-Valley.md` | APPLIED |  |
| 125 | `60-Nature/Plants/Mastic.md` | `01-Destination/Gazelle-Valley.md` | APPLIED |  |
| 127 | `60-Nature/Plants/Palestine-Oak.md` | `01-Destination/Gazelle-Valley.md` | APPLIED |  |
| 128 | `60-Nature/Plants/Persian-Cyclamen.md` | `01-Destination/Bible-Hill.md` | APPLIED |  |
| 129 | `60-Nature/Plants/Sea-Squill.md` | `01-Destination/Gazelle-Valley.md` | APPLIED |  |
| 130 | `60-Nature/Reptiles/Coin-Marked-Snake.md` | `01-Destination/Gazelle-Valley.md` | APPLIED |  |
| 131 | `60-Nature/Reptiles/Common-Chameleon.md` | `01-Destination/Gazelle-Valley.md` | APPLIED |  |
| 132 | `60-Nature/Reptiles/Common-Rock-Agama.md` | `01-Destination/Gazelle-Valley.md` | APPLIED |  |
| 133 | `60-Nature/Reptiles/Dwarf-Skink.md` | `60-Nature/Reptiles/Snake-Eyed-Lizard.md` | APPLIED |  |
| 134 | `60-Nature/Reptiles/Dwarf-Skink.md` | `01-Destination/Gazelle-Valley.md` | APPLIED |  |
| 135 | `60-Nature/Reptiles/Fan-Fingered-Gecko.md` | `01-Destination/Gazelle-Valley.md` | APPLIED |  |
| 136 | `60-Nature/Reptiles/Large-Whip-Snake.md` | `01-Destination/Gazelle-Valley.md` | APPLIED |  |
| 137 | `60-Nature/Reptiles/Levantine-Blind-Snake.md` | `01-Destination/Gazelle-Valley.md` | APPLIED |  |
| 138 | `60-Nature/Reptiles/Mediterranean-House-Gecko.md` | `01-Destination/Gazelle-Valley.md` | APPLIED |  |
| 139 | `60-Nature/Reptiles/Snake-Eyed-Lizard.md` | `01-Destination/Gazelle-Valley.md` | APPLIED |  |
| 140 | `60-Nature/Reptiles/Spur-Thighed-Tortoise.md` | `01-Destination/Gazelle-Valley.md` | APPLIED |  |
| 142 | `80-Routes/JWR-02.md` | `01-Destination/Jaffa-Street.md` | APPLIED |  |
| 143 | `80-Routes/JWR-03.md` | `01-Destination/Old-City.md` | APPLIED |  |
| 144 | `80-Routes/JWR-03.md` | `01-Destination/Jaffa-Street.md` | APPLIED |  |
| 145 | `80-Routes/JWR-06.md` | `01-Destination/Yemin-Moshe.md` | APPLIED |  |
| 146 | `80-Routes/JWR-10.md` | `01-Destination/Old-City.md` | APPLIED |  |
| 147 | `80-Routes/JWR-12.md` | `01-Destination/Jewish-Quarter.md` | APPLIED |  |
| 149 | `80-Routes/JWR-12.md` | `01-Destination/Dung-Gate.md` | APPLIED |  |
| 150 | `80-Routes/JWR-14.md` | `01-Destination/Cardo.md` | APPLIED |  |
| 151 | `80-Routes/JWR-14.md` | `01-Destination/Via-Dolorosa.md` | APPLIED |  |
| 152 | `80-Routes/JWR-24.md` | `01-Destination/Old-City.md` | APPLIED |  |
| 153 | `80-Routes/JWR-25.md` | `01-Destination/Jaffa-Street.md` | APPLIED |  |
| 155 | `80-Routes/JWR-27.md` | `01-Destination/Jaffa-Street.md` | APPLIED |  |
