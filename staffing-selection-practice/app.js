const sources={
  prep:{name:'נושאים למבדק ידע 1 תשפ״ז',id:'1bUf-LW8FL40rJy4YJiFzxk6mj9EXfoBL',note:'מבנה המבדק וגבולות החומר'},
  one:{name:'נושא 1 · מבוא לאיוש',id:'1Obj-XbIvPyPvOpbAn9gr8rWq6ThlQJT7',note:'הגדרה, חשיבות ומגמות'},
  two:{name:'נושא 2 · תכנון הגיוס וניתוח עיסוק',id:'1-zKr98MXaTsKEaJzinLvl7xtP5yuC-7s',note:'התאמה, KSA, מדיניות'},
  threeA:{name:'נושאים 3–4 · גיוס חדשני, חלק א׳',id:'11Yz6zrxCMD6jBvttjtprKxX6kUKLDQBC',note:'ניוד, מקורות, מיתוג ועובדים'},
  threeB:{name:'נושאים 3–4 · גיוס חדשני, חלק ב׳',id:'1xs36hHgWNqYPHR0z9wqwptrGtz26wo2f',note:'גיוס דיגיטלי ויצירתיות'},
  five:{name:'נושאים 5–7 · מיון עובדים ומנהלים',id:'1yVHCi7ORHjrsHuTJCJxaWVfWtGAxGZt-',note:'מידע ביוגרפי, ראיון ומבחנים'},
  eight:{name:'נושא 8 · בחירה ובקרת האיוש',id:'1WNSkwaopaIZb3LFd98vFm2uX4zUZccnu',note:'בחירה, מדדים והשוואה חיצונית'}
};
const topics=[
  {id:'intro',title:'יסודות האיוש',lesson:'נושא 1',src:'one',unit:1,focus:['הגדרה ותהליך האיוש','עלות תחלופה וקשרי משאבי אנוש','מגמות שוק העבודה בישראל']},
  {id:'planning',title:'תכנון הגיוס',lesson:'נושא 2',src:'two',unit:2,focus:['מטרות האיוש וסוגי התאמה','ניתוח עיסוק, KSA וניתוח ארגון','היבטים חוקיים, אתיים ושיווקיים']},
  {id:'recruitment',title:'גיוס עובדים',lesson:'נושאים 3–4',src:'threeA',unit:3,focus:['ניוד פנימי ומקורות חיצוניים','מיתוג מעסיק ו־EVP','שגרירים, רשתות חברתיות ויצירתיות']},
  {id:'selection',title:'מיון והערכה',lesson:'נושאים 5–7',src:'five',unit:4,focus:['קורות חיים ומידע ביוגרפי','סוגי ראיון ושלביו','מבחנים, Big Five ומרכז הערכה']},
  {id:'control',title:'בחירה ובקרת האיוש',lesson:'נושא 8',src:'eight',unit:5,focus:['שיטות לקבלת החלטה','טעויות בחירה','Checklist, מדדים ו־Benchmarking']}
];
const visuals=[
  ['1-11.png','רצף תהליך האיוש','one','11'],['2-04.png','מרכיבי תכנון הגיוס','two','4'],['2-08.png','ניתוח עיסוק ודרישות תפקיד','two','8'],['3a-09.png','ארבע מגמות גיוס','threeA','9'],['3a-15.png','מרכיבי הצעת הערך לעובד','threeA','15'],['5-03.png','שלבי המיון','five','3'],['5-22.png','שלבי הראיון','five','22'],['5-50.png','חמש תכונות האישיות','five','50'],['5-60.png','כלים במרכז הערכה','five','60'],['8-12.png','שלוש דרכי בקרת האיוש','eight','12']
];
// [מושג, הסבר, נושא, מצגת, שקופית, תמונת שקף]
const terms=[
 ['איוש','הבטחת מספר מתאים של עובדים בעלי האיכויות הנכונות, בתפקידים ובעיתוי המתאימים ליעדי הארגון.','intro','one','2','1-11.png'],
 ['תהליך האיוש','ניתוח צרכים ותפקיד, תכנון, גיוס, מיון, קליטה והערכת התוצאות.','intro','one','11','1-11.png'],
 ['עלות תחלופה','עלויות פרידה, מעבר, איתור מחליף, הכשרה ופער ביצוע עד להתייצבות העובד החדש.','intro','one','5–6','1-06.png'],
 ['מטרות האיוש','משיכת מועמדים מתאימים, קבלת הצעה, מהירות, עלות סבירה, הישארות ותדמית מעסיק חיובית.','planning','two','2–4','2-04.png'],
 ['התאמה לתפקיד','התאמת הידע, המיומנויות והמאפיינים של האדם למשימות ולדרישות התפקיד.','planning','two','5–7','2-05.png'],
 ['התאמה לארגון','יחסי הגומלין בין ערכי העובד וציפיותיו לבין תרבות הארגון ואופן העבודה בו.','planning','two','18–21','2-04.png'],
 ['ניתוח עיסוק','איסוף מידע שיטתי על משימות, אחריות, סביבת עבודה ודרישות המועמד בתפקיד.','planning','two','8–10','2-08.png'],
 ['תיאור תפקיד','פירוט העבודה עצמה: משימות, אחריות, ממשקים, סביבה ותקני ביצוע.','planning','two','8–9','2-08.png'],
 ['דרישות מועמד','ידע, מיומנויות, יכולות ועמדות הנדרשים לביצוע העבודה.','planning','two','9–17','2-08.png'],
 ['KSA','מסגרת לארגון ידע, מיומנויות ועמדות או יכולות הנדרשים לתפקיד.','planning','two','7, 11–17','2-08.png'],
 ['דרישת סף','תנאי הכרחי לביצוע תפקיד; יש להבחין בינו לבין יתרון שאפשר לפתח לאחר קליטה.','planning','two','17','2-17.png'],
 ['גיוס','יצירת מאגר מועמדים מתאימים למשרות קיימות או עתידיות.','recruitment','threeA','2','3a-09.png'],
 ['ניוד פנימי','קידום או מעבר רוחבי של עובדים קיימים בתוך הארגון.','recruitment','threeA','3–5','3a-05.png'],
 ['מותג מעסיק','האופן שבו עובדים ומועמדים תופסים את הארגון כמקום עבודה.','recruitment','threeA','10–14','3a-14.png'],
 ['EVP','הצעת הערך לעובד: מה הארגון מציע לו, לרבות תגמול, הטבות, פיתוח, סביבת עבודה ותרבות.','recruitment','threeA','15–16','3a-15.png'],
 ['מיתוג פנים ארגוני','התאמת ההתנהלות והחוויה של העובדים לערכים שהארגון מציג כמעסיק.','recruitment','threeA','17–18','3a-18.png'],
 ['עובדים כשגרירים','עובדים המשתפים באופן אמין את חוויית העבודה ומשפיעים על מוניטין המעסיק ועל גיוס.','recruitment','threeA','28–33','3a-32.png'],
 ['אתר קריירה','ערוץ של הארגון להצגת משרות, סביבת העבודה והגשת מועמדות נגישה ומעודכנת.','recruitment','threeB','6–7','3b-06.png'],
 ['מהימנות','מידת העקביות והיציבות של תוצאות כלי מיון.','selection','five','5','5-05.png'],
 ['תוקף','מידת הקשר של כלי המיון למה שרוצים למדוד או לנבא בעבודה.','selection','five','5','5-05.png'],
 ['שימושיות','ישימות כלי המיון מבחינת זמן, עלות, קבלה והוגנות.','selection','five','5','5-05.png'],
 ['Biodata','מידע ביוגרפי על עברו של המועמד שנאסף לצורך בחינת התאמה לתפקיד.','selection','five','8','5-08.png'],
 ['ראיון מובנה','ראיון הנשען על שאלות ואמות מידה קבועות ומאפשר השוואה שיטתית.','selection','five','21','5-21.png'],
 ['ראיון התנהגותי','שאלות על פעולה ממשית של המועמד במצב עבר הדומה לדרישות התפקיד.','selection','five','32–36','5-32.png'],
 ['ראיון מצבי','שאלות על דרך הפעולה של המועמד בתרחיש היפותטי.','selection','five','36','5-36.png'],
 ['אפקט הילה','רושם חיובי או שלילי ממאפיין אחד המשפיע על ההערכה הכוללת.','selection','five','17–20','5-17.png'],
 ['מבחן הישג','בודק ידע או ביצוע שכבר נרכשו.','selection','five','47','5-47.png'],
 ['מבחן יכולת','מנסה להעריך פוטנציאל לביצוע או ללמידה.','selection','five','47','5-47.png'],
 ['Big Five','מודל חמש תכונות: מוחצנות, יציבות רגשית או נוירוטיות, נעימות, מצפוניות ופתיחות.','selection','five','50','5-50.png'],
 ['מבחן השלכתי','מציג גירוי עמום ומבקש תגובה או פירוש שעשויים לבטא תוכן פנימי.','selection','five','52–56','5-52.png'],
 ['מרכז הערכה','שילוב תרגילים המדמים עבודה, לעיתים לצד ראיונות ומבחנים, לצפייה בהתנהגות רלוונטית.','selection','five','57–60','5-60.png'],
 ['ציון משוקלל','שיטת החלטה שבה לממדי ההערכה נקבעים משקלים שונים.','control','eight','4','8-04.png'],
 ['רף מינימום','שיטת החלטה המחייבת עמידה בסף בכל ממד קריטי, גם אם ממדים אחרים חזקים.','control','eight','5','8-05.png'],
 ['Checklist','רשימת שאלות פנימית לבדיקת ביצוע שלבי האיוש והנהלים.','control','eight','12–18','8-12.png'],
 ['מדדים כמותיים','נתונים מספריים על שלבי הגיוס והמיון ותוצאותיהם, הנבחנים לאורך זמן.','control','eight','19–21','8-20.png'],
 ['Benchmarking','השוואה ולמידה מתהליך או נוהג חיצוני, תוך בחינת התאמתו לארגון.','control','eight','22–23','8-22.png']
];
// כל שאלה נשמרת כשהתשובה הנכונה ראשונה. התצוגה מסובבת את אפשרויות התשובה.
// [נושא, שאלה, אפשרויות, הסבר, מצגת, שקופיות]
const rawQuestions=[
 ['intro','מהו איוש לפי הגדרת הקורס?',['הבטחת עובדים מתאימים במספר, בתפקיד ובעיתוי הנכונים לאורך זמן','פרסום מודעה כאשר משרה מתפנה בלבד','ביצוע מבחן אישיות לכל עובדי הארגון','קביעת שכר לאחר חתימת חוזה'],'איוש הוא תהליך מתמשך המכוון למטרות הארגון.','one','2'],
 ['intro','מהו סדר הגיוני של שלבי האיוש?',['ניתוח צרכים ותפקיד, גיוס, מיון, קליטה והערכת התהליך','קליטה, מיון, פרסום משרה ורק אז ניתוח תפקיד','מיון, תגמול, ניתוח תפקיד ופרסום','בחירה במועמד לפני הגדרת תפקיד'],'הגדרת הצורך והעבודה מנחה את הגיוס ואת המיון.','one','11'],
 ['intro','עובד עוזב זמן קצר לאחר הקליטה. מה עשוי להיכלל בעלות התחלופה?',['איתור מחליף, הכשרתו ופערי ביצוע בתקופת המעבר','רק עלות פרסום מודעת הדרושים','רק שכרו של המנהל בשבוע העזיבה','רק מחיר השאלון שמילא העובד'],'המצגת מונה עלויות פרידה, מעבר, החלפה, הדרכה וביצוע.','one','5–6'],
 ['intro','למה נתוני הערכת ביצועים יכולים לסייע לתהליך האיוש?',['הם מאפשרים לבדוק בדיעבד אם כלי המיון זיהה התאמה לתפקיד','הם מחליפים לחלוטין את ניתוח העיסוק','הם קובעים לבדם את שכר כל מועמד','הם מבטיחים שאין עוד צורך בקליטה'],'קשר בין נתוני מיון לביצוע בפועל מסייע להעריך את הצלחת ההחלטה.','one','10–11'],
 ['intro','מה עשוי ארגון לעשות מול מחסור במועמדים בעלי מיומנות מסוימת?',['להרחיב מקורות גיוס ולבחון פיתוח עובדים מבפנים','להוסיף דרישות סף שאינן קשורות לעבודה','להסתפק רק בכמות קורות החיים','לוותר על בירור דרישות התפקיד'],'שינוי בשוק מחייב התאמת ערוצי הגיוס והכישורים הדרושים.','one','14–15'],
 ['intro','מה נכון לגבי שוק העבודה המתואר במצגת?',['קיימים פערי מיומנויות והשתתפות לצד תחרות על כישורים נדרשים','כל האזורים והקבוצות נהנים מנגישות זהה למשרות','הטכנולוגיה אינה משפיעה על גיוס עובדים','היצע העובדים זהה בכל תחומי העיסוק'],'המצגת מתארת מחסור, פערי השתתפות ונגישות ושינויים טכנולוגיים.','one','14–15'],
 ['intro','מה לא מבטיח הצלחה באיוש?',['מספר גדול של פניות בלי בדיקת איכותן והתאמתן','דיוק דרישות התפקיד לפני הפרסום','בדיקת תוצאות המיון לאחר קליטה','התאמת ערוץ הגיוס לקהל היעד'],'כמות פניות לבדה אינה אומרת שהגיעו מועמדים מתאימים.','one','11–15'],
 ['intro','אילו שני משפטים נכונים? 1. איוש הוא תהליך מתמשך. 2. קליטה ובקרה הן חלק מהרצף.',['שני המשפטים נכונים','רק משפט 1 נכון','רק משפט 2 נכון','שני המשפטים שגויים'],'המצגת מציגה רצף מהגדרת הצורך ועד הערכת אפקטיביות.','one','11'],

 ['planning','מה ההבדל בין תיאור תפקיד לדרישות מועמד?',['תיאור תפקיד מפרט את העבודה; דרישות מועמד מפרטות את הנדרש מן האדם','תיאור תפקיד הוא רשימת מועמדים; דרישות מועמד הן תקציב','שניהם מסמכים זהים ואין ביניהם הבדל','דרישות מועמד מתארות רק את מיקום המשרד'],'ניתוח העיסוק מוביל לשני תוצרים משלימים.','two','8–9'],
 ['planning','מה נכלל בניתוח עיסוק?',['משימות, אחריות, סביבת עבודה ודרישות לביצוע','רק העדפת המנהל לאופי המועמד','רק צבע מודעת הדרושים','רק נתוני שכר של מחלקות אחרות'],'ניתוח עיסוק אוסף מידע שיטתי על העבודה בפועל.','two','8–10'],
 ['planning','איזו דרישה היא תנאי סף כאשר התפקיד מחייב כתיבה מקצועית עצמאית?',['יכולת כתיבה ברמה הדרושה לביצוע המשימות','העדפה למותג מחשב מסוים ללא קשר למשימות','ניסיון בענף שאפשר ללמוד לאחר קליטה','דמיון אישי למנהל המראיין'],'תנאי סף נובע מהעבודה ואינו רק מאפיין רצוי.','two','11–17'],
 ['planning','מה מבטא KSA בהקשר של דרישות התפקיד?',['ידע, מיומנויות ועמדות או יכולות רלוונטיות לביצוע','עלות, שכר ותקציב פרסום','קורות חיים, סינון ואישור','קליטה, שימור ועזיבה'],'KSA מארגן את הדרישות מן המועמד.','two','7, 11–17'],
 ['planning','מהי התאמה לארגון?',['התאמה בין ערכי האדם וציפיותיו לבין תרבות הארגון ואופן העבודה','זהות מלאה בין אישיות המועמד לזו של המנהל','עמידה רק במבחן ידע מקצועי','מגורים קרובים למשרד ללא תלות בתפקיד'],'הניתוח הארגוני עוסק בערכים, נורמות וסגנון העבודה.','two','18–21'],
 ['planning','איזו פעולה ממחישה תיאור מציאותי של העבודה?',['הצגת היתרונות וגם הקשיים הרלוונטיים בתפקיד','הבטחת תנאים שאינם קיימים כדי להגדיל פניות','הסתרת שעות העבודה עד לאחר הקליטה','פרסום יתרונות ללא בירור החוויה בפועל'],'ההיבט האתי דורש תמונה אמינה למועמד.','two','23–27'],
 ['planning','מה נכון לעשות כאשר יעד המהירות מתנגש באיכות ההחלטה?',['להגדיר את הפשרה ולבחון אילו שלבי מיון חיוניים לתפקיד','לבחור אוטומטית במועמד הראשון שפנה','להוסיף כל שלב אפשרי ללא קשר לתפקיד','לוותר על הגדרת דרישות המשרה'],'מטרות האיוש עשויות להתנגש ויש לנהל את הפשרה.','two','2–4'],
 ['planning','איזו שאלה אינה ראויה כקריטריון מיון כשהיא אינה קשורה לעבודה?',['שאלה על מאפיין אישי שאינו נדרש לביצוע התפקיד','שאלה על ניסיון בביצוע המשימה המרכזית','שאלה על הידע המקצועי הדרוש','שאלה על זמינות בשעות שנקבעו לתפקיד'],'קריטריונים צריכים להיות קשורים לתפקיד ולשוויון הזדמנויות.','two','23–24'],

 ['recruitment','מה ההבדל בין גיוס למיון?',['גיוס יוצר מאגר מועמדים; מיון מעריך ובוחר מתוכו','גיוס הוא מבחן אישיות; מיון הוא פרסום מודעה','שניהם מתייחסים רק לעובדים שכבר נקלטו','גיוס נעשה תמיד אחרי החלטת הבחירה'],'אלה שלבים עוקבים בעלי מטרות שונות.','threeA','2'],
 ['recruitment','מה דרוש למערכת ניוד פנימי יעילה?',['מידע עדכני על כישורי עובדים, פרסום משרות ומנגנון הגשת מועמדות','הסתרת משרות כדי למנוע תחרות פנימית','הסתמכות על זיכרון המנהל בלבד','ביטול האפשרות למעבר רוחבי'],'המצגת מתארת מידע על עובדים, הודעה על משרות ודרך להתמודד.','threeA','3–5'],
 ['recruitment','מהי EVP?',['הצעת הערך שהארגון נותן לעובדיו ולמועמדים מתאימים','מדד בלעדי לעלות מודעת דרושים','שם אחר לראיון מובנה','רשימת מבחנים פסיכו־מוטוריים'],'EVP כוללת תגמול, הטבות, פיתוח, סביבת עבודה ותרבות.','threeA','15–16'],
 ['recruitment','מה מגדיל את אמינות מותג המעסיק?',['התאמה בין המסר החיצוני לחוויית העובדים בפועל','הבטחה גדולה יותר גם כשהארגון אינו מקיים אותה','פרסום בכל ערוץ בלי להתחשב בקהל','התעלמות מחוות דעת עובדים'],'פער בין הבטחה למציאות פוגע במותג.','threeA','17–18'],
 ['recruitment','למה עובדים יכולים לשמש שגרירי גיוס אמינים?',['הם יכולים לתאר מניסיון אישי את חוויית העבודה בארגון','הם מחליפים כל בדיקת התאמה מקצועית','דבריהם תמיד זהים להודעת יחסי הציבור','הם פוטרים את הארגון מטיפול בחוויית העובד'],'העובד משקף חוויה ממשית, בתנאי שהארגון מטפח אותה.','threeA','28–33'],
 ['recruitment','מהו עיקרון בבחירת לוח דרושים או רשת חברתית?',['התאמת הערוץ לקהל המועמדים ומדידת איכות הפניות','בחירה אוטומטית בערוץ עם הכי הרבה משתמשים','פרסום זהה בכל ערוץ בלי בחינה','בחירה לפי העדפת המראיין בלבד'],'ערוץ נבחן לפי קהל, איכות, עלות ומהירות.','threeB','5–7, 12–18'],
 ['recruitment','מה מאפיין אתר קריירה מועיל?',['משרות מעודכנות, חיפוש והגשה פשוטים ומענה בזמן','עמוד שקשה לאתר בו משרה רלוונטית','טופס ארוך ללא אישור קבלת פנייה','תוכן שמציג רק הבטחות כלליות'],'המצגת מדגישה נגישות, עדכון ומידע אמין.','threeB','6–7'],
 ['recruitment','מהן שלוש שאלות היסוד למודעת גיוס יצירתית?',['איך ימצאו אותה, מה יגרום לקרוא, ומה ישכנע להגיש מועמדות','מי יבחן אישיות, מי יראיין, ומי יחתום','כמה שקפים יהיו, מי ידפיס, ומתי ייסגר המשרד','איזה צבע, איזה גופן, ואיזה לוגו יוצגו'],'היצירתיות מכוונת לחשיפה, קשב ופעולה של קהל היעד.','threeB','20–24'],

 ['selection','מהם שלושת הקריטריונים לאיכות כלי מיון?',['מהימנות, תוקף ושימושיות','שכר, ותק וקידום','מיתוג, שגרירים ופרסום','כמות, גודל וצבע'],'הכלי צריך להיות עקבי, רלוונטי וישים.','five','5'],
 ['selection','מבחן נותן תוצאה עקבית אך בודק תכונה שאינה קשורה לעבודה. מה חסר?',['תוקף לתפקיד המסוים','מהימנות של המדידה','אפשרות לתת ציון מספרי','אחידות של הוראות הבחינה'],'עקביות אינה מבטיחה שהמדידה רלוונטית לביצוע.','five','5'],
 ['selection','מה נכון לגבי פער תעסוקתי בקורות חיים?',['זהו נתון שאפשר לברר עניינית, לא ראיה אוטומטית לאי־התאמה','הוא מוכיח שהמועמד אינו יכול ללמוד','הוא מחייב דחייה ללא ראיון','הוא חשוב יותר מכל דרישות התפקיד'],'הסקות מקורות חיים דורשות בירור מול דרישות העבודה.','five','8–11'],
 ['selection','מה ההבדל בין ראיון מובנה לפתוח?',['מובנה משתמש בשאלות ואמות מידה קבועות; פתוח גמיש יותר','מובנה נערך רק בטלפון; פתוח רק פנים אל פנים','מובנה בודק עבר; פתוח בודק תמיד עתיד','אין הבדל בין השיטות'],'מבנה הראיון משפיע על אחידות והשוואת מועמדים.','five','21'],
 ['selection','„ספר על מקרה שבו טיפלת בלקוח כועס ומה עשית”. איזה סוג שאלה זה?',['שאלה התנהגותית על ניסיון עבר','שאלה מצביית על תרחיש עתידי','שאלה השלכתית עם גירוי עמום','שאלת כן או לא בלבד'],'ראיון התנהגותי מבקש תיאור פעולה ממשית בעבר.','five','32–36'],
 ['selection','מהו רצף שלבי הראיון?',['הכנה, פתיחה, גוף, סיום ותיעוד הערכה לאחריו','גוף, סיום, הכנה, פתיחה ותיעוד','פתיחה, הצעה סופית, גוף והכנה','מבחן, הצעה, פרסום ושיחה'],'המצגת מציגה חמישה שלבים מרגע ההכנה עד המשך הטיפול.','five','22–25, 39–42'],
 ['selection','מה כולל מודל Big Five במצגת?',['מוחצנות, יציבות רגשית, נעימות, מצפוניות ופתיחות','מהירות, גובה, גיל, ותק ושכר','ידע, ניסיון, מגורים, הופעה וקול','גיוס, מיון, קליטה, שכר ועזיבה'],'אלה חמש תכונות האישיות המוצגות במצגת.','five','50'],
 ['selection','מתי מרכז הערכה נותן מידע שימושי במיוחד?',['כשהתרגילים מדמים התנהגויות חשובות שזוהו בניתוח התפקיד','כשהתרגיל מרשים אך אינו קשור לעבודה','כשהמועמדים מקבלים רק ציון אחד ללא תיעוד','כשהוא מחליף כל הגדרת דרישות תפקיד'],'תוקף התרגילים תלוי בקשר לדרישות העבודה.','five','57–60'],

 ['control','מה מאפיין שיטת בחירה לפי רף מינימום?',['נדרשת עמידה בסף בכל ממד קריטי','ציון גבוה בממד אחד תמיד מפצה על כל חסר','כל הממדים חייבים לקבל אותו משקל','בוחרים רק לפי רושם כללי'],'סף קריטי אינו ניתן לפיצוי באמצעות חוזקה אחרת.','eight','5'],
 ['control','מהי בחירה לפי ציון מצרפי משוקלל?',['שילוב ממדי הערכה תוך מתן משקל שונה לכל אחד','דרישה לעבור רק את המבחן הראשון','בחירה לפי דמיון אישי למנהל','דירוג מועמדים לפי מועד הגשת קורות החיים'],'השיטה מחברת ציונים לפי חשיבות הממדים.','eight','4'],
 ['control','מהי טעות אפשרית בהחלטת מיון?',['קבלת מועמד שלא יצליח או דחיית מועמד שהיה מצליח','מציאת כמה מועמדים מתאימים','תיעוד אמות המידה מראש','בדיקה של כלי המיון לאחר קליטה'],'המצגת מציגה תוצאות חיוביות ושליליות, נכונות ושגויות.','eight','10'],
 ['control','מה בודקת רשימת תיוג פנימית?',['אם שלבי התהליך והנהלים בוצעו כנדרש','רק את מספר העוקבים ברשת חברתית','רק את תחושת הבטן של המראיין','רק את מיקום החברה לעומת מתחרות'],'Checklist בוחנת את ביצוע התהליך בשאלות מובנות.','eight','12–18'],
 ['control','מספר הפניות עלה אך שיעור המתאימים ירד. מה המסקנה?',['כמות הפניות לבדה אינה מדד מספק להצלחת הגיוס','הגיוס בהכרח השתפר בכל ממד','יש להפסיק למדוד שיעורי מעבר','לא צריך לבדוק את ערוץ הגיוס'],'יש לבחון מדדים כמותיים בהקשר של איכות ותוצאה.','eight','19–21'],
 ['control','מהו Benchmarking בהערכת האיוש?',['למידה והשוואה של תהליך חיצוני ובדיקת התאמתו לארגון','העתקת כל נוהל מארגון אחר ללא שינוי','שאלון כן או לא פנימי בלבד','חישוב ציון המועמד הסופי בלבד'],'השוואה חיצונית היא מקור ללמידה, אך נדרשת התאמה מקומית.','eight','22–23'],
 ['control','איזו בדיקה מתאימה להערכה כמותית פנימית?',['השוואת זמן איוש ושיעורי מעבר בין שלבים לאורך זמן','קריאת סיסמת המיתוג ללא נתונים','בחירת מועמד על סמך מראהו','העתקת כל תהליך של מעסיק אחר'],'מדדים כמותיים מתארים תוצאות ותנועה בתהליך.','eight','19–21'],
 ['control','מה נכון לגבי שלוש דרכי בקרת האיוש?',['רשימת תיוג בודקת תהליך, מדדים בודקים תוצאות מספריות, והשוואה חיצונית מספקת נקודת ייחוס','כולן מחשבות אותו ציון אישי לכל מועמד','כולן מיועדות רק לפרסום משרות','אין צורך לשלב ביניהן'],'הדרכים משלימות זו את זו ומסייעות לתיקון התהליך.','eight','12, 19–23']
];

