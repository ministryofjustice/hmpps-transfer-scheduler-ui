import { expect, test } from '@playwright/test'
import auth from '../../../integration_tests/mockApis/hmppsAuth'
import { stubComponents } from '../../../integration_tests/mockApis/componentsApi'
import { stubGetPrisonerImage } from '../../../integration_tests/mockApis/prisonApi'
import { stubGetPrisonerDetails } from '../../../integration_tests/mockApis/prisonerSearchApi'
import { stubGetReasons, stubSearchTransferHistory } from '../../../integration_tests/mockApis/transferSchedulerApi'
import { login } from '../../../integration_tests/testUtils'
import { resetStubs } from '../../../integration_tests/mockApis/wiremock'
import { TransferHistoryPage } from './test.page'
import { verifyAuditEvents } from '../../../integration_tests/steps/verifyAuditEvents'
import { testPrisonerDetails } from '../../../integration_tests/data/testData'

test.describe('/view-court-appearance-history', () => {
  const prisonNumber = testPrisonerDetails.prisonerNumber

  test.beforeEach(async ({ page }) => {
    await Promise.all([
      auth.stubSignInPage(),
      stubComponents(),
      stubGetPrisonerImage(),
      stubGetPrisonerDetails(),
      stubGetReasons(),
      stubSearchTransferHistory(prisonNumber, {
        metadata: { totalElements: 11 },
        content: [
          {
            id: 'transfer-1',
            person: {
              identifier: 'A9965EA',
              firstName: 'PRISONER-NAME',
              lastName: 'PRISONER-SURNAME',
              cellLocation: '1-2-34',
            },
            prison: {
              code: 'LEI',
              name: 'LEEDS',
            },
            status: { code: 'SCHEDULED', description: 'Scheduled' },
            schedule: {
              start: '2001-01-01T10:00:00',
            },
            destination: { code: 'P1', name: 'Prison One' },
            reason: { code: 'R1', description: 'Reason One' },
            logistics: { code: 'L1', description: 'Logistics One' },
            stage: 'SCHEDULED',
          },
        ],
      }),
    ])
    await login(page)
  })

  test.afterEach(async () => {
    await resetStubs()
  })

  test('should show view transfer history page', async ({ page }) => {
    await page.goto(`/view-transfer-history/${prisonNumber}`)

    const testPage = await new TransferHistoryPage(page).verifyContent()

    await expect(testPage.reasonInput()).toBeVisible()
    await expect(testPage.reasonInput()).toHaveValue('')

    await expect(page.getByText('From: LEEDS')).toBeVisible()
    await expect(page.locator('strong', { hasText: 'Destination' }).locator('..')).toContainText('Prison One')
    await expect(page.locator('strong', { hasText: 'Date' }).locator('..')).toContainText('1 January 2001')
    await expect(page.locator('strong', { hasText: 'Time' }).locator('..')).toContainText('10:00')
    await expect(page.locator('strong', { hasText: 'Reason' }).locator('..')).toContainText('Reason One')
    await expect(page.locator('strong', { hasText: 'Escort details' }).locator('..')).toContainText('Logistics One')

    await verifyAuditEvents([
      {
        what: 'PAGE_VIEW__TRANSFER_HISTORY',
        subjectType: 'PRISONER_ID',
        subjectId: 'A9965EA',
        details: expect.stringContaining(`"pageName":"TRANSFER_HISTORY","activeCaseLoadId":"LEI"`),
        service: 'hmpps-transfer-scheduler-ui',
        who: 'USER1',
        correlationId: expect.any(String),
        when: expect.any(String),
      },
    ])
  })
})
