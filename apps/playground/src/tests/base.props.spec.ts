import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/props')
})

test.describe('Props tests', () => {
  test('should receive props accordingly', async ({ page }) => {
    const input1 = page.getByTestId('input-otp-1')
    const input2 = page.getByTestId('input-otp-2')
    const input3 = page.getByTestId('input-otp-3')
    const container4 = page.locator(
      `[data-input-otp-container]:has([data-testid="input-otp-4"])`,
    )
    const input5 = page.getByTestId('input-otp-5')
    const input6 = page.getByTestId('input-otp-6')
    const input7 = page.getByTestId('input-otp-7')

    await expect(input1).toBeDisabled()

    await expect(input2).toHaveAttribute('inputmode', 'numeric')

    await expect(input3).toHaveAttribute('inputmode', 'text')

    await expect(container4).toHaveClass('testclassname')

    await expect(input5).toHaveAttribute('maxLength', '3')

    await expect(input6).toHaveAttribute('id', 'testid')
    await expect(input6).toHaveAttribute('name', 'testname')

    await expect(input7).toHaveAttribute('pattern', ' ')
  })

  test('should take defaultValue without a React warning', async ({ page }) => {
    const errors: string[] = []
    page.on('console', message => {
      if (message.type() === 'error') errors.push(message.text())
    })
    await page.reload()

    const input8 = page.getByTestId('input-otp-8')
    await expect(input8).toHaveValue('123')
    await input8.press('End')
    await input8.pressSequentially('4')
    await expect(input8).toHaveValue('1234')

    // React warns when an input gets both `value` and `defaultValue`.
    expect(errors.filter(error => error.includes('defaultValue'))).toEqual([])
  })
})