const questions=rawQuestions.map((q,i)=>{
  const offset=i%4;
  return{id:i+1,topic:q[0],prompt:q[1],options:q[2].map((_,j)=>q[2][(j-offset+4)%4]),answer:offset,why:q[3],src:q[4],slides:q[5]};
});
const $=id=>document.getElementById(id);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const sourceUrl=key=>`https://drive.google.com/file/d/${sources[key].id}/view`;
const topicName=id=>topics.find(t=>t.id===id)?.title||id;
let progress;
try{progress=JSON.parse(localStorage.getItem('staffingPracticeProgress'))||{attempts:0,correct:0,wrong:[]}}catch{progress={attempts:0,correct:0,wrong:[]}}
let activeView='dashboard',mode='bank',filter='all',termFilter='all',query='',sessionIds=questions.map(q=>q.id),sessionAnswers={};

function saveProgress(){localStorage.setItem('staffingPracticeProgress',JSON.stringify(progress));updateProgress()}
function updateProgress(){const pct=progress.attempts?Math.round(100*progress.correct/progress.attempts):0;$('score').textContent=pct+'%';$('dashboardScore').textContent=pct+'%';$('progressFill').style.width=pct+'%';$('progress').textContent=`${progress.correct} נכונות מתוך ${progress.attempts} תשובות`}
function setView(id){activeView=id;document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.id===id));document.querySelectorAll('.nav-item[data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===id));$('pageTitle').textContent={dashboard:'מתכוננים למבדק',units:'יחידות הלימוד',termsView:'כרטיסיות מושגים',practice:'תרגול למבדק',coverage:'מקורות וכיסוי'}[id];window.scrollTo({top:0,behavior:'instant'});render()}
function goUnit(n){setView('units');requestAnimationFrame(()=>document.getElementById('unit-'+n)?.scrollIntoView({behavior:'smooth',block:'start'}))}
function renderDashboard(){$('topicCount').textContent=topics.length;$('questionCount').textContent=questions.length;$('termCount').textContent=terms.length;$('dashboardTopics').innerHTML=topics.map(t=>`<article class="topic-card"><span class="pill">${t.lesson}</span><h3>${t.title}</h3><p>${t.focus.join(' · ')}</p><button class="secondary" data-unit="${t.unit}">לימוד הנושא</button></article>`).join('');$('dashboardTopics').querySelectorAll('[data-unit]').forEach(b=>b.onclick=()=>goUnit(+b.dataset.unit))}
function renderTopics(){const headings=[...document.querySelectorAll('#guideContent h2')];$('guideToc').innerHTML=headings.map(h=>`<a href="#${h.id}">${esc(h.textContent)}</a>`).join('')}
function renderTerms(){const tags=[['all','הכול'],...topics.map(t=>[t.id,t.title])];$('termFilters').innerHTML=tags.map(([id,label])=>`<button class="chip ${termFilter===id?'active':''}" data-term="${id}">${label}</button>`).join('');const list=terms.filter(t=>(termFilter==='all'||t[2]===termFilter)&&(t[0]+' '+t[1]+' '+topicName(t[2])).includes(query));$('termList').innerHTML=list.length?list.map(t=>`<article class="term-card"><span class="pill">${topicName(t[2])}</span><h3>${esc(t[0])}</h3><p>${esc(t[1])}</p><small>${esc(sources[t[3]].name)}, שקופית ${esc(t[4])}</small><div class="actions"><details><summary class="link-button">פתח שקף רלוונטי</summary><img loading="lazy" src="assets/${t[5]}" alt="שקף ממקור ${esc(sources[t[3]].name)}" style="display:block;max-height:330px;object-fit:contain;margin-top:9px;border:1px solid var(--line)"></details><a class="link-button" href="${sourceUrl(t[3])}" target="_blank" rel="noopener">מצגת מקורית</a></div></article>`).join(''):'<div class="panel empty">לא נמצאו מושגים מתאימים.</div>';$('termFilters').querySelectorAll('[data-term]').forEach(b=>b.onclick=()=>{termFilter=b.dataset.term;renderTerms()})}
function renderSources(){$('sourceList').innerHTML=Object.entries(sources).map(([key,s])=>`<article class="source-card"><h3>${esc(s.name)}</h3><small>${esc(s.note)}</small><div class="actions"><a class="link-button" href="${sourceUrl(key)}" target="_blank" rel="noopener">פתיחת המצגת בדרייב</a></div></article>`).join('')+'<article class="source-card"><h3>ריכוז חומר הכנה למבחן</h3><small>הסיכום המלא שצירפת שולב ביחידות הלימוד</small><div class="actions"><button class="secondary" id="openGuide">קריאת הסיכום באתר</button></div></article>';$('openGuide').onclick=()=>setView('units');$('visualList').innerHTML=visuals.map(([file,label,src,slide])=>`<figure class="visual-card"><img loading="lazy" src="assets/${file}" alt="${esc(label)}"><figcaption>${esc(label)} · ${esc(sources[src].name)}, שקופית ${slide}</figcaption></figure>`).join('')}
function pickExam(){return topics.flatMap(t=>{const pool=questions.filter(q=>q.topic===t.id).sort(()=>Math.random()-.5);return pool.slice(0,2).map(q=>q.id)}).sort(()=>Math.random()-.5)}
function selectMode(next){mode=next;filter='all';query='';$('search').value='';sessionAnswers={};sessionIds=next==='exam'?pickExam():next==='wrong'?progress.wrong.filter(id=>questions.some(q=>q.id===id)):questions.map(q=>q.id);setView('practice')}
function answer(id,option){if(sessionAnswers[id]!==undefined)return;sessionAnswers[id]=option;const q=questions.find(q=>q.id===id);progress.attempts++;if(option===q.answer){progress.correct++;progress.wrong=progress.wrong.filter(x=>x!==id)}else if(!progress.wrong.includes(id))progress.wrong.push(id);saveProgress();renderQuestions()}
function renderQuestions(){const matching=questions.filter(q=>sessionIds.includes(q.id)&&(mode!=='bank'||filter==='all'||q.topic===filter)&&(q.prompt+' '+q.options.join(' ')+' '+q.why+' '+topicName(q.topic)).includes(query)).sort((a,b)=>sessionIds.indexOf(a.id)-sessionIds.indexOf(b.id));$('topicFilters').style.display=mode==='bank'?'flex':'none';$('topicFilters').innerHTML=[['all','כל הנושאים'],...topics.map(t=>[t.id,t.title])].map(([id,label])=>`<button class="chip ${filter===id?'active':''}" data-topic="${id}">${label}</button>`).join('');$('topicFilters').querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>{filter=b.dataset.topic;renderQuestions()});const answered=sessionIds.filter(id=>sessionAnswers[id]!==undefined).length;$('practiceStatus').textContent=mode==='exam'?`סימולציה · ${answered} מתוך 10 שאלות נענו. התוצאה הכוללת תופיע בסיום.`:mode==='wrong'?`תרגול טעויות · ${sessionIds.length} שאלות שנענו בעבר לא נכון`:`מאגר השאלות · ${matching.length} שאלות מוצגות מתוך ${questions.length}`;$('questionList').innerHTML=matching.length?matching.map(q=>{const choice=sessionAnswers[q.id],done=choice!==undefined;return`<article class="question-card" id="q${q.id}"><div class="q-top"><span>${mode==='exam'?'שאלה '+(sessionIds.indexOf(q.id)+1):topicName(q.topic)}</span><span>${mode==='exam'?'סימולציה':'שאלה '+q.id}</span></div><h3>${esc(q.prompt)}</h3><div class="answers">${q.options.map((o,i)=>`<button class="answer ${done?(i===q.answer?'correct':choice===i?'wrong':''):''}" data-answer="${q.id}:${i}" ${done?'disabled':''}><span class="letter">${'אבגד'[i]}</span>${esc(o)}</button>`).join('')}</div><div class="explain ${done?'visible':''}"><strong>${done?(choice===q.answer?'נכון.':'לא נכון. התשובה הנכונה היא: '+esc(q.options[q.answer])+'.'):''}</strong> ${done?esc(q.why):''}<br><a href="${sourceUrl(q.src)}" target="_blank" rel="noopener">${esc(sources[q.src].name)}, שקופיות ${esc(q.slides)}</a></div></article>`}).join(''):'<div class="panel empty">אין שאלות להצגה. אפשר לבחור נושא אחר או לאפס את החיפוש.</div>';$('questionList').querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{const [id,opt]=b.dataset.answer.split(':').map(Number);answer(id,opt)});const complete=mode==='exam'&&answered===10;$('examResult').classList.toggle('hidden',!complete);if(complete){const right=sessionIds.filter(id=>sessionAnswers[id]===questions.find(q=>q.id===id).answer).length;$('examResult').innerHTML=`<div class="result">תוצאה: ${right} מתוך 10</div><p>עברו על ההסברים בכל שאלה. אפשר להתחיל סימולציה חדשה או לתרגל טעויות.</p><button class="primary" id="again">סימולציה נוספת</button>`;$('again').onclick=()=>selectMode('exam')}}
function render(){renderDashboard();renderTopics();renderTerms();renderSources();if(activeView==='practice')renderQuestions();updateProgress()}
document.querySelectorAll('.nav-item[data-view]').forEach(b=>b.onclick=()=>setView(b.dataset.view));
$('startExam').onclick=()=>selectMode('exam');$('startUnits').onclick=()=>setView('units');$('examMode').onclick=()=>selectMode('exam');$('bankMode').onclick=()=>selectMode('bank');$('retryWrong').onclick=()=>selectMode('wrong');$('resetSession').onclick=()=>selectMode(mode);
$('clearProgress').onclick=()=>{progress={attempts:0,correct:0,wrong:[]};saveProgress();selectMode('bank')};
$('search').oninput=e=>{query=e.target.value.trim();render()};
render();
