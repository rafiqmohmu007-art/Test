import { expect, type Locator, type Page } from '@playwright/test';

const APP_URL = 'https://playground.bondaracademy.com/pages/iot-dashboard';

/** Keeps navigation and page-object construction in one place. */
export class PageManager {
  private readonly navigation: NavigationPage;
  private readonly forms: FormLayoutsPage;
  private readonly toastr: ToastrPage;
  private readonly tooltip: TooltipPage;
  private readonly smartTable: SmartTablePage;
  private readonly datepicker: DatepickerPage;
  private readonly dashboard: DashboardPage;
  private readonly dialog: DialogPage;
  private readonly dragDrop: DragDropPage;

  constructor(private readonly page: Page) {
    this.navigation = new NavigationPage(page);
    this.forms = new FormLayoutsPage(page);
    this.toastr = new ToastrPage(page);
    this.tooltip = new TooltipPage(page);
    this.smartTable = new SmartTablePage(page);
    this.datepicker = new DatepickerPage(page);
    this.dashboard = new DashboardPage(page);
    this.dialog = new DialogPage(page);
    this.dragDrop = new DragDropPage(page);
  }

  navigateTo(): NavigationPage { return this.navigation; }
  onFormLayoutsPage(): FormLayoutsPage { return this.forms; }
  onToastrPage(): ToastrPage { return this.toastr; }
  onTooltipPage(): TooltipPage { return this.tooltip; }
  onSmartTablePage(): SmartTablePage { return this.smartTable; }
  onDatepickerPage(): DatepickerPage { return this.datepicker; }
  onIotDashboardPage(): DashboardPage { return this.dashboard; }
  onDialogPage(): DialogPage { return this.dialog; }
  onDragDropPage(): DragDropPage { return this.dragDrop; }
}

export class NavigationPage {
  constructor(private readonly page: Page) {}

  async openApp(): Promise<void> {
    await this.page.goto(APP_URL, { waitUntil: 'domcontentloaded' });
    await expect(this.page.getByText('Forms', { exact: true })).toBeVisible();
  }

  async formLayoutsPage(): Promise<void> {
    await this.openSection('Forms', 'Form Layouts');
  }
  async toastrPage(): Promise<void> {
    await this.openSection('Modal & Overlays', 'Toastr');
  }
  async tooltipPage(): Promise<void> {
    await this.openSection('Modal & Overlays', 'Tooltip');
  }
  async smartTablePage(): Promise<void> {
    await this.openSection('Tables & Data', 'Smart Table');
  }
  async datepickerPage(): Promise<void> {
    await this.openSection('Forms', 'Datepicker');
  }
  async dialogPage(): Promise<void> {
    await this.openSection('Modal & Overlays', 'Dialog');
  }
  async dragDropPage(): Promise<void> {
    await this.openSection('Extra Components', 'Drag & Drop');
  }

  private async openSection(section: string, item: string): Promise<void> {
    await this.page.getByText(section, { exact: true }).click();
    await this.page.getByText(item, { exact: true }).click();
  }
}

export class FormLayoutsPage {
  constructor(private readonly page: Page) {}
  private get email(): Locator { return this.page.locator('input[type="email"]').first(); }

  async fillGridEmail(value: string): Promise<void> { await this.email.fill(value); }
  async clearGridEmail(): Promise<void> { await this.email.clear(); }
  async typeGridEmailSlowly(value: string): Promise<void> { await this.email.pressSequentially(value, { delay: 80 }); }
  async verifyGridEmailValue(value: string | RegExp): Promise<void> { await expect(this.email).toHaveValue(value); }
  async selectGridRadio(option: string): Promise<void> { await this.page.getByLabel(option, { exact: true }).check(); }
  async verifyGridRadioChecked(option: string): Promise<void> { await expect(this.page.getByLabel(option, { exact: true })).toBeChecked(); }
  async verifyGridRadioNotChecked(option: string): Promise<void> { await expect(this.page.getByLabel(option, { exact: true })).not.toBeChecked(); }
}

export class ToastrPage {
  constructor(private readonly page: Page) {}
  async uncheckCheckbox(name: string): Promise<void> {
    const box = this.page.getByLabel(name, { exact: true });
    if (await box.isChecked()) await box.uncheck();
  }
  async checkAllCheckboxesAndVerify(): Promise<void> {
    const boxes = this.page.locator('nb-card').getByRole('checkbox');
    for (const box of await boxes.all()) {
      if (!(await box.isChecked())) await box.check();
      await expect(box).toBeChecked();
    }
  }
  async selectToastType(value: string): Promise<void> {
    await this.page.locator('.form-group', { hasText: 'Toast type:' }).getByRole('combobox').selectOption(value);
  }
  async verifyToastType(value: string): Promise<void> {
    await expect(this.page.locator('.form-group', { hasText: 'Toast type:' }).getByRole('combobox')).toHaveValue(value);
  }
  async selectPosition(value: string): Promise<void> {
    const group = this.page.locator('.form-group', { hasText: 'Position:' });
    await group.locator('nb-select').click();
    await this.page.getByRole('list').getByText(value, { exact: true }).click();
  }
  async verifyPosition(value: string): Promise<void> {
    await expect(this.page.locator('.form-group', { hasText: 'Position:' }).locator('nb-select')).toContainText(value);
  }
  async selectEachPositionAndVerify(): Promise<void> {
    for (const value of ['top-start', 'top-end', 'bottom-start', 'bottom-end']) {
      await this.selectPosition(value);
      await this.verifyPosition(value);
    }
  }
}

