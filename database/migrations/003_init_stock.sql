CREATE TABLE stock (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id VARCHAR(50) NOT NULL,
  size_variant VARCHAR(20), -- 'S', 'M', 'L', etc
  quantity_available INT NOT NULL,
  restock_expected_date DATE,
  last_updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_stock_product_id ON stock(product_id);
CREATE UNIQUE INDEX idx_stock_product_variant ON stock(product_id, size_variant);
