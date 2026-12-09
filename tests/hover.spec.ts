import { test,expect } from "@playwright/test";

test("launch browser", async ({ page }) => {
await page.goto('https://playground.bondaracademy.com/pages/iot-dashboard',{waitUntil:'domcontentloaded'});

await page.getByText("Modal & Overlays").click()
await page.getByText("Popover").click()


await page.getByRole("button",{name:"on hover"}).hover()
await expect(page.locator("nb-popover")).toHaveText("Hello, how are you today?")
await page.waitForTimeout(5000)
})