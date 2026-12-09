import { test,expect } from "@playwright/test";

test("launch browser", async ({ page }) => {
await page.goto('https://playground.bondaracademy.com/pages/iot-dashboard',{waitUntil:'domcontentloaded'});

await page.getByText("Forms",{exact:true}).click();
await expect(page.getByText("Form Layouts",{exact:true})).toBeVisible()
await page.getByText("Form Layouts",{exact:true}).click()

await expect(page.locator("#exampleInputEmail1")).toBeVisible()
await page.locator("#exampleInputEmail1").fill("rafiqmohmu007@gmail.com")

await expect(page.locator("#exampleInputPassword1")).toBeVisible()
await page.locator("#exampleInputPassword1").fill("Rafiq@#12345")

await page.getByLabel("Check me out").check({force:true})



await page.getByRole("button",{name:"submit"}).nth(1).click();
await page.waitForTimeout(5000)

})