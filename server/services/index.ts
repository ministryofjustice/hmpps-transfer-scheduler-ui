import { PermissionsService } from '@ministryofjustice/hmpps-prison-permissions-lib'
import { telemetry } from '@ministryofjustice/hmpps-azure-telemetry'
import { Request } from 'express'
import { dataAccess } from '../data'
import AuditService from './auditService'
import PrisonApiService from './apis/prisonApiService'
import logger from '../../logger'
import PrisonerSearchApiService from './apis/prisonerSearchService'
import config from '../config'
import { createRedisClient } from '../data/redisClient'
import CacheInterface from '../data/cache/cacheInterface'
import InMemoryCache from '../data/cache/inMemoryCache'
import RedisCache from '../data/cache/redisCache'
import { populatePrisonerDetails } from '../middleware/populatePrisonerDetails'
import PrisonRegisterService from './apis/prisonRegisterService'
import TransferSchedulerService from './apis/transferSchedulerService'
import { populateTransfer } from '../middleware/permissions/populateTransfer'
import { populateDocumentTemplate } from '../middleware/permissions/populateDocumentTemplate'
import DocumentGenerationService from './apis/documentGenerationService'
import NonAssociationsService from './apis/nonAssociationsService'
import CheckClashesService from './checkClashesService'
import CourtAppearanceSchedulerService from './apis/courtAppearanceSchedulerService'
import ExternalMovementsService from './apis/externalMovementsService'
import { ShareLink } from '../interfaces/shareLink'
import PrisonerAlertsService from './apis/prisonerAlertsService'
import CaseNotesService from './apis/caseNotesService'
import CalculateReleaseDatesService from './apis/calculateReleaseDatesService'
import TransferReportAdditionalDetailsService from './transferReportAdditionalDetailsService'

export const services = () => {
  const { applicationInfo, hmppsAuditClient, hmppsAuthClient } = dataAccess()
  const redisClient = config.redis.enabled ? createRedisClient() : null

  const cacheStore = <T>(prefix: string): CacheInterface<T> =>
    redisClient ? new RedisCache<T>(redisClient, prefix) : new InMemoryCache<T>(prefix)

  const prisonPermissionsService = PermissionsService.create({
    prisonerSearchConfig: config.apis.prisonerSearchApi,
    authenticationClient: hmppsAuthClient,
    logger,
    telemetryClient: telemetry,
  })

  const prisonerSearchService = new PrisonerSearchApiService(hmppsAuthClient, prisonPermissionsService)
  const transferSchedulerService = new TransferSchedulerService(hmppsAuthClient)
  const courtAppearanceSchedulerService = new CourtAppearanceSchedulerService(hmppsAuthClient)
  const externalMovementsService = new ExternalMovementsService(hmppsAuthClient)
  const nonAssociationsService = new NonAssociationsService(hmppsAuthClient)
  const prisonerAlertsService = new PrisonerAlertsService(hmppsAuthClient)
  const caseNotesService = new CaseNotesService(hmppsAuthClient)
  const calculateReleaseDatesService = new CalculateReleaseDatesService(hmppsAuthClient)
  return {
    applicationInfo,
    auditService: new AuditService(hmppsAuditClient),
    prisonApiService: new PrisonApiService(hmppsAuthClient, prisonerSearchService),
    prisonRegisterService: new PrisonRegisterService(hmppsAuthClient, cacheStore),
    nonAssociationsService,
    transferSchedulerService,
    prisonerSearchService,
    checkClashesService: new CheckClashesService(
      courtAppearanceSchedulerService,
      externalMovementsService,
      transferSchedulerService,
    ),
    transferReportAdditionalDetailsService: new TransferReportAdditionalDetailsService(
      nonAssociationsService,
      prisonerAlertsService,
      caseNotesService,
      calculateReleaseDatesService,
    ),
    cacheStore,
    populatePrisonerMiddleware: populatePrisonerDetails(prisonPermissionsService),
    populatePrisonerFromJourneyData: (
      getPrisonerNumberFunction: (req: Request) => string | undefined = req => req.params['prisonNumber'] as string,
    ) => populatePrisonerDetails(prisonPermissionsService, getPrisonerNumberFunction),
    populateTransferMiddleware: populateTransfer(transferSchedulerService, prisonerSearchService),
    populateDocumentTemplateMiddleware: populateDocumentTemplate(new DocumentGenerationService(hmppsAuthClient)),
    shareLinkStore: cacheStore('shareLink') as CacheInterface<ShareLink>,
  }
}

export type Services = ReturnType<typeof services>
