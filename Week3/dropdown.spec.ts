import {test , chromium, expect} from "@playwright/test";

test("Learning dropdown", async () => {
     let browser = await chromium.launch({headless: false})
     let browserContext = await browser.newContext()
     let page = await browserContext.newPage()

     await page.goto("https://leafground.com/select.xhtml")

     await page.waitForLoadState("domcontentloaded")

    //select automation tool
    const tools = await page.locator("select.ui-selectonemenu").allTextContents()
    console.log((tools));
    const automationTool = page.locator(".ui-selectonemenu").first()
    await automationTool.selectOption({value:"Playwright"})
    const automationToolCount = await automationTool.count()
    console.log(automationToolCount);
    
    
    // select country
    const country = page.locator(".ui-inputfield").first()
    await country.click()
    await page.getByRole("option",{name: 'Brazil'}).click()

    //visible city
    await page.locator(".ui-inputfield").nth(1).click({timeout:2000})
    const listcity = page.getByRole("listbox")
    await expect(listcity).toBeVisible()
    await expect(listcity.getByRole("option",{name:'salvador'})).toBeVisible()
    await page.getByRole("option",{name:'salvador'}).click()

    // select 3 courses
    const course =  page.locator('.ui-button-text').first()
    await course.click()
    console.log("options count:", await course.getByRole("option",{name: 'Playwright',exact: true}).count());
    
    await page.getByRole("listbox").getByRole("option",{name: 'Playwright',exact: true}).click()
    await course.click()
    await course.getByRole("listbox").getByRole("option",{name: 'Appium',exact: true}).click()
    await course.click()
    await course.getByRole("listbox").getByRole("option",{name: 'RestAssured',exact: true}).click()

    //select language
    const allLanguage =await page.getByRole("combobox").allTextContents()
    console.log(allLanguage);
    await page.locator('.ui-selectonemenu-trigger').nth(2).click()
    await page.getByRole('listbox').getByRole('option',{name:'Tamil', exact: true}).click()

    //select 2 
    // await page.locator('.ui-selectonemenu-trigger').nth(3).click()
    // await page.getByRole('listbox').getByRole('option',{name: 'இரண்டு', exact: true}).click()

})
