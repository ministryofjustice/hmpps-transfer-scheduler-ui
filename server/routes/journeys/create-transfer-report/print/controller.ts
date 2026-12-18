import { Request, Response } from 'express'
import TransferReportAdditionalDetailsService from '../../../../services/transferReportAdditionalDetailsService'

export class CreateTransferReportPrintController {
  constructor(private readonly transferReportAdditionalDetailsService: TransferReportAdditionalDetailsService) {}

  GET = async (req: Request, res: Response) => {
    res.render('create-transfer-report/print/view', {
      backUrl: 'report-type',
      timestamp: new Date(),
      prisonerDetails: req.middleware?.prisonerData,
      ...(await this.transferReportAdditionalDetailsService.getDetails(
        { res },
        req.journeyData.prisonerDetails!.prisonerNumber,
      )),
    })
  }
}
