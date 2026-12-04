import { Services } from '../../../../services'
import { BaseRouter } from '../../../common/routes'
import { CreateTransferReportPrintController } from './controller'
import { Page } from '../../../../services/auditService'

export const CreateTransferReportPrintRoutes = ({
  nonAssociationsService,
  prisonerAlertsService,
  caseNotesService,
}: Services) => {
  const { router, get } = BaseRouter()

  const controller = new CreateTransferReportPrintController(
    nonAssociationsService,
    prisonerAlertsService,
    caseNotesService,
  )

  get('/', Page.PRINT_TRANSFER_REPORT, controller.GET)

  return router
}
