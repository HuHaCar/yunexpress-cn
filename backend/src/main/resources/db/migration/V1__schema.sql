-- 官网内容库：全部内容由数据库驱动，后续后台管理系统直接维护这些表

-- 站点配置（键值对：标题、电话、地址、备案号等）
CREATE TABLE site_setting (
  setting_key   VARCHAR(64)  NOT NULL PRIMARY KEY,
  setting_value VARCHAR(1024) NOT NULL,
  remark        VARCHAR(255) NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 导航菜单（支持二级菜单）
CREATE TABLE nav_menu (
  id          BIGINT AUTO_INCREMENT PRIMARY KEY,
  parent_id   BIGINT       NULL,
  title       VARCHAR(64)  NOT NULL,
  link_type   VARCHAR(16)  NOT NULL DEFAULT 'ROUTE' COMMENT 'ROUTE站内路由/EXTERNAL外链/PLACEHOLDER建设中',
  link_url    VARCHAR(512) NOT NULL DEFAULT '',
  sort_order  INT          NOT NULL DEFAULT 0,
  visible     TINYINT(1)   NOT NULL DEFAULT 1,
  INDEX idx_nav_parent (parent_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 首页轮播（图片或视频，URL 全部由数据库提供）
CREATE TABLE banner (
  id          BIGINT AUTO_INCREMENT PRIMARY KEY,
  media_type  VARCHAR(16)  NOT NULL DEFAULT 'IMAGE' COMMENT 'IMAGE图片/VIDEO视频',
  media_url   VARCHAR(512) NOT NULL,
  poster_url  VARCHAR(512) NOT NULL DEFAULT '',
  title       VARCHAR(128) NOT NULL DEFAULT '',
  link_type   VARCHAR(16)  NOT NULL DEFAULT 'NONE' COMMENT 'NONE无跳转/ROUTE站内/EXTERNAL外链/PLACEHOLDER建设中',
  link_url    VARCHAR(512) NOT NULL DEFAULT '',
  sort_order  INT          NOT NULL DEFAULT 0,
  enabled     TINYINT(1)   NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 首页数据统计（自营分公司、日均包裹处理量等）
CREATE TABLE home_stat (
  id          BIGINT AUTO_INCREMENT PRIMARY KEY,
  stat_value  VARCHAR(32)  NOT NULL,
  label       VARCHAR(64)  NOT NULL,
  sort_order  INT          NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 为什么选择云途（四个卖点）
CREATE TABLE why_us (
  id          BIGINT AUTO_INCREMENT PRIMARY KEY,
  title       VARCHAR(64)  NOT NULL,
  subtitle    VARCHAR(128) NOT NULL DEFAULT '',
  description VARCHAR(512) NOT NULL DEFAULT '',
  icon_url    VARCHAR(512) NOT NULL DEFAULT '',
  link_type   VARCHAR(16)  NOT NULL DEFAULT 'PLACEHOLDER',
  link_url    VARCHAR(512) NOT NULL DEFAULT '',
  sort_order  INT          NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 海外仓布局（关于我们页）
CREATE TABLE branch_office (
  id          BIGINT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(255) NOT NULL,
  address     VARCHAR(255) NOT NULL DEFAULT '',
  sort_order  INT          NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 行业解决方案（首页八宫格）
CREATE TABLE industry (
  id          BIGINT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(255) NOT NULL,
  description VARCHAR(512) NOT NULL DEFAULT '',
  image_url   VARCHAR(512) NOT NULL DEFAULT '',
  link_type   VARCHAR(16)  NOT NULL DEFAULT 'PLACEHOLDER',
  link_url    VARCHAR(512) NOT NULL DEFAULT '',
  sort_order  INT          NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 首页产品服务卡片
CREATE TABLE product_card (
  id          BIGINT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(255) NOT NULL,
  description VARCHAR(512) NOT NULL DEFAULT '',
  image_url   VARCHAR(512) NOT NULL DEFAULT '',
  link_type   VARCHAR(16)  NOT NULL DEFAULT 'PLACEHOLDER',
  link_url    VARCHAR(512) NOT NULL DEFAULT '',
  sort_order  INT          NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 合作伙伴（P电商平台/S独立站建站/M支付/E ERP SaaS/O其他）
CREATE TABLE partner (
  id          BIGINT AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(255) NOT NULL,
  category    VARCHAR(8)   NOT NULL DEFAULT 'O',
  logo_url    VARCHAR(512) NOT NULL,
  website     VARCHAR(512) NOT NULL DEFAULT '',
  is_top      TINYINT(1)   NOT NULL DEFAULT 0,
  sort_order  INT          NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 新闻中心（P新闻/A公告/N通知）
CREATE TABLE news (
  id           BIGINT AUTO_INCREMENT PRIMARY KEY,
  category     VARCHAR(8)   NOT NULL DEFAULT 'P',
  title        VARCHAR(255) NOT NULL,
  summary      VARCHAR(512) NOT NULL DEFAULT '',
  cover_url    VARCHAR(512) NOT NULL DEFAULT '',
  publish_date DATE         NOT NULL,
  is_top       TINYINT(1)   NOT NULL DEFAULT 0,
  content      LONGTEXT     NULL,
  created_at   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_news_cat_date (category, publish_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 内页区块内容（page_key: b2c/partners/about/esg；content_json 存该区块的结构化内容）
CREATE TABLE page_section (
  id           BIGINT AUTO_INCREMENT PRIMARY KEY,
  page_key     VARCHAR(32)  NOT NULL,
  section_key  VARCHAR(32)  NOT NULL,
  title        VARCHAR(128) NOT NULL DEFAULT '',
  content_json LONGTEXT     NOT NULL,
  sort_order   INT          NOT NULL DEFAULT 0,
  UNIQUE KEY uk_page_section (page_key, section_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 留言（页脚/悬浮条联系表单）
CREATE TABLE contact_message (
  id           BIGINT AUTO_INCREMENT PRIMARY KEY,
  name         VARCHAR(64)  NOT NULL,
  contact      VARCHAR(128) NOT NULL,
  company      VARCHAR(128) NOT NULL DEFAULT '',
  content      VARCHAR(1024) NOT NULL,
  created_at   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
