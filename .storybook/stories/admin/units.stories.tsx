import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import { expect, userEvent, within } from 'storybook/test'
import { adminRoutes } from '../../../src/lib/admin-routes'
import Page from '../../../src/services/admin/page/units'
import { sampleData } from '../../../src/lib/sample-site'
import { site } from '../../mocks/api/admin-site'

const meta = {
  id: 'admin-units',
  title: '어드민/에어컨과 시간',
  component: Page,
  parameters: { nextjs: { navigation: { pathname: adminRoutes.units } } },
} satisfies Meta<typeof Page>

export default meta
type Story = StoryObj<typeof meta>
export const Default: Story = { name: '기본' }
export const Wrong: Story = {
  name: '시간을 비웠을 때',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.clear(await canvas.findByRole('textbox', { name: `${sampleData.content.units.items[0].name} 한 대 시간(분)` }))
    await userEvent.click(canvas.getAllByRole('button', { name: '저장' })[0])
    await expect((await canvas.findAllByText('한 대 세척 시간을 숫자로 적어 주세요.'))[0]).toBeVisible()
    await expect(site.save).not.toHaveBeenCalled()
  },
}
