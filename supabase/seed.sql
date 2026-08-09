-- ============================================================
-- بيانات أولية (اختياري) — لتشغيل المتجر مباشرة بعد إنشاء القاعدة
-- شغّله بعد schema.sql
-- ============================================================

insert into store_settings (store_name, logo_url, whatsapp_number, hero_title, hero_subtitle, hero_image_url)
values (
  'متجر التخرج',
  '/logo.svg',
  '9647700000000',
  'لحظة تخرجك تستحق الفخامة',
  'هوديات وسكراب طبي وأزياء تخرج مصممة بعناية، بلمسة ذهبية فاخرة',
  'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1600&auto=format&fit=crop'
)
on conflict do nothing;

insert into products (name, description, price, image_url, category, in_stock, stock_count, supports_customization, sizes, colors, is_featured)
values
  (
    'هودي التخرج الكلاسيكي',
    'هودي فاخر بخامة قطنية ثقيلة، متوفر للطباعة باسمك وسنة تخرجك',
    35000,
    'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=1200&auto=format&fit=crop',
    'hoodies', true, 12, true,
    array['S','M','L','XL','XXL'],
    '[{"name":"كحلي","hex":"#0B1E3D"},{"name":"أسود","hex":"#1C1F26"},{"name":"رمادي","hex":"#6B7280"}]'::jsonb,
    true
  ),
  (
    'سكراب طبي - طقم كامل',
    'سكراب طبي مريح وعملي، قابل لإضافة شعار الكلية أو النقابة',
    42000,
    'https://images.unsplash.com/photo-1584982751601-97dcc096659c?q=80&w=1200&auto=format&fit=crop',
    'scrubs', true, 3, true,
    array['S','M','L','XL'],
    '[{"name":"كحلي","hex":"#0B1E3D"},{"name":"أزرق سماوي","hex":"#4A90D9"},{"name":"زيتوني","hex":"#6B7A4A"}]'::jsonb,
    true
  ),
  (
    'قبعة ووشاح التخرج',
    'طقم قبعة ووشاح تخرج بلمسة ذهبية فاخرة',
    25000,
    'https://images.unsplash.com/photo-1627556592933-ffe99c1cd9eb?q=80&w=1200&auto=format&fit=crop',
    'caps', false, 0, false,
    '{}', '[]'::jsonb, true
  ),
  (
    'ميدالية التخرج الذهبية',
    'ميدالية تذكارية فاخرة تُحفر باسمك وتاريخ تخرجك',
    18000,
    'https://images.unsplash.com/photo-1607013407627-6ea62c645ba3?q=80&w=1200&auto=format&fit=crop',
    'accessories', true, 30, true,
    '{}', '[]'::jsonb, true
  )
on conflict do nothing;
