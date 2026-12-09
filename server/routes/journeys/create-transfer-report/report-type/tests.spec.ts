import { expect, Page, test } from '@playwright/test'
import { v4 as uuidV4 } from 'uuid'
import { stubGetPrisonerImage } from '../../../../../integration_tests/mockApis/prisonApi'
import { stubGetPrisonerDetails } from '../../../../../integration_tests/mockApis/prisonerSearchApi'
import auth from '../../../../../integration_tests/mockApis/hmppsAuth'
import { stubComponents } from '../../../../../integration_tests/mockApis/componentsApi'
import { login, resetStubs } from '../../../../../integration_tests/testUtils'
import { testPrisonerDetails } from '../../../../../integration_tests/data/testData'
import { CreateReportTypePage } from './test.page'
import { stubSearchTransfersByPerson } from '../../../../../integration_tests/mockApis/transferSchedulerApi'
import { stubGetPrisons } from '../../../../../integration_tests/mockApis/prisonRegisterApi'

test.describe('/create-transfer-report/report-type', () => {
  test.beforeEach(async ({ page }) => {
    await Promise.all([
      auth.stubSignInPage(),
      stubComponents(),
      stubGetPrisonerImage(),
      stubGetPrisonerDetails(),
      stubSearchTransfersByPerson(
        {
          metadata: { totalElements: 0 },
          content: [],
        },
        testPrisonerDetails.prisonerNumber,
      ),
      stubGetPrisons(),
    ])
    await login(page)
  })

  test.afterEach(async () => {
    await resetStubs()
  })

  const startJourney = async (page: Page, journeyId: string) => {
    await page.goto(`/${journeyId}/create-transfer-report/start/${testPrisonerDetails.prisonerNumber}`)
    await page.goto(`/${journeyId}/create-transfer-report/report-type`)
  }

  test('should select to create a transfer report share link', async ({ page }) => {
    await await startJourney(page, uuidV4())

    // verify page content
    const testPage = await new CreateReportTypePage(page).verifyContent()

    await expect(testPage.linkRadio()).toBeVisible()
    await expect(testPage.linkRadio()).not.toBeChecked()
    await expect(testPage.printRadio()).toBeVisible()
    await expect(testPage.printRadio()).not.toBeChecked()
    await expect(testPage.continueButton()).toBeVisible()

    // verify validation error
    await testPage.clickContinue()
    await testPage.link('Select whether you want to generate a share link or to print a report').click()
    await expect(testPage.linkRadio()).toBeFocused()

    // verify next page routing
    await testPage.linkRadio().click()
    await testPage.clickContinue()
    expect(page.url()).toMatch(/\/create-transfer-report\/destination/)

    // verify input values are persisted
    await page.goBack()
    await page.reload()
    await expect(testPage.linkRadio()).toBeChecked()
  })

  test('should select to create a printable transfer report', async ({ page }) => {
    await await startJourney(page, uuidV4())

    // verify page content
    const testPage = await new CreateReportTypePage(page).verifyContent()

    // verify next page routing
    await testPage.printRadio().click()
    await testPage.clickContinue()
    expect(page.url()).toMatch(/\/create-transfer-report\/print/)

    // verify input values are persisted
    await page.goBack()
    await page.reload()
    await expect(testPage.printRadio()).toBeChecked()
  })
})
