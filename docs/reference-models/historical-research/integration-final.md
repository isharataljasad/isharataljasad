# البحث التاريخي · اعتماد الأجزاء الأربعة ودمجها

- التاريخ: 2026-12-02
- النسخة الاحتياطية قبل الدمج: الفرع `backup-before-historical-final`.

| الصفحة في المنصة | النسخة النهائية المعتمدة |
|---|---|
| `/assets/modules/historical-introduction` | `bawsala-historical-intro-v4.html` |
| `/assets/modules/historical-procedures` | `bawsala-historical-procedures-final.html` |
| `/assets/modules/historical-study` | `bawsala-historical-under-microscope-final.html` (v2 مع توحيد مصطلح التحقيب) |
| `/assets/modules/historical-check` | `bawsala-historical-check-understanding-final.html` (= v2) |

## تعديلات الدمج
- `src/redesign.js`: أُضيف `historical` إلى خريطة الوحدات المتاحة (AV)، فصار «متاحًا» في المكتبة ومدخل «منهجيات وأساليب بحثية أخرى» وصفحة المنهج، وأُفرغت خريطة الأجزاء الجزئية (PART).
- تفعيل زر «تحقّق من فهمك» في شريط الأجزاء في الأجزاء الثلاثة، وتحويل ملاحظة الجزء الرابع في خلاصة الجزء الثالث إلى رابط.
- مصطلح التحقيب: الجزآن الأول والثاني يستخدمان «تقسيم الزمن إلى مراحل»؛ والجزآن الثالث والرابع يعرّفانه عند أول ظهور: «تقسيم التاريخ إلى فترات (التحقيب التاريخي)».
- مفاتيح التخزين المحلي الخاصة بالموديول: `h3-*` للجزء الثالث، و`bawsala-historical-check-v1` للجزء الرابع.
