/** 열린 에어컨 날개와 그 아래로 휘는 바람 두 줄. 색은 글자색을 따른다. 탭 아이콘과 공유 이미지도 이 모양을 쓴다. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 2h32v7.500a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z" />
      <path d="M8 22c5.500-3.600 9.500 3.200 15 .6 3.400-1.600 5.600-2.600 9-1.400" />
      <path d="M13 29.500c4-2.600 7 2.200 11 .4 2.200-1 3.800-1.500 6-.9" />
    </svg>
  )
}
