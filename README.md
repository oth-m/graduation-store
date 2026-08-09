# متجر التخرج والسكراب الطبي — الصفحة الرئيسية

## التشغيل
```bash
npm install
npm run dev
```
افتح http://localhost:3000

## البنية
- `lib/store-config.tsx` — كل بيانات المتجر (الاسم، اللوغو، واتساب) تُقرأ من هنا كـ state ديناميكي، لا يوجد شيء Hardcoded داخل المكونات. لاحقاً يُستبدل الـ useEffect بجلب حقيقي من Supabase (`store_settings`).
- `lib/sample-data.ts` — بيانات تجريبية للمنتجات والأقسام، ستُستبدل باستعلامات Supabase (`products`, `categories`).
- `lib/format-currency.ts` — تنسيق الدينار العراقي (مثال: `25,000 د.ع`).
- `components/` — Header, Hero, CategoriesGrid, FeaturedProducts, Footer.

## الهوية البصرية
- كحلي: `#0B1E3D` / `#142B52` / `#071429`
- ذهبي: `#C9A24B` / `#E4C875`
- خط العناوين: Readex Pro — خط النصوص: Tajawal
- العنصر المميز: "cord-divider" خيط ذهبي يفصل الأقسام، مستوحى من حبل التخرج (Graduation Cord)

## المرحلة 2: صفحة تفاصيل المنتج (تمت ✅)
- `app/product/[id]/page.tsx` — يجلب المنتج حسب id (جاهز للاستبدال باستعلام Supabase)
- `components/ProductCustomizer.tsx` — يحتوي كل حالة التخصيص (القياس، اللون، النص، الشعار، الكمية)
- `components/ProductGallery.tsx` — معاينة حية: النص واللون والشعار المرفوع تظهر فوق صورة المنتج مباشرة
- `components/StockIndicator.tsx` — تنبيه تشجيعي عند تبقي 3 قطع أو أقل، وكرت "نفذت الكمية" عند الصفر
- `lib/whatsapp.ts` — يبني رسالة واتساب جاهزة بكل التفاصيل ويُفتح عبر زر "طلب سريع عبر الواتساب"

## المرحلة 3: السلة والدفع (تمت ✅)
- `lib/cart-context.tsx` — حالة السلة (عناصر، كميات، حالة فتح الدرج) عبر Context عام
- `components/CartDrawer.tsx` — قائمة منسدلة تعرض المنتجات، القياسات، الأسماء المطبوعة، والإجمالي بالدينار
- `app/checkout/page.tsx` — استمارة الاسم/الهاتف/المحافظة/العنوان + اختيار الدفع (عند الاستلام / زين كاش-طيف)
- `lib/orders.ts` — ينشئ كائن الطلب (جاهز للاستبدال باستدعاء `supabase.from("orders").insert(...)`)
- `lib/whatsapp.ts` — `buildOrderNotificationLink` يرسل تفاصيل الطلب الكاملة لواتساب صاحب المتجر فور التأكيد
- `app/thank-you/page.tsx` — صفحة الشكر مع ملخص الطلب ورقمه

## المرحلة 4: قاعدة بيانات Supabase (تمت ✅)
- `supabase/schema.sql` — الجداول الثلاثة (`store_settings`, `products`, `orders`) + triggers لتحديث `updated_at` + فهارس + سياسات RLS كاملة
- `supabase/seed.sql` — بيانات أولية مطابقة لبيانات الواجهة التجريبية (اختياري)

