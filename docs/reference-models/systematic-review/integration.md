# المراجعة المنهجية · سجل الدمج

## 2026-12-07: دمج الجزء الأول «تعرّف على المنهجية»
- الدمج بطلب صاحب المنصة بعد اعتماده النسخة الثانية. النسخة الاحتياطية قبل الدمج: الفرع `backup-before-systematic-review-part-1`.
- الصفحة `/assets/modules/systematic-review-introduction`، ومصدرها `bawsala-systematic-review-intro-v2.html` دون تعديل. مفتاح التخزين المحلي `bawsala-systematic-review-intro-v1`.
- `src/redesign.js`: `PART['systematic-review']` = systematic-review-introduction، فتعرض صفحة المنهج في المكتبة زر الجزء الأول وملاحظة الأجزاء القادمة.
- `src/build.py`: نسخ الصفحة، و`partial_modules['systematic-review']` = introduction.
- تبقى حالة المنهج «قيد التطوير» حتى اكتمال الأجزاء الأربعة واعتمادها.
- المثال الممتد في الوحدة افتراضي: «فاعلية توظيف الواقع المعزز في تنمية مهارات التفكير المكاني لدى طلبة التعليم العام».

## 2026-12-08: دمج الجزء الثاني «الآليات والإجراءات»
- الدمج بطلب صاحب المنصة بعد اعتماده النسخة الثالثة (v3، بعد التحرير اللغوي والعلمي). النسخة الاحتياطية قبل الدمج: الفرع `backup-before-systematic-review-part-2`.
- الصفحة `/assets/modules/systematic-review-procedures`، ومصدرها `bawsala-systematic-review-procedures-v3.html` دون تعديل. مفتاح التخزين المحلي `bawsala-systematic-review-procedures-v1`.
- الجزء الأول صار يربط بالجزء الثاني (شريط الأجزاء وبطاقة الجزء التالي).
- `src/redesign.js`: `PART['systematic-review']` = introduction وprocedures. `src/build.py`: نسخ الصفحة، و`partial_modules` = introduction وprocedures.
- يبقى المنهج «قيد التطوير» حتى اكتمال الأجزاء الأربعة.

## 2026-12-08 — الجزء الثالث «دراسة تحت المجهر» (النسخة النهائية)
- اعتمده المالك مبدئيًا مع تحسينات لغوية وعلمية نهائية، ثم طلب دمجه.
- الملف: `src/modules/systematic-review-study.html` ← `/assets/modules/systematic-review-study` (نسخة الجهاز: `bawsala-systematic-review-study-final.html`).
- الدراسة: Anuar et al. (2026), MJLI 23(1), 139–161, CC BY 4.0. محرك «دراسة تحت المجهر» (دلفي ج3 v2) بهوية المراجعة المنهجية.
- `PART['systematic-review']` = introduction, procedures, study؛ `partial_modules` محدثة. ج1 وج2 يربطان بج3 (شريط الأجزاء + بطاقة «ابدأ الجزء الثالث» في ج2). ج4 «قريبًا». الوحدة «قيد التطوير».
- احتياطي: `backup-before-systematic-review-part-3`.
- تحقق: لا محتوى من البحث الخاص للمالك في أجزاء الوحدة الثلاثة (بحث نصي).
