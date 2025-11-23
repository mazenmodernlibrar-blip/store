مذكرات التعديلات
- أضيفت ملفات Firebase المساعدة: JS/firebase-config.js, JS/auth.js, JS/firestore.js
- index.html تم تحديثه لتحميل SDKs وتهيئة Firebase (استبدل بيانات التهيئة في JS/firebase-config.js)
- JS/main.js الآن يحاول جلب المنتجات من Firestore ثم يعود للملف المحلي products.json
- تم عمل باك اب للملفات الأصلية في site_extracted_backup
كيفية الاستخدام:
1. افتح JS/firebase-config.js و ضع إعدادات مشروع Firebase الخاص بك.
2. قم بتمكين Authentication > Email/Password و Firestore في مشروع Firebase.
3. ارفع المجلد على استضافة (مثلاً Firebase Hosting أو GitHub Pages) أو افحص محلياً عبر HTTP server.
