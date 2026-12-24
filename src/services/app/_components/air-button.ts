import { cva } from 'class-variance-authority'

/**
 * 링크와 버튼이 함께 쓰는 단추. 벽걸이 에어컨의 옆모습처럼 아래 모서리만 둥글고,
 * 가리키면 아래에 있는 날개 한 줄이 열린다.
 */
export const airButton = cva(
  'relative inline-flex h-[3.4em] items-center justify-center gap-[0.6em] rounded-[4px_4px_1.5em_1.5em] px-[1.7em] text-[16px] font-medium tracking-[-0.02em] whitespace-nowrap transition-colors duration-200 outline-none after:absolute after:inset-x-[1.5em] after:bottom-[0.42em] after:h-px after:origin-bottom after:rounded-full after:bg-current after:opacity-45 after:transition-[height,opacity] after:duration-300 hover:after:h-[4px] hover:after:opacity-80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-3 [&_svg]:size-[1.15em]',
  {
    variants: {
      tone: {
        ink: 'bg-ink text-paper hover:bg-brand-strong',
        line: 'bg-paper text-ink shadow-[inset_0_0_0_1px_var(--ink)] hover:bg-sky',
      },
    },
    defaultVariants: { tone: 'ink' },
  },
)
