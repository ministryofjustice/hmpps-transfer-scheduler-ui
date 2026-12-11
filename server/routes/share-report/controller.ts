import { Request, Response } from 'express'
import NonAssociationsService from '../../services/apis/nonAssociationsService'
import CacheInterface from '../../data/cache/cacheInterface'
import { ShareLink } from '../../interfaces/shareLink'
import TransferSchedulerService from '../../services/apis/transferSchedulerService'
import PrisonerSearchApiService from '../../services/apis/prisonerSearchService'
import PrisonerAlertsService from '../../services/apis/prisonerAlertsService'
import CaseNotesService from '../../services/apis/caseNotesService'
import { components } from '../../@types/transferSchedulerApi'
import Prisoner from '../../services/apis/model/prisoner'

export class TransferShareReportController {
  constructor(
    private readonly transferSchedulerService: TransferSchedulerService,
    private readonly prisonerSearchService: PrisonerSearchApiService,
    private readonly nonAssociationsService: NonAssociationsService,
    private readonly prisonerAlertsService: PrisonerAlertsService,
    private readonly caseNotesService: CaseNotesService,
    private readonly shareLinkStore: CacheInterface<ShareLink>,
  ) {}

  GET = async (req: Request<{ id: string }>, res: Response) => {
    const shareLink = await this.shareLinkStore.get(req.params.id)

    let transfer: components['schemas']['Transfer'] | undefined | null
    let prisoner: Prisoner | undefined | null

    if (shareLink?.transferId) {
      transfer = await this.transferSchedulerService.getTransfer({ res }, shareLink.transferId)

      if (!transfer || !['SCHEDULED', 'PLANNING'].includes(transfer?.stage ?? '')) {
        return res.notFound()
      }

      if (
        !res.locals.user.caseLoads?.find(
          ({ caseLoadId }) => caseLoadId === transfer!.destination?.code || caseLoadId === transfer!.prison.code,
        )
      ) {
        return res.notAuthorised()
      }

      prisoner = await this.prisonerSearchService.getPrisonerDetails({ res }, transfer.person.identifier)

      if (!prisoner) {
        return res.notFound()
      }
    } else if (shareLink?.prisonNumber && shareLink?.destination) {
      prisoner = await this.prisonerSearchService.getPrisonerDetails({ res }, shareLink.prisonNumber)

      if (!prisoner) {
        return res.notFound()
      }

      const destinationPrisons = shareLink.destination.split(',')

      if (
        !res.locals.user.caseLoads?.find(
          ({ caseLoadId }) => caseLoadId === prisoner!.prisonId || destinationPrisons.includes(caseLoadId),
        )
      ) {
        return res.notAuthorised()
      }
    } else {
      return res.notFound()
    }

    return res.render('share-report/view', {
      transfer: transfer && {
        ...transfer,
        label: transfer.stage === 'SCHEDULED' ? 'scheduled transfer' : 'planned transfer',
      },
      prisonerDetails: prisoner,
      nonAssociations: await this.nonAssociationsService
        .getPrisonerNonAssociations({ res }, prisoner.prisonerNumber)
        .then(({ nonAssociations }) => nonAssociations.map(({ otherPrisonerDetails }) => otherPrisonerDetails)),
      alerts: await this.prisonerAlertsService.getAlerts({ res }, prisoner.prisonerNumber),
      caseNotes: await this.caseNotesService.getCaseNotes({ res }, prisoner.prisonerNumber),
      originalUrl: req.originalUrl, // needed for miniProfile
    })
  }
}
