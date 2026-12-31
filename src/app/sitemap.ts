import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const SITE_URL = "https://murmurapps.com";

export default function sitemap(): MetadataRoute.Sitemap {
  // Real content dates, not build time — a lastmod that changes on every
  // deploy without content changes teaches crawlers to ignore it.
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date("2026-12-26"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/murmur/`,
      lastModified: new Date("2026-12-26"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/lala/`,
      lastModified: new Date("2026-12-26"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/lala/privacy/`,
      lastModified: new Date("2026-11-19"),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/sloomo/`,
      lastModified: new Date("2026-12-04"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/sloomo/privacy/`,
      lastModified: new Date("2026-11-29"),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/pip/`,
      lastModified: new Date("2026-12-23"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/pip/bg/`,
      lastModified: new Date("2026-12-23"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/pip/de/`,
      lastModified: new Date("2026-12-23"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/pip/privacy/`,
      lastModified: new Date("2026-12-23"),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/pip/bg/privacy/`,
      lastModified: new Date("2026-12-23"),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/pip/de/privacy/`,
      lastModified: new Date("2026-12-23"),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/privacy/`,
      lastModified: new Date("2026-10-16"),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/terms/`,
      lastModified: new Date("2026-10-04"),
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];
}
