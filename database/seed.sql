-- Seed some orders
INSERT INTO orders (id, customer_id, order_number, status, tracking_number, shipped_at) VALUES
('11111111-1111-1111-1111-111111111111', '00000000-0000-0000-0000-000000000001', '123456', 'shipped', 'ABC123456789', CURRENT_TIMESTAMP - INTERVAL '1 day'),
('22222222-2222-2222-2222-222222222222', '00000000-0000-0000-0000-000000000002', '654321', 'pending', NULL, NULL),
('33333333-3333-3333-3333-333333333333', '00000000-0000-0000-0000-000000000003', '999999', 'delivered', 'XYZ987654321', CURRENT_TIMESTAMP - INTERVAL '5 days');

-- Seed some returns
INSERT INTO returns (order_id, return_number, reason, status) VALUES
('33333333-3333-3333-3333-333333333333', 'RET-001', 'Wrong size', 'initiated');

-- Seed some stock
INSERT INTO stock (product_id, size_variant, quantity_available) VALUES
('PROD-100', 'M', 50),
('PROD-100', 'L', 0),
('PROD-200', 'S', 10);