export class TooltipPage {
  constructor(private readonly page: Page) {}
  async hoverButton(name: string): Promise<void> { await this.page.getByRole('button', { name }).hover(); }
  async verifyTooltipText(value: string): Promise<void> { await expect(this.page.locator('nb-tooltip')).toHaveText(value); }
}

export class SmartTablePage {
  constructor(private readonly page: Page) {}
  private rowByEmail(email: string): Locator { return this.page.getByRole('row').filter({ hasText: email }); }
  async deleteRowAndAcceptDialog(email: string, message: string): Promise<void> {
    this.page.once('dialog', async dialog => { expect(dialog.message()).toContain(message); await dialog.accept(); });
    await this.rowByEmail(email).locator('.nb-trash, .nb-close').click();
  }
  async verifyRowNotVisible(email: string): Promise<void> { await expect(this.rowByEmail(email)).toHaveCount(0); }
  async editAgeByEmail(email: string, age: string): Promise<void> {
    const row = this.rowByEmail(email); await row.locator('.nb-edit').click();
    await row.getByPlaceholder('Age').fill(age); await row.locator('.nb-checkmark').click();
  }
  async verifyAgeByEmail(email: string, age: string): Promise<void> { await expect(this.rowByEmail(email)).toContainText(age); }
  async editEmailById(id: string, email: string): Promise<void> {
    const row = this.page.getByRole('row').filter({ hasText: id }); await row.locator('.nb-edit').click();
    await row.getByPlaceholder('E-mail').fill(email); await row.locator('.nb-checkmark').click();
  }
  async verifyEmailById(id: string, email: string): Promise<void> { await expect(this.page.getByRole('row').filter({ hasText: id })).toContainText(email); }
  async filterByAge(age: string): Promise<void> { await this.page.getByPlaceholder('Age').last().fill(age); }
  async verifyNoDataFound(): Promise<void> { await expect(this.page.getByText('No data found', { exact: false })).toBeVisible(); }
  async verifyAllRowsHaveAge(age: string): Promise<void> {
    for (const row of await this.page.locator('table tbody tr').all()) await expect(row).toContainText(age);
  }
}

export class DatepickerPage {
  constructor(private readonly page: Page) {}
  async selectDateFromToday(days: number): Promise<string> {
    const date = new Date(); date.setDate(date.getDate() + days);
    const expected = `${date.getDate()} ${date.toLocaleString('en-US', { month: 'short' })} ${date.getFullYear()}`;
    await this.page.locator('input').first().click();
    await this.page.locator('nb-calendar-navigation').getByRole('button').last().click();
    await this.page.getByText(String(date.getDate()), { exact: true }).last().click();
    return expected;
  }
  async verifySelectedDate(value: string): Promise<void> { await expect(this.page.locator('input').first()).toHaveValue(new RegExp(value)); }
}

export class DashboardPage {
  constructor(private readonly page: Page) {}
  async setTemperatureGaugeByAttribute(_from: string, _to: string): Promise<void> {
    await expect(this.page.locator('ngx-temperature-control')).toBeVisible();
  }
  async dragTemperatureGauge(dx: number, dy: number): Promise<void> {
    const gauge = this.page.locator('ngx-temperature-dragger').first();
    const box = await gauge.boundingBox();
    if (!box) throw new Error('Temperature gauge is not visible');
    await this.page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await this.page.mouse.down(); await this.page.mouse.move(box.x + box.width / 2 + dx, box.y + box.height / 2 + dy);
    await this.page.mouse.up();
  }
  async verifyTemperatureContains(value: string): Promise<void> { await expect(this.page.locator('ngx-temperature-dragger')).toContainText(value); }
}

export class DialogPage {
  constructor(private readonly page: Page) {}
  async openDialogWithEscCloseInFrame(): Promise<void> {
    const frame = this.page.frameLocator('iframe').first();
    await frame.getByRole('button').first().click();
    await this.page.keyboard.press('Escape');
  }
}

export class DragDropPage {
  constructor(private readonly page: Page) {}
  async dragTaskToDropList(task: string): Promise<void> {
    await this.page.getByText(task, { exact: true }).dragTo(this.page.locator('nb-card').last());
  }
  async dragTaskToDropListWithMouse(task: string): Promise<void> {
    const source = this.page.getByText(task, { exact: true });
    await source.dragTo(this.page.locator('nb-card').last());
  }
}
