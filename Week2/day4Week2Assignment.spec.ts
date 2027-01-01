import test from "@playwright/test"; //importing test from playwright/test
test("CSS selectors",async({page})=>{ //using page ficture method to get context,page from chromium
await page.goto("https://login.salesforce.com/?locale=in") //url 
await page.locator('input').first().fill('dilipkumar.rajendran@testleaf.com')//input mail id
await page.locator('button[type="button"]').click()// click button

})