import { Services } from '../../../../services'
import { BaseRouter } from '../../../common/routes'
import { CreateTransferReportPrintController } from './controller'
import { Page } from '../../../../services/auditService'

export const CreateTransferReportPrintRoutes = ({
  transferReportAdditionalDetailsService,
  populatePrisonerFromJourneyData,
}: Services) => {
  const { router, get } = BaseRouter()

  const controller = new CreateTransferReportPrintController(transferReportAdditionalDetailsService)

  get(
    '/',
    Page.PRINT_TRANSFER_REPORT,
    populatePrisonerFromJourneyData(req => req.journeyData.prisonerDetails?.prisonerNumber),
    controller.GET,
  )

  return router
}
