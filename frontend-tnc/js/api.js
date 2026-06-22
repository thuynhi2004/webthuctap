/*

INSERT INTO product_packages
(product_id, package_name, quantity, duration_time, setup_fee, total_price)
VALUES
(
    6,
    'Gói Easybooks 1 năm 5000 chứng từ thông tư 133',
    5000,
    '12 tháng',
    1000000,
    3000000
),
(
    6,
    'Gói Easybooks 1 năm 5000 chứng từ thông tư 200',
    5000,
    '12 tháng',
    1000000,
    3000000
),
(
    6,
    'Gói Easybooks 2 năm 5000 chứng từ thông tư 200',
    5000,
    '24 tháng',
    1000000,
    4600000
),
(
    6,
    'Gói Easybooks 2 năm 5000 chứng từ thông tư 133',
    5000,
    '24 tháng',
    1000000,
    4600000
),
(
    6,
    'Gói Easybooks 3 năm 5000 chứng từ thông tư 133',
    5000,
    '36 tháng',
    1000000,
    6100000
),
(
    6,
    'Gói Easybooks 3 năm 5000 chứng từ thông tư 200',
    5000,
    '36 tháng',
    1000000,
    6100000
);

CREATE TABLE consult_requests (
    id INT AUTO_INCREMENT PRIMARY KEY,

    full_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    company_name VARCHAR(255) NOT NULL,
    company_email VARCHAR(255) NOT NULL,

    product_id INT NOT NULL,

    am_code VARCHAR(100) NULL,
    broker_code VARCHAR(100) NULL,

    status ENUM(
        'pending',
        'contacted',
        'completed',
        'cancelled'
    ) DEFAULT 'pending',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_consult_product
        FOREIGN KEY (product_id)
        REFERENCES products(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
);

*/
