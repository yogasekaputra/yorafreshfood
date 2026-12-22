export async function testimonials(db) {
  const [[reviews], [[{ metadata }]], [[{ metadata: store }]]] =
    await Promise.all([
      db.query(
        "SELECT r.id,r.product_id,r.rating,r.truncated,r.comment_text AS comment,DATE_FORMAT(r.reviewed_at,'%Y-%m-%d') AS date FROM customer_reviews r JOIN products p ON p.id=r.product_id WHERE p.hidden=0 AND r.published=1 AND r.rating=5 ORDER BY r.reviewed_at DESC,r.id ASC LIMIT 10",
      ),
      db.query("SELECT metadata FROM import_metadata WHERE dataset='reviews'"),
      db.query("SELECT metadata FROM import_metadata WHERE dataset='store'"),
    ]);
  return {
    reviews: reviews.map((r) => ({ ...r, truncated: !!r.truncated })),
    distribution: metadata.shop_distribution,
    total: metadata.total_reviews,
    store,
  };
}
export async function catalog(db, { includeStock = false } = {}) {
  const [[rows], [images]] = await Promise.all([
    db.query(
      "SELECT p.id,p.title,p.original,p.description,p.category,p.group_name AS group_name,p.thumb,pf.filename AS photo,v.id AS vid,v.label,v.price,v.stock,v.available,v.weight_gram,v.dispatch_days,v.min_purchase_qty,v.max_purchase_qty,vf.filename AS image FROM products p JOIN variants v ON v.product_id=p.id LEFT JOIN photos pf ON pf.target=p.id LEFT JOIN photos vf ON vf.target=v.id WHERE p.hidden=0 ORDER BY p.sort_order,v.sort_order",
    ),
    db.query(
      "SELECT i.product_id,i.variant_id,i.image_role,i.local_path FROM product_images i JOIN products p ON p.id=i.product_id WHERE p.hidden=0 AND i.local_path IS NOT NULL ORDER BY i.sort_order",
    ),
  ]);
  const products = new Map(),
    variants = new Map();
  for (const {
    vid,
    label,
    price,
    stock,
    available,
    weight_gram,
    dispatch_days,
    min_purchase_qty,
    max_purchase_qty,
    image,
    group_name,
    photo,
    ...p
  } of rows) {
    if (!products.has(p.id))
      products.set(p.id, {
        ...p,
        group: group_name,
        photo: photo ? "/media/" + photo : "",
        gallery: [],
        variants: [],
      });
    const v = {
      id: vid,
      label,
      price,
      ...(includeStock ? { stock, available: !!available && stock > 0 } : {}),
      weight: weight_gram,
      days: dispatch_days,
      min: min_purchase_qty || 1,
      max: max_purchase_qty,
      photo: image ? "/media/" + image : "",
    };
    variants.set(vid, v);
    products.get(p.id).variants.push(v);
  }
  for (const i of images) {
    const p = products.get(i.product_id);
    if (!p) continue;
    if (i.image_role === "gallery") p.gallery.push(i.local_path);
    else if (i.image_role === "cover") p.cover = i.local_path;
    else variants.get(i.variant_id).image = i.local_path;
  }
  for (const p of products.values()) {
    p.photo = p.photo || p.cover || "";
    for (const v of p.variants) v.photo = v.photo || v.image || p.photo;
  }
  return [...products.values()];
}
