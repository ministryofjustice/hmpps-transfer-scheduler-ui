import type { AuthenticationClient } from '@ministryofjustice/hmpps-auth-clients'
import CustomRestClient, { ApiRequestContext } from '../../data/customRestClient'
import config from '../../config'
import logger from '../../../logger'
import { components } from '../../@types/transferSchedulerApi'

export default class CalculateReleaseDatesService {
  private restClient: CustomRestClient

  constructor(protected readonly authenticationClient: AuthenticationClient) {
    this.restClient = new CustomRestClient(
      'Calculate Release Dates API',
      config.apis.calculateReleaseDates,
      logger,
      authenticationClient,
      false,
    )
  }

  getLatestReleaseDates(context: ApiRequestContext, prisonNumber: string) {
    return this.restClient.withContext(context).get<components>({
      path: `/calculation/${prisonNumber}/latest`,
    })
  }
}
