import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import Page from '../../../src/services/app/page/home'

const meta = {
  id: 'app-home',
  title: '사용자/홈',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: '/' } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Picked: Story = {
  name: '에어컨을 고른 뒤',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const name of ['벽걸이 담기', '스탠드 담기'])
      await userEvent.click(await canvas.findByRole('button', { name }))
    await expect(await canvas.findByText('이대로 예약 문의')).toBeVisible()
    await expect(canvas.getByText('4시간 반쯤')).toBeVisible()
  },
}
