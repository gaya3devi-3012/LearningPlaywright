import { test, chromium } from "@playwright/test";

test("Window handling using Playwright", async({})=>{
     let browser = await chromium.launch({headless: false})
     let browserContext = await browser.newContext()
     let page = await browserContext.newPage()

    await page.goto("https://www.leafground.com/window.xhtml")
    

    let childWindowPromise = browserContext.waitForEvent('page')
    await page.getByRole("button",{name:'Open',exact:true}).click()

    let childWindow = await childWindowPromise // resolving promise
    await childWindow.getByPlaceholder("E-mail Address").fill('testleaf@example.com')
    await childWindow.close() // close the child window

    await page.bringToFront() // back to parent

    let multiplewindowPromise = browserContext.waitForEvent('page')
    page.getByRole("button",{name: 'Open Multiple',exact:true}).click()
    await multiplewindowPromise

    let totalwindows = browserContext.pages()
    console.log(`Total number windows ${totalwindows.length}`);
    

    console.log(`Total child window ${totalwindows.length-1}`); // -1 indicates parent window
    







    
})