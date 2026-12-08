# البحث شبه التجريبي · سجل الدمج

## 2026-12-08: دمج الجزء الأول «تعرّف على المنهجية»
- الدمج بطلب صاحب المنصة بعد مراجعته النسخة الثانية. النسخة الاحتياطية قبل الدمج: الفرع `backup-before-quasi-experimental-part-1`.
- الصفحة `/assets/modules/quasi-experimental-introduction`، ومصدرها `bawsala-quasi-experimental-intro-v2.html` دون تعديل. مفتاح التخزين المحلي `bawsala-quasi-experimental-intro-v1`.
- `src/redesign.js`: صار مسار `/library/quasi-experimental` يعرض صفحة الوحدة الجديدة بدل الوحدة السابقة من الإصدار الأصلي، و`PART['quasi-experimental']` = quasi-experimental-introduction. حالة المنهج في المكتبة «قيد التطوير» حتى اكتمال الأجزاء الأربعة.
- `src/build.py`: نسخ الصفحة، و`partial_modules['quasi-experimental']` = introduction.
- لم يُعدَّل مدخل «البحث قبل التجريبي» في المكتبة ولم تُحذف ملفاته؛ التصاميم قبل التجريبية تُدرَّس داخل هذه الوحدة.
- المثال الممتد افتراضي: «أثر توظيف المحاكاة التفاعلية في تنمية مهارات التفكير العلمي لدى طالبات المرحلة المتوسطة».

## 2026-12-08: دمج الجزء الثاني «الآليات والإجراءات»
- الدمج بطلب صاحب المنصة بعد مراجعته النسخة الثانية. النسخة الاحتياطية قبل الدمج: الفرع `backup-before-quasi-experimental-part-2`.
- الصفحة `/assets/modules/quasi-experimental-procedures`، ومصدرها `bawsala-quasi-experimental-procedures-v2.html` دون تعديل. مفتاح التخزين المحلي `bawsala-quasi-experimental-procedures-v1`.
- `src/redesign.js`: `PART['quasi-experimental']` = introduction, procedures. الوحدة باقية «قيد التطوير».
- `src/build.py`: نسخ الصفحة، و`partial_modules['quasi-experimental']` = introduction, procedures.
- الجزء الأول: صار شريط الأجزاء وبطاقة نهاية الصفحة يربطان بالجزء الثاني، دون تغيير في محتواه.
