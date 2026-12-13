import test, { expect } from "@playwright/test";

test("Learning frames - Playwright", async({page})=>{
   await page.goto("https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm")
   page.on("dialog",async(alert)=>{
       await alert.accept()
    })
   page.waitForLoadState("domcontentloaded")
    let tryit = page.frameLocator("[name='iframeResult']")
    await tryit.locator("//button[text()='Try it']").click()
    await expect(tryit.locator("#demo")).toHaveText("You pressed OK!")
})
