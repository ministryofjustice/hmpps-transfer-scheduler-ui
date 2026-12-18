import { Request, Response } from 'express'
import { FLASH_KEY__SHARE_LINK } from '../../../utils/constants'
import config from '../../../config'
import CacheInterface from '../../../data/cache/cacheInterface'
import { ShareLink } from '../../../interfaces/shareLink'
import { randomString } from '../../../utils/utils'
import TransferReportAdditionalDetailsService from '../../../services/transferReportAdditionalDetailsService'

export class TransferReportController {
  constructor(
    private readonly transferReportAdditionalDetailsService: TransferReportAdditionalDetailsService,
    private readonly shareLinkStore: CacheInterface<ShareLink>,
  ) {}

  GET = async (req: Request, res: Response) => {
    res.render('transfers/report/view', {
      showBreadcrumbs: true,
      transfer: req.middleware!.transfer,
      shareLink: req.flash(FLASH_KEY__SHARE_LINK)[0],
      ingressUrl: config.ingressUrl,
      ...(await this.transferReportAdditionalDetailsService.getDetails(
        { res },
        res.locals.prisonerDetails!.prisonerNumber,
      )),
    })
  }

  POST = async (req: Request, res: Response) => {
    const linkId = randomString(8)
    await this.shareLinkStore.set(linkId, { transferId: req.middleware!.transfer!.id }, 7 * 24 * 3600)
    req.flash(FLASH_KEY__SHARE_LINK, linkId)
    res.redirect(req.originalUrl)
  }
}
