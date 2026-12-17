import { Services } from '../../services'
import { BaseRouter } from '../common/routes'
import { TransferHistoryController } from './controller'
import { Page } from '../../services/auditService'
import { validateOnGET } from '../../middleware/validation/validationMiddleware'
import { schema } from './schema'

export const TransferHistoryRoutes = ({ transferSchedulerService, populatePrisonerMiddleware }: Services) => {
  const { router, get } = BaseRouter()

  const controller = new TransferHistoryController(transferSchedulerService)

  get('/:prisonNumber', Page.TRANSFER_HISTORY, populatePrisonerMiddleware, validateOnGET(schema, '*'), controller.GET)

  return router
}
