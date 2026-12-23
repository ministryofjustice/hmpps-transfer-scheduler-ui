import type { AuthenticationClient } from '@ministryofjustice/hmpps-auth-clients'
import CustomRestClient, { ApiRequestContext } from '../../data/customRestClient'
import config from '../../config'
import logger from '../../../logger'

export default class PrisonerAlertsService {
  private restClient: CustomRestClient

  constructor(protected readonly authenticationClient: AuthenticationClient) {
    this.restClient = new CustomRestClient(
      'Prisoner Alerts API',
      config.apis.prisonerAlerts,
      logger,
      authenticationClient,
      false,
    )
  }

  getAlerts(context: ApiRequestContext, prisonNumber: string) {
    return this.restClient.withContext(context).get({
      path: `/prisoners/${prisonNumber}/alerts?isActive=true`,
    })
  }
}
