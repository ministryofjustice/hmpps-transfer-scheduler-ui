import { Services } from '../../../../services'
import { BaseRouter } from '../../../common/routes'
import { CreateTransferReportShareLinkController } from './controller'

export const CreateTransferReportShareLinkRoutes = ({
  transferReportAdditionalDetailsService,
  populatePrisonerFromJourneyData,
  shareLinkStore,
}: Services) => {
  const { router, get, post } = BaseRouter()

  const controller = new CreateTransferReportShareLinkController(transferReportAdditionalDetailsService, shareLinkStore)

  get(
    '/',
    populatePrisonerFromJourneyData(req => req.journeyData.prisonerDetails?.prisonerNumber),
    controller.GET,
  )
  post('/', controller.POST)

  return router
}
