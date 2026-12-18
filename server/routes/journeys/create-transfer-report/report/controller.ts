import { Request, Response } from 'express'
import config from '../../../../config'
import CacheInterface from '../../../../data/cache/cacheInterface'
import { ShareLink } from '../../../../interfaces/shareLink'
import { randomString } from '../../../../utils/utils'
import TransferReportAdditionalDetailsService from '../../../../services/transferReportAdditionalDetailsService'

export class CreateTransferReportShareLinkController {
  constructor(
    private readonly transferReportAdditionalDetailsService: TransferReportAdditionalDetailsService,
    private readonly shareLinkStore: CacheInterface<ShareLink>,
  ) {}

  GET = async (req: Request, res: Response) => {
    res.render('create-transfer-report/report/view', {
      backUrl: 'destination',
      shareLink: req.journeyData.createTransferReport!.linkId,
      ingressUrl: config.ingressUrl,
      prisonerDetails: req.middleware?.prisonerData,
      ...(await this.transferReportAdditionalDetailsService.getDetails(
        { res },
        req.journeyData.prisonerDetails!.prisonerNumber,
      )),
    })
  }

  POST = async (req: Request, res: Response) => {
    const linkId = randomString(8)
    await this.shareLinkStore.set(
      linkId,
      {
        prisonNumber: req.journeyData.prisonerDetails!.prisonerNumber,
        destination: req.journeyData.createTransferReport!.destination!.map(({ code }) => code).join(','),
      },
      7 * 24 * 3600,
    )

    req.journeyData.createTransferReport!.linkId = linkId

    res.redirect(req.originalUrl)
  }
}
