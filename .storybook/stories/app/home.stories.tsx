import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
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
    for (const { name } of sampleData.content.units.items.slice(0, 2))
      await userEvent.click(await canvas.findByRole('button', { name: `${name} 담기` }))
    await expect(await canvas.findByText('이대로 예약 문의')).toBeVisible()
    await expect(canvas.getByRole('status')).toHaveTextContent(/예상 작업 시간.*약 /)
  },
}
