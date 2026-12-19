import { chromium, expect } from "@playwright/test";
import test from "@playwright/test";
import path from "node:path"

test("File upload using Playwright", async({})=>{

     let browser = await chromium.launch({headless: false})
     let browserContext = await browser.newContext()
     let page = await browserContext.newPage()
    

    //Login into salesforce
    await page.goto("https://login.salesforce.com/")
    await page.getByPlaceholder("Enter your email address...").fill("wingaya3devi@gmail.com")
    await page.getByRole("button",{name:'Continue', exact: true}).click()
    await page.waitForTimeout(3000)
    await page.getByRole("textbox").fill("salesforce")
    await page.getByRole("button",{name: 'Log In'}).click()

    // //click on App launcher
    await page.getByRole("button",{name: 'App Launcher'}).click()
    await page.getByRole("button",{name: 'View All Applications'}).click()
    await page.getByPlaceholder("Search apps or items...").fill('accounts')
    await page.getByRole("link",{name:'Accounts'}).click()

    // //create new account
    await page.getByRole("button",{name:'New',exact: true}).click()
    await page.getByRole("textbox",{name:'Account Name'}).fill("asd")
    await page.getByRole("combobox",{name: 'Rating'}).click()
    await page.getByRole("option",{name:'Warm'}).check()
    await page.getByRole("combobox",{name: 'Type'}).click()
    await page.getByRole("option",{name: 'Prospect'}).click()
    await page.getByRole("combobox",{name: 'Industry'}).click()
    await page.getByRole("option",{name: 'Banking'}).click()
    await page.getByRole("combobox",{name: 'Ownership'}).click()
    await page.getByRole("option",{name:'Public'}).click()
    await page.getByRole("button",{name:'Save'}).click()
    expect(page.locator("[name='primaryField']")).toHaveText("Adhi")

    //upload files
    expect(page.locator("a.slds-truncate").first()).toHaveText('asd')
    await page.locator("a.slds-truncate").first().click()
    let fileUploadRef = page.waitForEvent("filechooser")
    let fileUpload = page.locator(".slds-file-selector__button")
    await fileUpload.scrollIntoViewIfNeeded()
    await fileUpload.click()
    const uploadFile = await fileUploadRef
    await uploadFile.setFiles(path.join(__dirname,'../Data/background.jpg'))
    expect(page.locator("div.fileName")).toHaveText("background.jpg")
    await page.getByRole("button",{name:'Done'}).click()

})