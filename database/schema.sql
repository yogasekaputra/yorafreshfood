SET NAMES utf8mb4;
CREATE TABLE products (
 id BIGINT PRIMARY KEY, title TEXT NOT NULL, original TEXT NOT NULL, category VARCHAR(255) NOT NULL,
 hidden BOOLEAN NOT NULL, sort_order INT NOT NULL,
 group_name VARCHAR(80) NOT NULL, description TEXT NOT NULL, thumb VARCHAR(255), category_id VARCHAR(60), category_path TEXT, extra JSON NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE variants (
 id BIGINT PRIMARY KEY, product_id BIGINT NOT NULL, label TEXT NOT NULL, price BIGINT UNSIGNED NOT NULL,
 available BOOLEAN NOT NULL, sort_order INT NOT NULL, stock INT UNSIGNED NOT NULL, sku VARCHAR(255),
 weight_gram INT UNSIGNED, dimensions_cm JSON, min_purchase_qty INT, max_purchase_qty INT,
 dispatch_days INT, extra JSON NOT NULL,
 FOREIGN KEY(product_id) REFERENCES products(id), UNIQUE KEY product_variant(product_id,id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE product_images (
 id BIGINT AUTO_INCREMENT PRIMARY KEY, product_id BIGINT NOT NULL, variant_id BIGINT,
 image_role ENUM('cover','gallery','variation') NOT NULL, sort_order INT NOT NULL, source_url TEXT NOT NULL, local_path VARCHAR(255),
 FOREIGN KEY(product_id) REFERENCES products(id), FOREIGN KEY(product_id,variant_id) REFERENCES variants(product_id,id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE photos (target BIGINT PRIMARY KEY,filename VARCHAR(80) NOT NULL,content LONGBLOB NOT NULL,INDEX(filename)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE shipping_channels (
 variant_id BIGINT NOT NULL, channel VARCHAR(64) NOT NULL, enabled BOOLEAN NOT NULL, seller_cover_fee BOOLEAN NOT NULL,
 channel_fee INT UNSIGNED, fee_setting VARCHAR(255), PRIMARY KEY(variant_id,channel), FOREIGN KEY(variant_id) REFERENCES variants(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE archived_variants (id BIGINT PRIMARY KEY, product_id BIGINT NOT NULL, snapshot JSON NOT NULL, FOREIGN KEY(product_id) REFERENCES products(id)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE customer_reviews (
 id BIGINT PRIMARY KEY, product_id BIGINT NOT NULL, rating TINYINT UNSIGNED NOT NULL CHECK(rating BETWEEN 1 AND 5),
 comment_text TEXT NOT NULL, reviewed_at DATETIME NOT NULL, truncated BOOLEAN NOT NULL, published BOOLEAN NOT NULL DEFAULT 0,
 variation TEXT, seller_reply TEXT, media JSON NOT NULL, FOREIGN KEY(product_id) REFERENCES products(id),INDEX(published,reviewed_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE review_private (review_id BIGINT PRIMARY KEY,buyer VARCHAR(255),order_number VARCHAR(80),source_row INT NOT NULL, FOREIGN KEY(review_id) REFERENCES customer_reviews(id)) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE import_metadata (dataset VARCHAR(40) PRIMARY KEY,metadata JSON NOT NULL) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
