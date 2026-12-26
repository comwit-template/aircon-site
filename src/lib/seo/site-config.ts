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
    "서울·경기 에어컨 분해 세척. 벽걸이, 스탠드, 천장형, 창문형 중 기종과 대수를 선택하면 준비와 정리를 포함한 예상 작업 시간을 확인할 수 있습니다.",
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
