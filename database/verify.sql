SELECT COUNT(*) AS products_total, SUM(hidden=0) AS public_products FROM products;
-- 54 / 53
SELECT COUNT(*) AS variants_total,SUM(stock) AS units,SUM(available) AS available_variants FROM variants;
-- 160 / 3602 / 60
SELECT COUNT(*) AS links FROM product_images;
-- 303
SELECT COUNT(*) AS shipping_settings FROM shipping_channels;
-- 480
SELECT COUNT(*) AS archived FROM archived_variants;
-- 17
SELECT COUNT(*) AS reviews_total,SUM(published) AS public_reviews,SUM(truncated) AS incomplete FROM customer_reviews;
-- 15 / 10 / 6
SELECT COUNT(*) AS private_records FROM review_private;
-- 15 (akun migrasi)
SELECT COUNT(*) AS labeled_excerpts FROM customer_reviews WHERE published=1 AND truncated=1;
-- 1
