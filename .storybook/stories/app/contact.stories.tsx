import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import Page from '../../../src/services/app/page/contact'
import { inquiry } from '../../mocks/api/app-inquiry'

const meta = {
  id: 'app-contact',
  title: '사용자/예약 문의',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: '/contact' } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Missing: Story = {
  name: '빈칸이 있을 때',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(await canvas.findByRole('button', { name: '예약 문의 보내기' }))
    await expect(await canvas.findByText('기종을 선택하거나 아래에 설명을 적어 주세요.')).toBeVisible()
    await expect(canvas.getByText('지역을 적어 주세요.')).toBeVisible()
    await expect(inquiry.create).not.toHaveBeenCalled()
  },
}
