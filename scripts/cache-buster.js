// scripts/cache-buster.js
hexo.extend.filter.register("after_render:html", function (str, data) {
  if (!str) return str;

  const timestamp = Date.now();

  // 处理 CSS 资源
  str = str.replace(
    /(<link[^>]*href=["']?)([^"'?]+\.css)(\?[^"']*)?["']/g,
    (match, prefix, url, query) => {
      // 跳过 CDN 和外部资源
      if (
        url.includes("cdn.") ||
        url.includes("://") ||
        url.startsWith("http")
      ) {
        return match;
      }
      // 避免重复添加版本号
      if (query && query.includes("v=")) {
        return match;
      }
      return `${prefix}${url}?v=${timestamp}"`;
    }
  );

  // 处理 JS 资源
  str = str.replace(
    /(<script[^>]*src=["']?)([^"'?]+\.js)(\?[^"']*)?["']/g,
    (match, prefix, url, query) => {
      if (
        url.includes("cdn.") ||
        url.includes("://") ||
        url.startsWith("http")
      ) {
        return match;
      }
      if (query && query.includes("v=")) {
        return match;
      }
      return `${prefix}${url}?v=${timestamp}"`;
    }
  );

  // 支持图片资源版本控制
  str = str.replace(
    /(<img[^>]*src=["']?)([^"'?]+\.(png|jpg|jpeg|gif|webp))(\?[^"']*)?["']/g,
    (match, prefix, url, ext, query) => {
      if (url.includes("cdn.") || url.includes("://") || url.startsWith("http")) {
        return match;
      }
      if (query && query.includes("v=")) {
        return match;
      }
      return `${prefix}${url}?v=${timestamp}"`;
    }
  );

  return str;
});
