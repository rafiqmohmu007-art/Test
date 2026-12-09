
import { test } from '@playwright/test'
import { PageManager } from './POM/Page/PageManager'

// Same tests as ui-components-copy.spec.ts, rewritten to use the Page Object Model.
// All locators and actions live in ./POM/Page — the tests only describe WHAT to do.

let pm: PageManager

test.beforeEach(async ({ page }) => {
    pm = new PageManager(page)
    await pm.navigateTo().openApp()
})

test.describe('Form Layouts page', () => {

    test.beforeEach(async () => {
        await pm.navigateTo().formLayoutsPage()
    })

    test('Input fields', { tag: ['@smoke', '@fields'] }, async () => {
        const formLayouts = pm.onFormLayoutsPage()

        await formLayouts.fillGridEmail('test@test.com')
        await formLayouts.clearGridEmail()
        await formLayouts.typeGridEmailSlowly('test2@test.com')

        await formLayouts.verifyGridEmailValue('test2@test.com')
        await formLayouts.verifyGridEmailValue(/test.com/)
    })

    test('radio buttons', { tag: ['@smoke', '@radio'] }, async () => {
        const formLayouts = pm.onFormLayoutsPage()

        await formLayouts.selectGridRadio('Option 2')
        await formLayouts.verifyGridRadioChecked('Option 2')
        await formLayouts.verifyGridRadioNotChecked('Option 1')

        await formLayouts.selectGridRadio('Option 1')
        await formLayouts.verifyGridRadioChecked('Option 1')
        await formLayouts.verifyGridRadioNotChecked('Option 2')
    })
})

test('checkboxes', async () => {
    await pm.navigateTo().toastrPage()

    await pm.onToastrPage().uncheckCheckbox('Hide on click')
    await pm.onToastrPage().checkAllCheckboxesAndVerify()
})

test('Lists and dropdowns', async () => {
    await pm.navigateTo().toastrPage()
    const toastr = pm.onToastrPage()

    await toastr.selectToastType('info')
    await toastr.verifyToastType('info')

    await toastr.selectPosition('bottom-end')
    await toastr.verifyPosition('bottom-end')

    await toastr.selectEachPositionAndVerify()
})

test('tooltips', async () => {
    await pm.navigateTo().tooltipPage()

    await pm.onTooltipPage().hoverButton('Top')
    await pm.onTooltipPage().verifyTooltipText('This is a tooltip')
})

test('dialog box', async () => {
    await pm.navigateTo().smartTablePage()

    await pm.onSmartTablePage().deleteRowAndAcceptDialog('mdo@gmail.com', 'Are you sure you want to delete?')
    await pm.onSmartTablePage().verifyRowNotVisible('mdo@gmail.com')
})

test('web tables', async () => {
    await pm.navigateTo().smartTablePage()
    const table = pm.onSmartTablePage()

    await table.editAgeByEmail('twitter@outlook.com', '35')
    await table.verifyAgeByEmail('twitter@outlook.com', '35')

    await table.editEmailById('10', 'test@test.com')
    await table.verifyEmailById('10', 'test@test.com')

    const ages = ["20", "30", "40", "200"]
    for (const age of ages) {
        await table.filterByAge(age)
        if (age == "200") {
            await table.verifyNoDataFound()
        } else {
            await table.verifyAllRowsHaveAge(age)
        }
    }
})

test('datepicker', async () => {
    await pm.navigateTo().datepickerPage()

    const expectedDate = await pm.onDatepickerPage().selectDateFromToday(100)
    await pm.onDatepickerPage().verifySelectedDate(expectedDate)
})

test('sliders', async () => {
    const dashboard = pm.onIotDashboardPage()

    await dashboard.setTemperatureGaugeByAttribute('232.630', '232.630')
    await dashboard.dragTemperatureGauge(100, 100)
    await dashboard.verifyTemperatureContains('30')
})

test('iFrames', async () => {
    await pm.navigateTo().dialogPage()

    await pm.onDialogPage().openDialogWithEscCloseInFrame()
})

test('Drag & drop', async () => {
    await pm.navigateTo().dragDropPage()

    await pm.onDragDropPage().dragTaskToDropList('Clean my room')
    await pm.onDragDropPage().dragTaskToDropListWithMouse('Get groceries')
})

