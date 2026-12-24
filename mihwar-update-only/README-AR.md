# حزمة تحديث واجهة منصة محور

هذه الحزمة تحتوي فقط على ملفات الواجهة المحدّثة والجديدة — بدون أي مكتبات إضافية وبدون ملفات السيرفر أو قاعدة البيانات أو الملفات الشخصية.

## الملفات الموجودة داخل هذه الحزمة (11 ملفًا)

1. `client/src/pages/Home.tsx` (الرئيسية بنفس صورة الأرض الأصلية مع إضاءة نهارية حولها)
2. `client/src/styles/planetary-home.css` (إضاءة السماء النهارية حوالين الكرة الأرضية)
3. `client/src/pages/TechnicalOfficeStudioPage.tsx` (صفحة بيع كتاب المكتب الفني والذكاء الاصطناعي)
4. `client/src/pages/FounderVisionPage.tsx` (صفحة المؤسس ورؤية محور)
5. `client/src/data/founderProfile.ts` (بيانات المؤسس والمشاريع والأعمال)
6. `client/src/styles/founder-library.css` (تنسيقات صفحة المؤسس)
7. `client/src/pages/CommercialPacksPage.tsx` (صفحة الحزم والعروض التجارية)
8. `client/src/App.tsx` (المسارات الجديدة وتحويل المكرر)
9. `shared/siteSeo.ts` (بيانات البحث والروابط الرسمية)
10. `client/src/lib/siteSeo.test.ts` (اختبارات بيانات البحث)
11. `client/public/sitemap.xml` (خريطة الموقع لمحركات البحث)

## خطوتان أمان على الموقع الحقيقي قبل النشر

1. انقل ملفَي كتاب `AS-AI-TO-01-EN-REV00` بصيغتي `pdf` و `html` خارج مجلد `client/public/books/`.
2. احذف أي ملفات شخصية خاصة داخل مجلد `public/assets/aistudio/` قبل الرفع على جيت هاب.
