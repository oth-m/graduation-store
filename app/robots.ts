import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/checkout", "/thank-you"] },
    sitemap: undefined, // يُضاف تلقائياً عند نشر sitemap.xml إن رغب التاجر
  };
}
