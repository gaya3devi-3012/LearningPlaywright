import test, { expect } from "@playwright/test";

test("Create lead using Playwright locators in Leaftaps website", async({page})=>{

    await page.goto("https://leaftaps.com/opentaps/control/main")
    let username = page.getByRole("textbox",{name:"Username"})
    await username.fill('democsr2')
    await page.getByRole("textbox",{name:"Password"}).fill('crmsfa')
    page.getByRole("button",{name:"Login"}).click()
    page.getByText("CRM/SFA",{exact:true}).click()
    // page.waitForLoadState("domcontentloaded")
    await expect(page.getByText("Leads",{exact:true})).toBeVisible
    await page.getByRole("link",{name: "Create Lead"}).click()
    await expect(page.locator("#sectionHeaderTitle_leads")).toBeVisible() // validate create lead page title
    await page.locator("#createLeadForm_companyName").fill("CTS") // fill company name
    await page.locator("#createLeadForm_firstName").fill("Gayathri") //fill first name
    await page.locator("#createLeadForm_lastName").fill("Devi") //fill last name
    await page.locator("#createLeadForm_personalTitle").fill("Hello") // fill Saluatation
    await page.locator("#createLeadForm_generalProfTitle").fill("Mrs") // fill title
    await page.locator("input[name='departmentName']").fill("IT") //fill department
    await page.locator("#createLeadForm_annualRevenue").fill("123456789") // fill revenue
    await page.locator("#createLeadForm_primaryPhoneNumber").fill("9233463123")
    await page.locator(".smallSubmit").click() 
    await expect(page.getByText("View Lead", {exact: true})).toHaveText("View Lead")//Create lead is successful

    //playwright locators(also Role name) is not available for most of the elements.
})
