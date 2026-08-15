import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  const allowAll = [
    "Googlebot",
    "Googlebot-Image",
    "Bingbot",
    "DuckDuckBot",
    "Yandex",
    "Baiduspider",
  ];

  const aiBots = [
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-Web",
    "anthropic-ai",
    "PerplexityBot",
    "Google-Extended",
    "CCBot",
    "Applebot-Extended",
    "cohere-ai",
    "Diffbot",
    "YouBot",
    "meta-externalagent",
    "Amazonbot",
    "Bytespider",
    "FriendlyCrawler",
    "KangarooBot",
  ];

  const sharedRules = {
    allow: "/",
    disallow: ["/api/", "/settings", "/closed"],
  };

  const rules: MetadataRoute.Robots["rules"] = [];

  for (const bot of [...allowAll, ...aiBots]) {
    rules.push({ userAgent: bot, ...sharedRules });
  }

  rules.push({ userAgent: "*", ...sharedRules });

  return {
    rules,
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
