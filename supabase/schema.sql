-- ============================================================
-- قاعدة بيانات متجر التخرج والسكراب الطبي — Supabase
-- شغّل هذا الملف كاملاً من SQL Editor في لوحة Supabase
-- ============================================================

-- تفعيل الإضافات المطلوبة (توليد UUID)
create extension if not exists "pgcrypto";

-- دالة عامة لتحديث حقل updated_at تلقائياً عند كل تعديل
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- ============================================================
-- 1) جدول store_settings — إعدادات المتجر (اسم، لوغو، واتساب، ألوان، دومين)
-- صف واحد فقط يمثل إعدادات المتجر الحالي
-- ============================================================
create table if not exists store_settings (
  id uuid primary key default gen_random_uuid(),
  store_name text not null default 'متجر التخرج',
  logo_url text not null default '/logo.svg',
  whatsapp_number text not null default '9647700000000',
  domain text,
  primary_color text not null default '#0B1E3D',
  accent_color text not null default '#C9A24B',
  hero_title text not null default 'لحظة تخرجك تستحق الفخامة',
  hero_subtitle text not null default 'هوديات وسكراب طبي وأزياء تخرج مصممة بعناية',
  hero_image_url text,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

-- التأكد من وجود صف واحد فقط لإعدادات المتجر
create unique index if not exists store_settings_singleton on store_settings ((true));

drop trigger if exists trg_store_settings_updated_at on store_settings;
create trigger trg_store_settings_updated_at
  before update on store_settings
  for each row execute function set_updated_at();

-- ============================================================
-- 2) جدول products — المنتجات
-- ============================================================
create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  price numeric(12, 0) not null check (price >= 0), -- بالدينار العراقي، بدون كسور
  image_url text not null,
  gallery jsonb not null default '[]'::jsonb, -- صور إضافية اختيارية
  category text not null check (category in ('hoodies', 'scrubs', 'caps', 'accessories')),
  in_stock boolean not null default true,
  stock_count int not null default 0 check (stock_count >= 0),
  supports_customization boolean not null default false,
  sizes text[] default '{}',
  colors jsonb not null default '[]'::jsonb, -- [{ "name": "كحلي", "hex": "#0B1E3D" }]
  is_featured boolean not null default false,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create index if not exists idx_products_category on products (category);
create index if not exists idx_products_featured on products (is_featured) where is_featured = true;

drop trigger if exists trg_products_updated_at on products;
create trigger trg_products_updated_at
  before update on products
  for each row execute function set_updated_at();

-- ============================================================
-- 3) جدول orders — الطلبات
-- ============================================================
create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique default upper(substring(replace(gen_random_uuid()::text, '-', ''), 1, 6)),

  -- بيانات الزبون
  customer_name text not null,
  customer_phone text not null,
  governorate text not null,
  address text not null,

  -- تفاصيل الطلب والطباعة (نسخة كاملة من محتوى السلة لحظة الطلب)
  -- كل عنصر: { productId, name, price, quantity, size, colorName, customText, hasLogo, logoUrl }
  items jsonb not null,
  subtotal numeric(12, 0) not null check (subtotal >= 0),

  payment_method text not null check (payment_method in ('cod', 'zaincash')),
  status text not null default 'جديد' check (status in ('جديد', 'قيد التجهيز', 'مكتمل')),

  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create index if not exists idx_orders_status on orders (status);
create index if not exists idx_orders_created_at on orders (created_at desc);

drop trigger if exists trg_orders_updated_at on orders;
create trigger trg_orders_updated_at
  before update on orders
  for each row execute function set_updated_at();

-- ============================================================
-- 4) صلاحيات الحماية (Row Level Security)
-- المبدأ: أي زائر يقرأ المنتجات والإعدادات ويقدر يرسل طلب،
-- لكن التعديل على المنتجات/الإعدادات/حالة الطلبات محصور بحساب
-- التاجر المسجل دخوله عبر Supabase Auth (لوحة التحكم فقط)
-- ============================================================

alter table store_settings enable row level security;
alter table products enable row level security;
alter table orders enable row level security;

-- ---------- store_settings ----------
-- القراءة متاحة للجميع (لعرض اسم المتجر واللوغو والواتساب في الواجهة)
create policy "store_settings_public_read"
  on store_settings for select
  using (true);

-- التعديل محصور بالمستخدمين المسجلين دخولهم فقط (التاجر)
create policy "store_settings_admin_write"
  on store_settings for insert
  with check (auth.role() = 'authenticated');

create policy "store_settings_admin_update"
  on store_settings for update
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "store_settings_admin_delete"
  on store_settings for delete
  using (auth.role() = 'authenticated');

-- ---------- products ----------
-- القراءة متاحة للجميع (صفحة المتجر عامة)
create policy "products_public_read"
  on products for select
  using (true);

-- الإضافة/التعديل/الحذف محصور بالتاجر المسجل دخوله فقط
create policy "products_admin_insert"
  on products for insert
  with check (auth.role() = 'authenticated');

create policy "products_admin_update"
  on products for update
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "products_admin_delete"
  on products for delete
  using (auth.role() = 'authenticated');

-- ---------- orders ----------
-- أي زائر (زبون) يقدر ينشئ طلب جديد فقط، بدون قراءة أو تعديل طلبات غيره
create policy "orders_public_insert"
  on orders for insert
  with check (status = 'جديد'); -- لا يمكن للزبون إنشاء طلب بحالة غير "جديد"

-- قراءة وتعديل وحذف الطلبات محصور بالتاجر فقط (لوحة التحكم)
create policy "orders_admin_read"
  on orders for select
  using (auth.role() = 'authenticated');

create policy "orders_admin_update"
  on orders for update
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "orders_admin_delete"
  on orders for delete
  using (auth.role() = 'authenticated');

-- ============================================================
-- ملاحظة: هذا النموذج مصمم لتاجر واحد فقط (Single-Tenant).
-- أي مستخدم يسجل دخول عبر Supabase Auth يُعتبر "التاجر" ويملك صلاحية كاملة.
-- لا تُنشئ حسابات Auth إضافية إلا لفريق التاجر نفسه.
-- ============================================================
