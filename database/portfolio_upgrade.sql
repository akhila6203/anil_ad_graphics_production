USE anil_ad_graphics;

-- =========================================================
-- 1. PROJECT SECOND NAME
-- =========================================================
ALTER TABLE projects
    ADD COLUMN second_name VARCHAR(255) NULL AFTER title;

-- =========================================================
-- 2. PORTFOLIO CATEGORIES
-- Project.category remains a text field so existing projects
-- continue to work without data migration.
-- =========================================================
CREATE TABLE IF NOT EXISTS portfolio_categories (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL UNIQUE,
    sort_order INT NOT NULL DEFAULT 0,
    status ENUM('active','inactive') NOT NULL DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO portfolio_categories (name, sort_order, status) VALUES
('Campaigns', 10, 'active'),
('Digital', 20, 'active'),
('Print', 30, 'active'),
('Video', 40, 'active'),
('Branding', 50, 'active'),
('Social Media', 60, 'active'),
('Graphic Design', 70, 'active'),
('Other', 999, 'active');

-- Keep any categories already used by existing projects.
INSERT IGNORE INTO portfolio_categories (name, sort_order, status)
SELECT DISTINCT category, 500, 'active'
FROM projects
WHERE TRIM(category) <> '';

-- =========================================================
-- 3. VIDEOS
-- =========================================================
CREATE TABLE IF NOT EXISTS videos (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NULL,
    youtube_url VARCHAR(500) NOT NULL,
    thumbnail VARCHAR(500) NULL,
    sort_order INT NOT NULL DEFAULT 0,
    status ENUM('active','inactive') NOT NULL DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_videos_status_order (status, sort_order, id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =========================================================
-- 4. DEFAULT SOCIAL LINK NAMES
-- Existing social_links data is preserved.
-- =========================================================
INSERT INTO social_links (platform, url, icon, sort_order, status)
SELECT 'Facebook', 'https://www.facebook.com/aniladgraphics/', 'facebook', 10, 'active'
WHERE NOT EXISTS (SELECT 1 FROM social_links WHERE platform = 'Facebook');

INSERT INTO social_links (platform, url, icon, sort_order, status)
SELECT 'Instagram', 'https://www.instagram.com/aniladgraphics/', 'instagram', 20, 'active'
WHERE NOT EXISTS (SELECT 1 FROM social_links WHERE platform = 'Instagram');

INSERT INTO social_links (platform, url, icon, sort_order, status)
SELECT 'LinkedIn', 'https://www.linkedin.com/in/aniladgraphics', 'linkedin', 30, 'active'
WHERE NOT EXISTS (SELECT 1 FROM social_links WHERE platform = 'LinkedIn');

INSERT INTO social_links (platform, url, icon, sort_order, status)
SELECT 'YouTube', 'https://www.youtube.com/@aniladgraphics', 'youtube', 40, 'active'
WHERE NOT EXISTS (SELECT 1 FROM social_links WHERE platform = 'YouTube');
