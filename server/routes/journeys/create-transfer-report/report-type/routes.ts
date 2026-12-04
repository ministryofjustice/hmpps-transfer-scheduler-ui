import { BaseRouter } from '../../../common/routes'
import { CreateTransferReportTypeController } from './controller'
import { validate } from '../../../../middleware/validation/validationMiddleware'
import { schema } from './schema'

export const CreateTransferReportTypeRoutes = () => {
  const { router, get, post } = BaseRouter()
  const controller = new CreateTransferReportTypeController()

  get('/', controller.GET)
  post('/', validate(schema), controller.POST)

  return router
}
