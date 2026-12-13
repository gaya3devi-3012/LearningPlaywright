import test, { expect } from "@playwright/test";

test("Learn autowaits in playwright",async({page})=>{

    await page.goto("https://leafground.com/waits.xhtml")

    // wait for visible element
    await page.locator('button[name="j_idt87:j_idt89"]').click()
    await page.getByRole("button",{name: 'I am here',exact: true}).waitFor({state: 'visible'})
    expect(page.getByRole("button",{name: 'I am here',exact: true})).toBeVisible()

    // //wait for element to disappear
    await page.locator('button[name="j_idt87:j_idt92"]').click()
    await page.getByRole("button",{name: 'I am about to hide'}).waitFor({state:'hidden'})
    expect(page.getByRole("button",{name: 'I am about to hide'})).toBeHidden()

    //wait for clickability
    await page.locator('button[name="j_idt87:j_idt95"]').click()
    await page.locator('button[name="j_idt87:j_idt96"]').isEnabled()
    expect(page.locator('button[name="j_idt87:j_idt96"]')).toBeEnabled()

    //wait for text change
    await page.locator('button[name="j_idt87:j_idt98"]').click()
    await page.getByText('I am going to change!').isVisible()
    await expect(page.getByText('Did you notice?')).toBeVisible()
})
