import test ,{chromium, expect}  from "@playwright/test";

test("Launch Leaftap website and create lead button", async () => {
 let browser = await chromium.launch({headless: false})
 let browserContext = await browser.newContext()
 let page = await browserContext.newPage()

 await page.goto("https://leaftaps.com/opentaps/control/main")
 await page.locator('#username').fill('democsr2')
 await page.locator("#password").fill('crmsfa')
 await page.locator("[type='submit']").click()
 await page.locator("text='CRM/SFA'").click()
 await expect(page.getByText("Leads",{exact:true})).toBeVisible
 await page.getByText("Create Lead",{exact:true}).click() // click create lead
//  await expect(page.locator("#sectionHeaderTitle_leads")).toBeVisible() // checking Create lead page is loaded
 await page.locator("//td[@id=ext-gen549]/input").fill("Cognizant") //fill company name
 await page.locator("#createLeadForm_firstName").fill("Gayathri") //fill first name
 await page.locator("#createLeadForm_lastName").fill("Devi") //fill last name
 await page.locator("createLeadForm_generalProfTitle").fill("Mrs") // fill title
 await page.locator("#createLeadForm_departmentName").fill("IT") // fill dept
 await page.locator("3createLeadForm_annualRevenue").fill("2343434") // fill annual revenue
 await page.locator("#createLeadForm_primaryPhoneNumber").fill("2324567543")// fill mobile number
 await page.locator(".smallSubmit").click() // click om create lead button
})

test("Edit a lead", async ({page}) => {
    
 await page.goto("https://leaftaps.com/opentaps/control/main")
 //Login
 await page.locator('#username').fill('Demosalesmanager')
 await page.locator("#password").fill('crmsfa')
 await page.locator("[type='submit']").click()
 await page.locator("text='CRM/SFA'").click()
 await page.waitForLoadState()
 await page.locator("//a[contains(text(),'Leads')]").click() // Click leads
 await page.locator("//a[text()='Find Leads']").click() // click find leads link
 await page.locator("input[name='firstName']").last().fill('Harrish') // serach with first name
 await page.locator('button', {hasText:'Find Leads'}).click() // click on find leads buttons

 // to click the first Lead ID
// let table = page.locator(".x-grid3-header-offset table")
console.log("Tables: ", await page.locator("table").count());

let rows = page.locator(".x-grid3-row")
console.log("Total rows:", await rows.count());
let firstRow = rows.first() // to select first row
let col = firstRow.locator(".x-grid3-cell")
console.log("Total columns: ", await col.count());
let firstelement = await col.first().innerText()
console.log("First Lead id:", firstelement);
await firstRow.getByText("10276",({exact: true})).click()
await expect(page.locator("//div[contains(text(),'View Lead')]")).toBeVisible()

//click on Edit
await page.locator("//a[contains(text(),'Edit')]").click()
await page.locator("#updateLeadForm_companyName").fill("Abc company") // edit company name
await page.locator("#updateLeadForm_annualRevenue").fill("123456") // edit annual revenue
await page.locator("#updateLeadForm_departmentName").fill("Mentor") // edit dept
await page.locator("#updateLeadForm_description").fill("Playwright mentor") // add description
await page.locator(".smallSubmit").first().click()
await expect(page.getByText("View Lead").last()).toBeVisible()

})
