# المراجعة المنهجية · سجل الدمج

## 2026-12-07: دمج الجزء الأول «تعرّف على المنهجية»
- الدمج بطلب صاحب المنصة بعد اعتماده النسخة الثانية. النسخة الاحتياطية قبل الدمج: الفرع `backup-before-systematic-review-part-1`.
- الصفحة `/assets/modules/systematic-review-introduction`، ومصدرها `bawsala-systematic-review-intro-v2.html` دون تعديل. مفتاح التخزين المحلي `bawsala-systematic-review-intro-v1`.
- `src/redesign.js`: `PART['systematic-review']` = systematic-review-introduction، فتعرض صفحة المنهج في المكتبة زر الجزء الأول وملاحظة الأجزاء القادمة.
- `src/build.py`: نسخ الصفحة، و`partial_modules['systematic-review']` = introduction.
- تبقى حالة المنهج «قيد التطوير» حتى اكتمال الأجزاء الأربعة واعتمادها.
- المثال الممتد في الوحدة افتراضي: «فاعلية توظيف الواقع المعزز في تنمية مهارات التفكير المكاني لدى طلبة التعليم العام».
