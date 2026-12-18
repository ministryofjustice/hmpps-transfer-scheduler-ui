import { Response as SuperAgentResponse } from 'superagent'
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
      (retry?: boolean) => (err: Error, res: SuperAgentResponse) => {
        if (!retry) return false
        if (err) return true
        if (res?.statusCode) {
          return res.statusCode >= 500
        }
        return undefined
      },
    )
  }

  getLatestReleaseDates(context: ApiRequestContext, prisonNumber: string) {
    return this.restClient.withContext(context).get<components>({
      path: `/calculation/${prisonNumber}/latest`,
    })
  }
}
