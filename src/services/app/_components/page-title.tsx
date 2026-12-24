'use client'

/** 안쪽 페이지의 제목. 여백만 두고 다른 장식은 넣지 않는다. */
export function PageTitle({ children }: { children: React.ReactNode }) {
  return (
    <header className="px-(--gutter) pt-[clamp(44px,6.4vw,110px)] pb-[clamp(32px,4.4vw,76px)]">
      <h1 className="type-hero">{children}</h1>
    </header>
  )
}
