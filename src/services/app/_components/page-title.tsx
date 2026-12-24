'use client'

/** 큰 영어 제목과 그 뜻을 적은 한국어 한 줄. 검색과 화면 낭독기는 둘을 함께 읽는다. */
export function Title({
  lines,
  lead,
  as: Tag = 'h2',
}: {
  lines: readonly string[]
  lead: string
  as?: 'h1' | 'h2'
}) {
  return (
    <Tag>
      <span className={Tag === 'h1' ? 'type-hero block' : 'type-title block'}>
        {lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </span>
      <span className="type-body mt-[1.1em] block text-ink-soft">{lead}</span>
    </Tag>
  )
}

/** 안쪽 페이지의 제목. 여백만 두고 다른 장식은 넣지 않는다. */
export function PageTitle({ lines, lead }: { lines: readonly string[]; lead: string }) {
  return (
    <header className="px-(--gutter) pt-[clamp(48px,7vw,124px)] pb-[clamp(36px,4.6vw,80px)]">
      <Title as="h1" lines={[lines.join(' ')]} lead={lead} />
    </header>
  )
}
