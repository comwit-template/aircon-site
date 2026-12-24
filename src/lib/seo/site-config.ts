/**
 * Shared site SEO configuration (single source of truth).
 *
 * Changing these values updates global metadata, OG, Twitter, and JSON-LD.
 * Use buildMetadata({ ... }) for individual page overrides.
 */
export const siteConfig = {
  /** Site/service name used by the title template, siteName, and JSON-LD. */
  name: "SUNDAY AIR",
  /** Default title. */
  title: "SUNDAY AIR | 에어컨 세척 · 예약 문의",
  /** Default description for search results and OG. */
  description:
    "벽걸이, 스탠드, 천장형, 창문형 에어컨을 분해해서 씻어요. 우리 집 에어컨을 눌러 담으면 대략 걸리는 시간을 보여 드리고, 원하는 날짜로 예약 문의를 받아요.",
  /** OG image path: public/og.png (recommended: 1200×630). */
  ogImage: "/og.png",
  /** Content language/region (e.g. ko_KR, en_US). */
  locale: "ko_KR",
  /** <html lang> value (e.g. ko, en). */
  lang: "ko",
  /** Twitter handle, including @. Leave empty when unavailable. */
  twitterHandle: "",
} as const;

export type SiteConfig = typeof siteConfig;
