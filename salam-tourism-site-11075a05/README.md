# موقع سلام للسياحة مصر

صفحة واحدة بالعربي (RTL)، أسود وأصفر، بتتظبط على الموبايل. من غير أي مكتبات خارجية ولا طلبات
على الإنترنت: الخطوط والصور كلها جوه المشروع.

## الملفات

```
index.html            الصفحة
admin/                لوحة التحكم (Decap CMS)
content/site.json     كل الكلام والصور والأسعار
assets/css/styles.css
assets/js/content.js  نسخة مولّدة من site.json (بتقراها الصفحة)
assets/js/main.js     بيرسم الصفحة من المحتوى + سلوك الصفحة
assets/img/           الصور (المرفوعة بتتحط في uploads/)
tools/build-content.mjs  بيولّد content.js من site.json
SETUP.md              خطوات التشغيل والحسابات المجانية
```

## تشغيل محلي

افتح `index.html` على طول، أو:

```
python3 -m http.server 8000
```

## النشر

شوف `SETUP.md`: GitHub + Cloudflare Pages + DecapBridge (كلهم مجانيين).
