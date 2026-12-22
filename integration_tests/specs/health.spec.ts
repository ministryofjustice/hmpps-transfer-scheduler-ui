import { expect, test } from '@playwright/test'
import hmppsAuth from '../mockApis/hmppsAuth'
import tokenVerification from '../mockApis/tokenVerification'

import { resetStubs } from '../testUtils'
import { stubPrisonRegisterApiHealth } from '../mockApis/prisonRegisterApi'
import { stubPrisonApiHealth } from '../mockApis/prisonApi'
import { stubPrisonerSearchPing } from '../mockApis/prisonerSearchApi'
import { stubTransferSchedulerPing } from '../mockApis/transferSchedulerApi'
import { stubDocumentGenerationPing } from '../mockApis/documentGenerationApi'
import { stubNonAssociationsPing } from '../mockApis/nonAssociationsApi'
import { stubCourtAppearanceSchedulerPing } from '../mockApis/courtAppearanceSchedulerApi'
import { stubExternalMovementsPing } from '../mockApis/externalMovementsApi'
import { stubPrisonAlertsPing } from '../mockApis/prisonerAlertsApi'
import { stubCaseNotesPing } from '../mockApis/caseNotesApi'
import { stubCalculateReleaseDatesPing } from '../mockApis/calculateReleaseDatesApi'
import { stubManageUsersApiHealth } from '../mockApis/manageUsersApi'

test.describe('Health', () => {
  test.afterEach(async () => {
    await resetStubs()
  })

  test.describe('All healthy', () => {
    test.beforeEach(async () => {
      await Promise.all([
        hmppsAuth.stubPing(),
        tokenVerification.stubPing(),
        stubPrisonRegisterApiHealth(),
        stubPrisonApiHealth(),
        stubPrisonerSearchPing(),
        stubTransferSchedulerPing(),
        stubDocumentGenerationPing(),
        stubNonAssociationsPing(),
        stubCourtAppearanceSchedulerPing(),
        stubExternalMovementsPing(),
        stubPrisonAlertsPing(),
        stubCaseNotesPing(),
        stubCalculateReleaseDatesPing(),
        stubManageUsersApiHealth(),
      ])
    })

    test('Health check is accessible and status is UP', async ({ page }) => {
      const response = await page.request.get('/health')
      const payload = await response.json()
      expect(payload.status).toBe('UP')
    })

    test('Ping is accessible and status is UP', async ({ page }) => {
      const response = await page.request.get('/ping')
      const payload = await response.json()
      expect(payload.status).toBe('UP')
    })

    test('Info is accessible', async ({ page }) => {
      const response = await page.request.get('/info')
      const payload = await response.json()
      expect(payload.build.name).toBe('hmpps-transfer-scheduler-ui')
    })
  })

  test.describe('Some unhealthy', () => {
    test.beforeEach(async () => {
      await Promise.all([hmppsAuth.stubPing(), tokenVerification.stubPing(500)])
    })

    test('Health check status is down', async ({ page }) => {
      const response = await page.request.get('/health')
      const payload = await response.json()
      expect(payload.status).toBe('DOWN')
      expect(payload.components.hmppsAuth.status).toBe('UP')
      expect(payload.components.tokenVerification.status).toBe('DOWN')
      expect(payload.components.tokenVerification.details.status).toBe(500)
      expect(payload.components.tokenVerification.details.attempts).toBe(3)
    })
  })
})
