package com.yunexpress.content;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.yunexpress.exception.NotFoundException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/** 官网内容数据访问：所有页面数据均来自 MySQL */
@Repository
public class ContentRepository {

    private final JdbcTemplate jdbc;
    private final ObjectMapper objectMapper;

    public ContentRepository(JdbcTemplate jdbc, ObjectMapper objectMapper) {
        this.jdbc = jdbc;
        this.objectMapper = objectMapper;
    }

    /** 站点基础配置 */
    public Map<String, Object> settings() {
        Map<String, Object> result = new LinkedHashMap<>();
        jdbc.query("SELECT setting_key, setting_value FROM site_setting",
                rs -> {
                    result.put(rs.getString("setting_key"), rs.getString("setting_value"));
                });
        return result;
    }

    /** 导航树：一级菜单 + 二级子菜单 */
    public List<Map<String, Object>> navTree() {
        List<Map<String, Object>> all = jdbc.queryForList("""
                SELECT id, parent_id AS parentId, title, link_type AS linkType,
                       link_url AS linkUrl, sort_order AS sortOrder
                FROM nav_menu WHERE visible = 1 ORDER BY sort_order, id
                """);
        Map<Long, Map<String, Object>> byId = new LinkedHashMap<>();
        for (Map<String, Object> row : all) {
            row.put("children", new ArrayList<Map<String, Object>>());
            if (row.get("parentId") == null) {
                byId.put(((Number) row.get("id")).longValue(), row);
            }
        }
        for (Map<String, Object> row : all) {
            Object pid = row.get("parentId");
            if (pid != null) {
                Map<String, Object> parent = byId.get(((Number) pid).longValue());
                if (parent != null) {
                    @SuppressWarnings("unchecked")
                    List<Map<String, Object>> children = (List<Map<String, Object>>) parent.get("children");
                    children.add(row);
                }
            }
        }
        return new ArrayList<>(byId.values());
    }

    /** 顶部公告滚动新闻（置顶新闻） */
    public List<Map<String, Object>> topNews() {
        return jdbc.queryForList("SELECT id, title FROM news WHERE is_top = 1 ORDER BY publish_date DESC, id DESC LIMIT 6");
    }

    /** 首页聚合数据 */
    public Map<String, Object> home() {
        Map<String, Object> data = new LinkedHashMap<>();
        data.put("banners", jdbc.queryForList("""
                SELECT id, media_type AS mediaType, media_url AS mediaUrl, poster_url AS posterUrl,
                       title, link_type AS linkType, link_url AS linkUrl
                FROM banner WHERE enabled = 1 ORDER BY sort_order, id
                """));
        data.put("stats", jdbc.queryForList("SELECT stat_value AS value, label FROM home_stat ORDER BY sort_order, id"));
        data.put("whyUs", jdbc.queryForList("""
                SELECT id, title, subtitle, description, icon_url AS iconUrl,
                       link_type AS linkType, link_url AS linkUrl
                FROM why_us ORDER BY sort_order, id
                """));
        data.put("industries", jdbc.queryForList("""
                SELECT id, name, description, image_url AS imageUrl,
                       link_type AS linkType, link_url AS linkUrl
                FROM industry ORDER BY sort_order, id
                """));
        data.put("products", jdbc.queryForList("""
                SELECT id, name, description, image_url AS imageUrl,
                       link_type AS linkType, link_url AS linkUrl
                FROM product_card ORDER BY sort_order, id
                """));
        data.put("partners", jdbc.queryForList("""
                SELECT id, name, logo_url AS logoUrl, website
                FROM partner WHERE is_top = 1 ORDER BY sort_order, id LIMIT 10
                """));
        return data;
    }

    /** 内页区块（返回 sectionKey -> 解析后的 JSON 内容） */
    public Map<String, Object> page(String pageKey) {
        List<Map<String, Object>> rows = jdbc.queryForList(
                "SELECT section_key AS sectionKey, title, content_json AS contentJson FROM page_section WHERE page_key = ? ORDER BY sort_order, id",
                pageKey);
        if (rows.isEmpty()) {
            throw new NotFoundException("页面内容不存在: " + pageKey);
        }
        Map<String, Object> sections = new LinkedHashMap<>();
        for (Map<String, Object> row : rows) {
            Object title = row.get("title");
            Object content = parseJson((String) row.get("contentJson"));
            if (content instanceof Map<?, ?> map) {
                Map<String, Object> flat = new LinkedHashMap<>();
                for (Map.Entry<?, ?> e : map.entrySet()) {
                    flat.put(String.valueOf(e.getKey()), e.getValue());
                }
                if (title != null && !title.toString().isBlank()) {
                    flat.put("title", title);
                }
                sections.put((String) row.get("sectionKey"), flat);
            } else {
                sections.put((String) row.get("sectionKey"), content);
            }
        }
        return sections;
    }

    /** 全部合作伙伴（按分类在前端分组） */
    public List<Map<String, Object>> partners() {
        return jdbc.queryForList("""
                SELECT id, name, category, logo_url AS logoUrl, website, is_top AS isTop
                FROM partner ORDER BY sort_order, id
                """);
    }

    /** 新闻分页列表（不含正文） */
    public Map<String, Object> newsPage(String category, int page, int size) {
        int offset = Math.max(page - 1, 0) * size;
        Long total = jdbc.queryForObject(
                "SELECT COUNT(*) FROM news WHERE category = ?", Long.class, category);
        List<Map<String, Object>> list = jdbc.queryForList("""
                SELECT id, category, title, summary, cover_url AS coverUrl,
                       DATE_FORMAT(publish_date, '%Y-%m-%d') AS publishDate, is_top AS isTop
                FROM news WHERE category = ?
                ORDER BY is_top DESC, publish_date DESC, id DESC
                LIMIT ? OFFSET ?
                """, category, size, offset);
        Map<String, Object> result = new LinkedHashMap<>();
        result.put("list", list);
        result.put("total", total == null ? 0 : total);
        result.put("page", page);
        result.put("size", size);
        return result;
    }

    /** 新闻详情 */
    public Map<String, Object> newsDetail(long id) {
        List<Map<String, Object>> rows = jdbc.queryForList("""
                SELECT id, category, title, summary, cover_url AS coverUrl,
                       DATE_FORMAT(publish_date, '%Y-%m-%d') AS publishDate, content
                FROM news WHERE id = ?
                """, id);
        if (rows.isEmpty()) {
            throw new NotFoundException("文章不存在");
        }
        return rows.get(0);
    }

    /** 保存留言 */
    public void saveContact(String name, String contact, String company, String content) {
        jdbc.update("INSERT INTO contact_message(name, contact, company, content) VALUES (?, ?, ?, ?)",
                name, contact, company, content);
    }

    private Object parseJson(String json) {
        try {
            return objectMapper.readValue(json, Object.class);
        } catch (Exception e) {
            throw new IllegalStateException("页面区块 JSON 解析失败", e);
        }
    }
}
