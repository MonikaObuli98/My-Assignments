import { chromium,test } from "@playwright/test";
test("launch browser",async()=>{
    const browser = await chromium.launch({headless:false,channel:"chrome"})
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://github.com/MonikaObuli98/My-Assignments")
}
)
