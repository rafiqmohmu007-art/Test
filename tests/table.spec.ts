import { test,expect } from "@playwright/test";

test("launch browser", async ({ page }) => {
await page.goto('https://playground.bondaracademy.com/pages/iot-dashboard',{waitUntil:'domcontentloaded'});

await page.getByText("Tables & Data").click()
await page.getByText("Smart Table").click()

const tableRowByEmail=page.getByRole("row",{name:"snow@gmail.com"})
await tableRowByEmail.locator(".nb-edit").click()
await tableRowByEmail.getByPlaceholder("Age").fill("50")
await tableRowByEmail.locator(".nb-checkmark").click()
await page.waitForTimeout(3000)
await expect(tableRowByEmail.locator("td").last()).toHaveText("50")
await page.waitForTimeout(3000)
}) 
