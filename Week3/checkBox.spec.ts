import {test , chromium, expect} from "@playwright/test";

test("Learning checkbox", async ({page}) => {

    await page.goto("https://leafground.com/checkbox.xhtml")

    //check basic checkbox
    await page.locator(".ui-chkbox-box").first().click()

    //check notification checkbox
    await page.locator(".ui-chkbox-box").nth(1).click()
    await expect(page.getByText("Checked")).toBeVisible()

    //click on favorite language
    await page.locator(".ui-chkbox-box").nth(4).click()

    //verify tristate option is chosen
    const tristate = page.locator(".ui-chkbox-box").nth(7)
    await tristate.click()
    await expect(tristate).toHaveClass('ui-chkbox-box ui-widget ui-corner-all ui-state-default ui-state-hover ui-state-active ui-state-focus')

    //click on toggle switch
    await page.locator(".ui-toggleswitch-slider").click()
    await expect(page.getByText("Checked")).toBeVisible()

    // checkbox is disabled
    await expect(page.locator("div.ui-state-disabled")).toBeEnabled()

    page.waitForTimeout(3000)
    const selectMutliple =  page.locator("div.ui-selectcheckboxmenu")
    await selectMutliple.click()
    await selectMutliple.getByText("Paris").check()
    await page.getByLabel("Paris").check()
    await page.getByLabel("Rome").check()
  
})
