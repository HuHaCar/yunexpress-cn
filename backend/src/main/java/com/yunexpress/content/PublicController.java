package com.yunexpress.content;

import com.yunexpress.common.ApiResponse;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.LinkedHashMap;
import java.util.Map;

/** 官网公开只读接口 + 留言提交 */
@RestController
@RequestMapping("/api/public")
public class PublicController {

    private final ContentRepository repository;

    public PublicController(ContentRepository repository) {
        this.repository = repository;
    }

    /** 站点配置 + 导航 + 页脚 */
    @GetMapping("/site")
    public ApiResponse<Map<String, Object>> site() {
        Map<String, Object> data = new LinkedHashMap<>();
        data.put("settings", repository.settings());
        data.put("nav", repository.navTree());
        data.put("global", repository.page("global"));
        data.put("topNews", repository.topNews());
        return ApiResponse.ok(data);
    }

    /** 首页聚合数据（轮播、统计、卖点、行业、产品、合作伙伴） */
    @GetMapping("/home")
    public ApiResponse<Map<String, Object>> home() {
        return ApiResponse.ok(repository.home());
    }

    /** 首页轮播列表（单独提供，方便后台管理后续直接调用） */
    @GetMapping("/banners")
    @SuppressWarnings("unchecked")
    public ApiResponse<Object> banners() {
        return ApiResponse.ok(repository.home().get("banners"));
    }

    /** 内页内容：b2c / partners / about / esg */
    @GetMapping("/page/{pageKey}")
    public ApiResponse<Map<String, Object>> page(@PathVariable String pageKey) {
        return ApiResponse.ok(repository.page(pageKey));
    }

    /** 合作伙伴全量列表 */
    @GetMapping("/partners")
    public ApiResponse<Object> partners() {
        return ApiResponse.ok(repository.partners());
    }

    /** 新闻分页列表 */
    @GetMapping("/news")
    public ApiResponse<Map<String, Object>> news(
            @RequestParam(defaultValue = "P") String category,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "3") int size) {
        int safePage = Math.max(page, 1);
        int safeSize = Math.min(Math.max(size, 1), 50);
        return ApiResponse.ok(repository.newsPage(category, safePage, safeSize));
    }

    /** 新闻详情 */
    @GetMapping("/news/{id}")
    public ApiResponse<Map<String, Object>> newsDetail(@PathVariable long id) {
        return ApiResponse.ok(repository.newsDetail(id));
    }

    /** 留言提交（保存到数据库，返回统一成功提示） */
    @PostMapping("/contact")
    public ApiResponse<Map<String, Object>> contact(@Valid @RequestBody ContactRequest request) {
        repository.saveContact(request.name().trim(), request.contact().trim(),
                request.company() == null ? "" : request.company().trim(), request.content().trim());
        Map<String, Object> data = new LinkedHashMap<>();
        data.put("received", true);
        return ApiResponse.ok(data);
    }

    /** 留言请求体 */
    public record ContactRequest(
            @NotBlank(message = "请填写您的称呼") @Size(max = 64, message = "称呼过长") String name,
            @NotBlank(message = "请填写联系方式") @Size(max = 128, message = "联系方式过长") String contact,
            @Size(max = 128, message = "公司名称过长") String company,
            @NotBlank(message = "请填写您的需求") @Size(max = 1024, message = "留言内容过长") String content) {
    }
}
