CREATE DATABASE IF NOT EXISTS anil_ad_graphics
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE anil_ad_graphics;

-- =========================================================
-- ADMIN USERS
-- =========================================================

CREATE TABLE admin_users (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(190) NOT NULL,
    mobile VARCHAR(30) DEFAULT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);

-- Initial login:
-- username: admin
-- password: admin123
--
-- Change both from the admin Profile page after your first login.

INSERT INTO admin_users
(username, email, mobile, password_hash)
VALUES
(
    'admin',
    'aniladgraphics@gmail.com',
    '+91 9985421456',
    '$2y$10$hYmj9RA5NlTV9Miaky.fOO.1d6plEgUdNc2xLCFl54L1rRnjq/fEu'
);

-- =========================================================
-- PROJECTS
-- =========================================================
CREATE TABLE projects (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    title VARCHAR(255) NOT NULL,

    second_name VARCHAR(255) DEFAULT NULL,

    category_id INT UNSIGNED NOT NULL,

    subcategory_id INT UNSIGNED NOT NULL,

    description TEXT,

    image VARCHAR(500) DEFAULT NULL,

    project_url VARCHAR(500) DEFAULT NULL,

    media_type ENUM('image','video') NOT NULL DEFAULT 'image',

    video_url VARCHAR(500) DEFAULT NULL,

    sort_order INT NOT NULL DEFAULT 0,

    status ENUM('active','inactive') NOT NULL DEFAULT 'active',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    INDEX idx_projects_category_id (category_id),

    INDEX idx_projects_subcategory_id (subcategory_id),

    CONSTRAINT fk_projects_category
        FOREIGN KEY (category_id)
        REFERENCES portfolio_categories(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,

    CONSTRAINT fk_projects_subcategory
        FOREIGN KEY (subcategory_id)
        REFERENCES portfolio_subcategories(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
);
-- CREATE TABLE projects (
--     id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
--     title VARCHAR(255) NOT NULL,
--     second_name VARCHAR(255) DEFAULT NULL,
--     category VARCHAR(100) NOT NULL DEFAULT 'Branding',
--     description TEXT,
--     image VARCHAR(500) DEFAULT NULL,
--     project_url VARCHAR(500) DEFAULT NULL,
--     media_type ENUM('image','video') NOT NULL DEFAULT 'image',
--     video_url VARCHAR(500) DEFAULT NULL,
--     sort_order INT NOT NULL DEFAULT 0,
--     status ENUM('active','inactive') NOT NULL DEFAULT 'active',
--     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
--         ON UPDATE CURRENT_TIMESTAMP
-- );


-- CREATE TABLE portfolio_categories (
--     id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
--     name VARCHAR(120) NOT NULL UNIQUE,
--     sort_order INT NOT NULL DEFAULT 0,
--     status ENUM('active','inactive') NOT NULL DEFAULT 'active',
--     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
--     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
-- );

-- INSERT INTO portfolio_categories (name, sort_order, status) VALUES
-- ('Campaigns', 10, 'active'),
-- ('Digital', 20, 'active'),
-- ('Print', 30, 'active'),
-- ('Video', 40, 'active'),
-- ('Branding', 50, 'active'),
-- ('Social Media', 60, 'active'),
-- ('Graphic Design', 70, 'active'),
-- ('Other', 999, 'active');

-- =========================================================
-- CLIENTS
-- =========================================================

CREATE TABLE clients (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    logo VARCHAR(500) DEFAULT NULL,
    website VARCHAR(500) DEFAULT NULL,
    sort_order INT NOT NULL DEFAULT 0,
    status ENUM('active','inactive') NOT NULL DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);

-- =========================================================
-- SOCIAL / FOOTER LINKS
-- =========================================================

CREATE TABLE social_links (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    platform VARCHAR(100) NOT NULL,
    url VARCHAR(500) NOT NULL,
    icon VARCHAR(100) DEFAULT NULL,
    sort_order INT NOT NULL DEFAULT 0,
    status ENUM('active','inactive') NOT NULL DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);

-- =========================================================
-- VIDEOS
-- =========================================================

CREATE TABLE videos (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT DEFAULT NULL,
    youtube_url VARCHAR(500) NOT NULL,
    thumbnail VARCHAR(500) DEFAULT NULL,
    sort_order INT NOT NULL DEFAULT 0,
    status ENUM('active','inactive') NOT NULL DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_videos_status_order (status, sort_order, id)
);

-- =========================================================
-- WEBSITE SETTINGS
-- =========================================================

CREATE TABLE site_settings (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    setting_key VARCHAR(100) NOT NULL UNIQUE,
    setting_value TEXT DEFAULT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO site_settings
(setting_key, setting_value)
VALUES
('site_logo', 'assets/logo/logo.png'),
('site_name', 'Anil Ad Graphics'),
('site_tagline', 'Creativity For All'),
('phone', '+91 9985421456'),
('email', 'aniladgraphics@gmail.com'),
('address', '#18-1066, Vasavi Nagar, Saraswati Nagar, Miryalaguda, Telangana 508207');


USE anil_ad_graphics;

CREATE TABLE IF NOT EXISTS portfolio_categories (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    category_type ENUM('industry','work') NOT NULL,
    name VARCHAR(120) NOT NULL,
    sort_order INT NOT NULL DEFAULT 0,
    status ENUM('active','inactive') NOT NULL DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    UNIQUE KEY uq_portfolio_category_type_name (category_type, name),
    INDEX idx_portfolio_category_type_status (category_type, status)
);


CREATE TABLE IF NOT EXISTS portfolio_subcategories (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    category_id INT UNSIGNED NOT NULL,

    name VARCHAR(120) NOT NULL,

    sort_order INT NOT NULL DEFAULT 0,

    status ENUM('active','inactive') NOT NULL DEFAULT 'active',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    UNIQUE KEY uq_portfolio_subcategory (category_id, name),

    INDEX idx_portfolio_subcategory_category (category_id),

    CONSTRAINT fk_portfolio_subcategory_category
        FOREIGN KEY (category_id)
        REFERENCES portfolio_categories(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);

INSERT INTO portfolio_categories
(category_type, name, sort_order, status)
VALUES
('industry', 'By Industry', 10, 'active'),
('work', 'By Works', 20, 'active');

INSERT INTO portfolio_subcategories
(category_id, name, sort_order, status)

SELECT id, 'Real Estate', 10, 'active'
FROM portfolio_categories
WHERE category_type = 'industry'
AND name = 'By Industry'

UNION ALL

SELECT id, 'Education', 20, 'active'
FROM portfolio_categories
WHERE category_type = 'industry'
AND name = 'By Industry'

UNION ALL

SELECT id, 'Health Care', 30, 'active'
FROM portfolio_categories
WHERE category_type = 'industry'
AND name = 'By Industry'

UNION ALL

SELECT id, 'FMCG', 40, 'active'
FROM portfolio_categories
WHERE category_type = 'industry'
AND name = 'By Industry'

UNION ALL

SELECT id, 'Architecture', 50, 'active'
FROM portfolio_categories
WHERE category_type = 'industry'
AND name = 'By Industry'

UNION ALL

SELECT id, 'Manufacturing', 60, 'active'
FROM portfolio_categories
WHERE category_type = 'industry'
AND name = 'By Industry'

UNION ALL

SELECT id, 'Hospitality', 70, 'active'
FROM portfolio_categories
WHERE category_type = 'industry'
AND name = 'By Industry'

UNION ALL

SELECT id, 'Life Sciences', 80, 'active'
FROM portfolio_categories
WHERE category_type = 'industry'
AND name = 'By Industry';


INSERT INTO portfolio_subcategories
(category_id, name, sort_order, status)

SELECT id, 'Ad Films', 10, 'active'
FROM portfolio_categories
WHERE category_type = 'work'
AND name = 'By Works'

UNION ALL

SELECT id, 'Branding', 20, 'active'
FROM portfolio_categories
WHERE category_type = 'work'
AND name = 'By Works'

UNION ALL

SELECT id, 'Graphic Design', 30, 'active'
FROM portfolio_categories
WHERE category_type = 'work'
AND name = 'By Works'

UNION ALL

SELECT id, 'Print', 40, 'active'
FROM portfolio_categories
WHERE category_type = 'work'
AND name = 'By Works'

UNION ALL

SELECT id, 'Videos', 50, 'active'
FROM portfolio_categories
WHERE category_type = 'work'
AND name = 'By Works';

ALTER TABLE projects
ADD COLUMN category_id INT UNSIGNED NULL AFTER second_name,
ADD COLUMN subcategory_id INT UNSIGNED NULL AFTER category_id;

ALTER TABLE projects
ADD INDEX idx_projects_category_id (category_id),
ADD INDEX idx_projects_subcategory_id (subcategory_id);

ALTER TABLE projects
ADD CONSTRAINT fk_projects_category
FOREIGN KEY (category_id)
REFERENCES portfolio_categories(id)
ON DELETE RESTRICT
ON UPDATE CASCADE;