# ביקורת רישוי תמונות ותרשימי גובה

**מועד הבדיקה** 2 בדצמבר 2026

**גרסת בסיס** [`033d323` בענף `main`](https://github.com/sagivba/my_jerusalem/commit/033d323f118f77a106172dc4f10813ec2142614a)

**תוצאות לפי נכס** [ASSET_RESULTS.csv](ASSET_RESULTS.csv) כולל 237 שורות עם המקור, הרישיון, הייחוס, עדות מהאתר החי ותוצאת הבנייה. עמודת `commons_revision` מזהה את גרסת דף הקובץ שנבדקה. אפשר לפתוח אותה באמצעות `https://commons.wikimedia.org/w/index.php?oldid=<revision>`.

| סוג נכס | במלאי | אומתו | תוקנו | הוסרו |
|---|---:|---:|---:|---:|
| צילומים במרשם | 213 | 213 | 53 שורות קרדיט | 0 |
| תרשימי גובה | 24 | 24 | 24 תרשימים ו־24 דפי מסלול | 0 |
| **סך הכול** | **237** | **237** | **77 נכסים** | **0** |

## Copernicus GLO-30

התרשימים מתבססים על דגימת Copernicus WorldDEM‑30 לאורך המסלול והמרתה לפרופיל גובה. סעיף 6(b) לרישיון דורש נוסח ייחוס לנתונים שעובדו. סעיף 6(c) דורש משפט מפורש על הגבלת האחריות בהפצה לציבור, ומאפשר לתרגם אותו. סעיף 7 קובע שהנתונים מסופקים כפי שהם והשימוש בהם באחריות המשתמש. המקורות הם [הרישיון הרשמי COP-DEM-GLO-30-F](https://documentation.dataspace.copernicus.eu/APIs/SentinelHub/Data/DEM/resources/license/License-COPDEM-30.pdf) ו[דף הנתונים ב־Copernicus Data Space](https://doi.org/10.5270/ESA-c5d3d65).

באתר החי נפתחו כל 24 דפי המסלול וכל 24 קובצי ה־SVG. בקובצי ה־SVG שפורסמו חסרו נוסח הייחוס המלא ומשפט הגבלת האחריות. בענף נוספו ההודעות בתוך כל SVG ובסמוך לתרשים בדף המסלול, לצד קישור לרישיון. הבדיקה מול הבסיס אימתה שקואורדינטות התרשימים ותוכן המסלולים נשמרו.

## צילומים

- לכל 213 הרשומות נבדקו דרך [Wikimedia Commons API](https://commons.wikimedia.org/w/api.php?action=help&modules=query%2Bimageinfo) פרטי הקובץ העדכני, שם היוצר, נוסח הייחוס, רישיון השימוש, שדה `Restrictions` וגרסת דף הקובץ. נתוני API חסרים או עמומים הוצלבו עם טקסט דף הקובץ ומקור ההעלאה. כל 213 קישורי המדיה התאימו לקבצים שזוהו ב־API, כולל קישורים לתמונות ממוזערות.
- בכל 213 דפי האתר החי נמצאה התמונה הרשומה עם טקסט חלופי וקישורים תואמים לדף הקובץ ולרישיון. הבדיקה לייחוס מול הרישיון העלתה פערים שתוקנו בענף. ה־HTML שנבנה נבדק שוב מול המרשם המעודכן.
- תוקנו איות ושמות יוצרים, נוספו בעלי קרדיט ונוסחי ייחוס ייעודיים, והוטמעו כותרות צילומים כאשר נמצאה כותרת שסופקה ברישיונות שבהם היא נדרשת. לדוגמה, ייחוס ל־PikiWiki כשנדרש, קרדיט הכולל את אלבטרוס לצילום הספרייה הלאומית, והוספת הייחוס המבוקש לצילומי Andrew Shiva. תוויות CC0 אוחדו ל־CC0 1.0. [הנחיות הייחוס של Creative Commons](https://wiki.creativecommons.org/Best_practices_for_attribution).
- במקרה של צילום הר הצופים, העלאת המקור והצהרת הרישוי של Milan.sk מופיעות ב[גרסה הראשונה](https://commons.wikimedia.org/w/index.php?oldid=2654725), והמעבר ל־CC BY‑SA 3.0 מתועד ב[גרסת ההסבה](https://commons.wikimedia.org/w/index.php?oldid=23712062). בקרדיט לצב היבשה, שם היוצר מופיע בטקסט הגרסה גם כששדה `Artist` ריק.
- ביצירת Matson נשמר הבסיס לנחלת הכלל של Commons, והצלבת [קטלוג Library of Congress](https://www.loc.gov/pictures/item/2019697127/) העלתה שאין מגבלות פרסום ידועות. לצילום Mapillary נוספו קישורים למקור וליוצר לפי [הנחיות Mapillary](https://help.mapillary.com/hc/en-us/articles/115001770409-CC-BY-SA-license-for-open-data).
- שדה ההגבלות הייעודי ב־Commons היה ריק בכל 213 הרשומות. נבדקו גם תבניות הרישוי והערות ההרשאה בכל גרסה. בדיקת זכויות זו מתייחסת לתמונות כפי שהן משולבות באתר ולמידע הזמין במקורות. זכויות נלוות כגון פרטיות או סימני מסחר עשויות להיות תלויות בשימוש אחר בנכס. [הנחיות Commons לשימוש חוזר](https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia).

## רישיונות ומעמדי זכויות

| רישיון או מעמד | נכסים | תנאי שימוש מרכזיים |
|---|---:|---|
| [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | 93 | ייחוס, תיעוד שינויים ושיתוף עיבוד ברישיון תואם |
| [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) | 53 | ייחוס, כותרת אם סופקה ושיתוף עיבוד ברישיון תואם |
| [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) | 4 | ייחוס, כותרת אם סופקה ושיתוף עיבוד בהתאם לתנאי הגרסה |
| [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | 14 | ייחוס ותיעוד שינויים |
| [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) | 5 | ייחוס וכותרת אם סופקה |
| [CC BY 3.0 PL](https://creativecommons.org/licenses/by/3.0/pl/) | 2 | ייחוס לפי הגרסה הפולנית |
| [CC BY 2.5](https://creativecommons.org/licenses/by/2.5/) | 22 | ייחוס וכותרת אם סופקה |
| [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | 10 | ייחוס וכותרת אם סופקה |
| [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | 6 | ייחוס לידיעה |
| Public domain | 3 | שחרור לנחלת הכלל בידי היוצר. הבסיס הפרטני מופיע בדוח הנכסים |
| [Public domain, PD-Matson](https://commons.wikimedia.org/wiki/Template:PD-Matson) | 1 | תיעוד Commons ו־Library of Congress מפורט בדוח הנכסים |
| [COP-DEM-GLO-30-F](https://documentation.dataspace.copernicus.eu/APIs/SentinelHub/Data/DEM/resources/license/License-COPDEM-30.pdf) | 24 | ייחוס לנתונים שעובדו והודעת הגבלת אחריות |

## אימות וחסמים

בדיקות Quartz עברו (38 מתוך 38). בניית Quartz v4.5.0 הפיקה 353 קבצים, ובדיקת התוצרים אימתה 213 קרדיטים ו־24 תרשימים ודפי מסלול. `git diff --check` עבר.

- שלושה קישורי Flickr מקוריים החזירו 404. רישוי הצילומים אומת לפי בדיקות Flickr מתועדות ב־Commons. דוח הנכסים מקשר גם לכתובות המקור.
- כותרת המקור של Flickr לצילום שער ציון מכנה אותו Dung Gate. דף הקובץ של Commons מזהה אותו כשער ציון, והקרדיט מציג את שם הצילום ככותרת שסיפק הצלם.
- השוואת האתר החי מייצגת את מצב הפרסום לפני תיקוני הענף. התיקונים אומתו בתוצר הבנייה. הופעתם באתר החי תלויה במיזוג ובפרסום GitHub Pages.