**كيفية التشغيل:**
1. أنشئ مشروع جديد في [supabase.com](https://supabase.com)
2. من SQL Editor، الصق محتوى `supabase/schema.sql` ونفّذه
3. (اختياري) نفّذ `supabase/seed.sql` لتعبئة بيانات تجريبية
4. من Authentication → أنشئ حساب بريد إلكتروني وكلمة مرور للتاجر (هذا الحساب هو من سيدخل للوحة التحكم)
5. من Project Settings → API، انسخ `Project URL` و `anon public key` لاستخدامهما في متغيرات البيئة عند ربط الواجهة (المرحلة القادمة)

**قاعدة الحماية (RLS) بإيجاز:**
- القراءة (`select`) على `store_settings` و`products` متاحة للجميع — لأنها تُعرض في متجر عام
- الإضافة/التعديل/الحذف على الجدولين محصورة بمستخدم مسجّل دخول فقط (`auth.role() = 'authenticated'`) — أي التاجر عبر لوحة التحكم
- الزبائن يقدرون فقط `insert` صف جديد في `orders` بحالة `'جديد'`، ولا يستطيعون قراءة أو تعديل أي طلب — القراءة والتحديث محصوران بالتاجر
- هذا النموذج مصمم لتاجر واحد (Single-Tenant): أي حساب Auth يُعتبر مالك المتجر

## المرحلة 5: لوحة تحكم التاجر (تمت ✅)
- `middleware.ts` — يحمي كل مسارات `/admin/*` (عدا `/admin/login`) عبر التحقق من جلسة Supabase؛ بدون تسجيل دخول يُعاد التوجيه تلقائياً
- `app/admin/login/page.tsx` — صفحة دخول بالبريد وكلمة المرور عبر `supabase.auth.signInWithPassword`
- `app/admin/(dashboard)/layout.tsx` — Sidebar لسطح المكتب + شريط علوي للجوال، خارج نطاق صفحة الدخول (route group)
- `app/admin/(dashboard)/page.tsx` — الشاشة الرئيسية: عدد الطلبات الجديدة، إجمالي المبيعات بالدينار، والمنتجات التي أوشكت على النفاد (مباشرة من Supabase)
- `app/admin/(dashboard)/orders/page.tsx` + `components/admin/OrdersTable.tsx` — جدول الطلبات القابل للتوسيع (تفاصيل الزبون والمنتجات والطباعة) مع قائمة منسدلة لتغيير الحالة تُحدَّث فوراً في قاعدة البيانات
- صفحتا `products` و`settings` حالياً عناصر نائبة، ستُبنيان بالكامل في الخطوة القادمة

**التشغيل محلياً:**
1. انسخ `.env.example` إلى `.env.local` وعبّئ بيانات مشروع Supabase (بعد تنفيذ SQL في المرحلة 4)
2. من Supabase → Authentication → Users، أنشئ مستخدم بريد/كلمة مرور — هذا حساب التاجر
3. `npm install && npm run dev` ثم افتح `/admin/login`

## المرحلة 6: إدارة المنتجات وإعدادات المتجر (تمت ✅)
- `supabase/storage-setup.sql` — ينشئ Bucket واحد باسم `assets` (صور منتجات + لوغو) مع سياسات: قراءة عامة، ورفع/تعديل/حذف محصور بالتاجر فقط
- `lib/supabase/storage.ts` — دوال رفع صور المنتجات واللوغو إلى Supabase Storage
- `app/admin/(dashboard)/products/page.tsx` + `components/admin/ProductsManager.tsx` + `ProductForm.tsx` — إضافة/تعديل/حذف منتج، رفع صورة، تحديد السعر بالدينار، تفعيل "يدعم الطباعة والتخصيص"، وزر سريع لتحويل المنتج لـ"نفذت الكمية" أو إعادة توفيره
- `app/admin/(dashboard)/settings/page.tsx` + `components/admin/StoreSettingsForm.tsx` — تغيير اسم المتجر، رفع اللوغو، رقم الواتساب، ورابط الدومين؛ الحفظ يحدّث صف `store_settings` مباشرة
- `lib/store-config.tsx` أصبح الآن يقرأ فعلياً من Supabase (بدل البيانات الافتراضية فقط)، فأي تعديل من لوحة التحكم ينعكس فوراً على واجهة المتجر بأكملها بدون أي كود إضافي

**تشغيل إضافي مطلوب لهذه المرحلة:**
نفّذ `supabase/storage-setup.sql` من SQL Editor (بعد `schema.sql`) لتفعيل رفع الصور.

## المرحلة 7: التجهيز النهائي كمنتج White-Label (تمت ✅)
- **SEO/OpenGraph ديناميكي**: `app/layout.tsx` يبني `<title>`, `description`, و`openGraph`/`twitter` tags من `store_settings` فعلياً (مش Hardcoded) — أي متجر يشتغل بنفس الكود يطلع باسمه وصورته الصحيحة عند المشاركة
- `app/opengraph-image.tsx` — يولّد صورة مشاركة مصممة (كحلي + ذهبي + اسم المتجر) تلقائياً من بيانات المتجر الحقيقية، بدون الحاجة لرفع صورة يدوياً
- `app/robots.ts` — يمنع فهرسة `/admin` و`/checkout` و`/thank-you` في محركات البحث
- `docs/CUSTOM_DOMAIN_GUIDE.md` — خطوات ربط دومين العميل عبر Vercel (سجلات DNS، SSL تلقائي، تحديث حقل الدومين بالإعدادات)
- `docs/PROJECT_HANDOVER.md` — ترتيب نقل الملكية الكامل (GitHub، Vercel، Supabase، الدومين) + جلسة تسليم مقترحة
- `docs/QA_CHECKLIST.md` — قائمة فحص شاملة قبل البيع (تفصيل أدناه)

## الخطوات القادمة
لا توجد — المشروع مكتمل بجميع المراحل السبع ✅
3. قاعدة بيانات Supabase (SQL + RLS)
4. لوحة تحكم التاجر
5. صفحات إدارة المنتجات والإعدادات
6. SEO وربط الدومين وتسليم المشروع
"# graduation-store" 
"# graduation-store" 
