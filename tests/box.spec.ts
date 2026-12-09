import { test,expect } from "@playwright/test";

test("launch browser", async ({ page }) => {
await page.goto('https://playground.bondaracademy.com/pages/iot-dashboard',{waitUntil:'domcontentloaded'});

await page.getByText("Modal & Overlays").click()
await page.getByText("Toastr").click()

const toastType = page .locator(".form-group", { hasText: "Toast type:" })
  .getByRole("combobox");

await toastType.selectOption("success");
await expect(toastType).toHaveValue("success");

await page.locator("form-group", { hasText: "Position:" }).locator("nb-select").click();
await page.getByRole("list").getByText("bottom-start").click();
await page.waitForTimeout(3000);

await page.selectOption()
})

