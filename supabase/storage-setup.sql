-- ============================================================
-- إعداد التخزين (Storage) لرفع صور المنتجات ولوغو المتجر
-- شغّله بعد schema.sql من SQL Editor في Supabase
-- ============================================================

-- إنشاء Bucket عام واحد لكل الصور (منتجات + لوغو المتجر)، مقسّم بمجلدات
insert into storage.buckets (id, name, public)
values ('assets', 'assets', true)
on conflict (id) do nothing;

-- القراءة العامة متاحة للجميع (الصور تظهر في متجر عام)
create policy "assets_public_read"
  on storage.objects for select
  using (bucket_id = 'assets');

-- الرفع محصور بالتاجر المسجل دخوله فقط
create policy "assets_admin_upload"
  on storage.objects for insert
  with check (bucket_id = 'assets' and auth.role() = 'authenticated');

-- التعديل (استبدال صورة بنفس الاسم) محصور بالتاجر فقط
create policy "assets_admin_update"
  on storage.objects for update
  using (bucket_id = 'assets' and auth.role() = 'authenticated')
  with check (bucket_id = 'assets' and auth.role() = 'authenticated');

-- الحذف محصور بالتاجر فقط
create policy "assets_admin_delete"
  on storage.objects for delete
  using (bucket_id = 'assets' and auth.role() = 'authenticated');

-- ============================================================
-- تنظيم الملفات المتوقع داخل الـ bucket:
-- assets/products/<uuid>.jpg   → صور المنتجات
-- assets/store/logo.png        → لوغو المتجر (اسم ثابت يُستبدل عند كل تحديث)
-- ============================================================
