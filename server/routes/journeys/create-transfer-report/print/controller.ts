import { Request, Response } from 'express'
import NonAssociationsService from '../../../../services/apis/nonAssociationsService'
import PrisonerAlertsService from '../../../../services/apis/prisonerAlertsService'
import CaseNotesService from '../../../../services/apis/caseNotesService'

export class CreateTransferReportPrintController {
  constructor(
    private readonly nonAssociationsService: NonAssociationsService,
    private readonly prisonerAlertsService: PrisonerAlertsService,
    private readonly caseNotesService: CaseNotesService,
  ) {}

  GET = async (req: Request, res: Response) => {
    res.render('create-transfer-report/print/view', {
      backUrl: 'report-type',
      nonAssociations: await this.nonAssociationsService
        .getPrisonerNonAssociations({ res }, req.journeyData.prisonerDetails!.prisonerNumber)
        .then(({ nonAssociations }) => nonAssociations.map(({ otherPrisonerDetails }) => otherPrisonerDetails)),
      alerts: await this.prisonerAlertsService.getAlerts({ res }, req.journeyData.prisonerDetails!.prisonerNumber),
      caseNotes: await this.caseNotesService.getCaseNotes({ res }, req.journeyData.prisonerDetails!.prisonerNumber),
      timestamp: new Date(),
    })
  }
}
