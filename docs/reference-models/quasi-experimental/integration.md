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

## Part 3: study under the microscope (8 December 2026)
- Approved final version (after the owner's scientific, language and design review) integrated as `/assets/modules/quasi-experimental-study`; source `src/modules/quasi-experimental-study.html`.
- Study: Naccache & Talkhan (2026), Education and Information Technologies 31:9219–9242, CC BY 4.0 (licence statement on p. 9240; publisher page not reachable at review time).
- Parts 1 and 2 now link to Part 3 (parts bar; Part 2 end card). `PART` and `partial_modules` list three parts; Part 4 remains "قريبًا".
- Backup branch: `backup-before-quasi-experimental-part-3`.

## 2026-12-08: دمج الجزء الرابع «تحقّق من فهمك» وإغلاق الوحدة
- الدمج بطلب صاحب المنصة بعد اعتماده النسخة النهائية. النسخة الاحتياطية قبل الدمج: الفرع `backup-before-quasi-experimental-part-4`.
- الصفحة `/assets/modules/quasi-experimental-check`، ومصدرها `bawsala-quasi-experimental-check-final.html` دون تعديل. مفتاح التخزين المحلي `bawsala-quasi-experimental-check-v1`.
- `src/redesign.js`: الوحدة في `AV` بأجزائها الأربعة، و`PART={}`؛ الحالة في المكتبة «متاح». أُزيل الرابط المكرر للوحدة من سطر «متاح حاليًا».
- مدخل «البحث قبل التجريبي» حُذف من قائمة المكتبة تنفيذًا لقرار صاحب المنصة: التصاميم قبل التجريبية تُدرَّس داخل هذه الوحدة. المسار القديم `/library/pre-experimental` يعرض وحدة البحث شبه التجريبي.
- `src/build.py`: نسخ الصفحة، ونقل الوحدة إلى `modules` بأربعة أجزاء، و`partial_modules={}`.
- توحيد المصطلح: «التعيين العشوائي» بدل «التوزيع العشوائي» في الجزء الأول، و«المعاينة العشوائية» بدل «الاختيار العشوائي للعينة»؛ وحُذفت ملاحظة الجزء الثاني عن تسمية الجزء الأول. لا تغيير آخر في محتوى الأجزاء.
- الأجزاء الثلاثة الأولى تربط بالجزء الرابع في شريط الأجزاء.
