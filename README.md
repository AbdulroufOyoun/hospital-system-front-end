# نظام إدارة المستشفيات (Hospital CRM)

نظام شامل لإدارة المستشفيات والعيادات يتضمن إدارة المستخدمين والمرضى والعيادات والمواعيد.

## المميزات

- **إدارة المستخدمين**: إضافة وتعديل وإدارة المستخدمين (أطباء وموظفين)
- **إدارة المرضى**: تسجيل وإدارة بيانات المرضى والتقارير الطبية
- **إدارة العيادات**: إدارة العيادات والأطباء المرتبطين بها
- **إدارة المواعيد**: جدولة ومتابعة مواعيد المرضى
- **لوحة تحكم**: عرض إحصائيات شاملة ومخططات بيانية
- **تصدير البيانات**: تصدير البيانات إلى CSV وطباعة التقارير
- **واجهة متجاوبة**: تصميم متجاوب يعمل على جميع الأجهزة

## المتطلبات

- Node.js (الإصدار 14 أو أحدث)
- npm أو yarn
- Angular CLI

## التثبيت

1. استنساخ المستودع:
```bash
git clone <repository-url>
cd clinics_crm
```

2. تثبيت الحزم:
```bash
npm install
# أو
yarn install
```

3. إعداد ملفات البيئة:
- تأكد من وجود ملف `src/environments/environment.ts`
- قم بتحديث رابط API في الملف

4. تشغيل المشروع:
```bash
ng serve
# أو
npm start
```

5. افتح المتصفح على:
```
http://localhost:4200
```

## البناء للإنتاج

```bash
ng build --configuration production
```

## البنية

```
src/
├── app/
│   ├── components/          # المكونات المشتركة
│   │   ├── table/          # مكون الجدول
│   │   ├── side-bar/       # القائمة الجانبية
│   │   └── ...
│   ├── screens/            # صفحات التطبيق
│   │   ├── login/          # صفحة تسجيل الدخول
│   │   ├── admin-dashboard/ # لوحة التحكم
│   │   └── ...
│   ├── services/           # الخدمات
│   │   ├── API/           # خدمة API
│   │   └── export/        # خدمة التصدير
│   ├── guards/            # Route Guards
│   │   ├── auth.guard.ts  # حماية المصادقة
│   │   └── role.guard.ts  # حماية الصلاحيات
│   └── Models/            # النماذج والواجهات
├── assets/                # الملفات الثابتة
└── environments/         # ملفات البيئة
```

## API

### رابط API الافتراضي
```
http://127.0.0.1:8000/api/
```

يمكن تحديث الرابط في ملف `src/environments/environment.ts`

### Endpoints الرئيسية

- `POST /login` - تسجيل الدخول
- `POST /signUp` - تسجيل مستخدم جديد
- `GET /show_all_users` - عرض جميع المستخدمين
- `GET /show_all_patients` - عرض جميع المرضى
- `GET /show_clinic` - عرض العيادات
- `POST /add_patient_time` - إضافة موعد مريض

## الأمان

- **Route Guards**: حماية المسارات التي تتطلب تسجيل الدخول
- **Role Guards**: التحقق من صلاحيات المستخدم
- **Auth Interceptor**: إضافة التوكن تلقائياً لجميع الطلبات
- **Token Management**: إدارة آمنة لتوكنات المصادقة

## التطوير

### إضافة مكون جديد

```bash
ng generate component components/my-component
```

### إضافة خدمة جديدة

```bash
ng generate service services/my-service
```

## الاختبار

```bash
ng test
```

## المساهمة

1. Fork المشروع
2. إنشاء فرع للميزة (`git checkout -b feature/AmazingFeature`)
3. Commit التغييرات (`git commit -m 'Add some AmazingFeature'`)
4. Push إلى الفرع (`git push origin feature/AmazingFeature`)
5. فتح Pull Request

## الترخيص

هذا المشروع مرخص تحت [MIT License](LICENSE)

## الدعم

للحصول على الدعم، يرجى فتح issue في المستودع.

## المميزات المضافة

- ✅ **Toast Notifications**: نظام إشعارات حديث ومرن
- ✅ **Error Handling**: معالجة مركزية للأخطاء مع رسائل واضحة
- ✅ **Custom Validators**: validators مخصصة للتحقق من البيانات
- ✅ **Empty States**: حالات فارغة محسّنة للجداول
- ✅ **Lazy Loading**: تحميل lazy للمسارات لتحسين الأداء
- ✅ **Caching**: تخزين مؤقت للبيانات لتحسين الأداء
- ✅ **Type Safety**: تحسين type safety مع TypeScript strict mode
- ✅ **Accessibility**: دعم ARIA labels و keyboard navigation

## التحديثات القادمة

- [ ] إضافة Dark Mode
- [ ] Virtual Scrolling للجداول الكبيرة
- [ ] Unit Tests و E2E Tests
- [ ] Internationalization (i18n)
- [ ] PWA Support
