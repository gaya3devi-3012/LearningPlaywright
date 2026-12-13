import test, { expect } from "@playwright/test";

test('practice radio button', async({page})=>{

    await page.goto("https://leafground.com/radio.xhtml")

    page.waitForLoadState("domcontentloaded")

    // verify pre-checked safari
    await expect(page.getByLabel("Safari",{exact:true}).nth(1)).toBeChecked()
    
    // //verify pre-checked 21-40
    await expect(page.getByLabel("21-40 Years")).toBeChecked()

    //select browser
    await page.locator("label[for='j_idt87:console1:0']").click()
    

    //select city
   await page.locator("label[for='j_idt87:city2:0']").click()
})
