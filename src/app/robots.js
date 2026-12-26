const SITE_URL = "https://srimaruthitrades.com";

export default function robots() {
  return {
    rules: [
      // All search engine crawlers
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/api/"],
      },

      // OpenAI - ChatGPT
      {
        userAgent: "OAI-SearchBot",
        allow: "/",
      },
      {
        userAgent: "GPTBot",
        allow: "/",
      },
      {
        userAgent: "ChatGPT-User",
        allow: "/",
      },

      // Google - Gemini
      {
        userAgent: "Googlebot",
        allow: "/",
      },
      {
        userAgent: "Google-Extended",
        allow: "/",
      },
      {
        userAgent: "GoogleOther",
        allow: "/",
      },

      // Anthropic - Claude
      {
        userAgent: "ClaudeBot",
        allow: "/",
      },
      {
        userAgent: "Claude-SearchBot",
        allow: "/",
      },
      {
        userAgent: "Claude-User",
        allow: "/",
      },

      // Perplexity AI
      {
        userAgent: "PerplexityBot",
        allow: "/",
      },
      {
        userAgent: "Perplexity-User",
        allow: "/",
      },

      // Microsoft
      {
        userAgent: "Bingbot",
        allow: "/",
      },

      // Apple
      {
        userAgent: "Applebot",
        allow: "/",
      },
      {
        userAgent: "Applebot-Extended",
        allow: "/",
      },

      // Meta AI
      {
        userAgent: "Meta-ExternalAgent",
        allow: "/",
      },

      // Common Crawl
      {
        userAgent: "CCBot",
        allow: "/",
      },

      // Cohere AI
      {
        userAgent: "cohere-ai",
        allow: "/",
      },

      // Amazon
      {
        userAgent: "Amazonbot",
        allow: "/",
      },
    ],

    sitemap: [
      `${SITE_URL}/sitemap.xml`,
      `${SITE_URL}/image-sitemap.xml`,
    ],

    host: SITE_URL,
  };
}