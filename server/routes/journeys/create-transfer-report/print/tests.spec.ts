import { Page, test } from '@playwright/test'
import { v4 as uuidV4 } from 'uuid'
import { stubGetPrisonerImage } from '../../../../../integration_tests/mockApis/prisonApi'
import { stubGetPrisonerDetails } from '../../../../../integration_tests/mockApis/prisonerSearchApi'
import auth from '../../../../../integration_tests/mockApis/hmppsAuth'
import { stubComponents } from '../../../../../integration_tests/mockApis/componentsApi'
import { login, resetStubs } from '../../../../../integration_tests/testUtils'
import { testNonAssociationResponse, testPrisonerDetails } from '../../../../../integration_tests/data/testData'
import { CreateReportPrintablePage } from './test.page'
import { stubSearchTransfersByPerson } from '../../../../../integration_tests/mockApis/transferSchedulerApi'
import { injectJourneyData } from '../../../../../integration_tests/steps/journey'
import { stubGetNonAssociations } from '../../../../../integration_tests/mockApis/nonAssociationsApi'
import { stubGetPrisonerAlerts } from '../../../../../integration_tests/mockApis/prisonerAlertsApi'
import { stubSearchCaseNotes } from '../../../../../integration_tests/mockApis/caseNotesApi'
import { stubGetLatestReleaseDatesCalculations } from '../../../../../integration_tests/mockApis/calculateReleaseDatesApi'

test.describe('/create-transfer-report/print', () => {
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
      stubGetNonAssociations(testNonAssociationResponse),
      stubGetPrisonerAlerts(),
      stubSearchCaseNotes(),
      stubGetLatestReleaseDatesCalculations(),
    ])
    await login(page)
  })

  test.afterEach(async () => {
    await resetStubs()
  })

  const startJourney = async (page: Page, journeyId: string) => {
    await page.goto(`/${journeyId}/create-transfer-report/start/${testPrisonerDetails.prisonerNumber}`)
    await injectJourneyData(page, journeyId, {
      createTransferReport: {
        backUrl: 'backUrl',
        historyQuery: '',
        type: 'PRINT',
      },
    })
    await page.goto(`/${journeyId}/create-transfer-report/print`)
  }

  test('should create printable transfer report', async ({ page }) => {
    await startJourney(page, uuidV4())

    // verify page content
    await new CreateReportPrintablePage(page).verifyContent()
  })
})
