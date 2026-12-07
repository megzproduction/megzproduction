# MEGZ — Personal Portfolio (Ahmed Magdy)

موقع ثابت (HTML / CSS / JS) جاهز للرفع على GitHub Pages.

## هيكل الملفات
```
index.html                 الصفحة الرئيسية
assets/css/style.css       التصميم
assets/js/main.js          الحركات والسلايدر وصفحات المشاريع والفورم
assets/img/logo.png        اللوجو
assets/img/favicon.png     أيقونة التبويب
assets/img/projects/...    صور المشاريع (فولدر لكل مشروع)
```

## الرفع على GitHub Pages
1. أنشئ Repository جديد على GitHub (Public).
2. ارفع **محتويات** فولدر `megz-site` (مش الفولدر نفسه) بحيث يبقى `index.html` في أول الـ repo.
3. من **Settings ← Pages** اختار **Deploy from a branch**، الـ Branch: `main`، والفولدر: `/ (root)`، واضغط Save.
4. بعد دقيقة أو اتنين الموقع يظهر على `https://USERNAME.github.io/REPO/`.

## ربط الدومين (من Hostinger)
1. في **Settings ← Pages ← Custom domain** اكتب الدومين واضغط Save (سجّل الدومين في GitHub **قبل** ما تضبط الـ DNS).
2. من DNS في Hostinger:
   - أربع سجلات **A** لـ `@` بالقيم: `185.199.108.153` و `185.199.109.153` و `185.199.110.153` و `185.199.111.153`
   - سجل **CNAME** لـ `www` يشاور على `USERNAME.github.io` (من غير اسم الـ repo)
   - امسح أي سجلات A أو CNAME قديمة متعارضة.
3. استنى لحد 24 ساعة، وبعدها فعّل **Enforce HTTPS**.

## فورم Start a project
- بيبعت لإيميلك عن طريق خدمة FormSubmit (مجانية).
- أول إرسال بيوصلك إيميل تفعيل من FormSubmit: اضغط على اللينك اللي فيه، وبعدها جرّب إرسال تاني وتأكد إن الإيميل والمرفق وصلوا.
- الحد الأقصى للمرفقات 10 ميجا.

## إضافة مشروع جديد
المشاريع معرّفة في أول `assets/js/main.js` (`PROJ` للصور و`VIDS` للفيديوهات). المشاريع بتترتب من الأحدث للأقدم: أضف الجديد في **أول** القايمة.
