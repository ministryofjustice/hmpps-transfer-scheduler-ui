import { Request, Response } from 'express'
import { SchemaType } from './schema'
import PrisonRegisterService from '../../../../services/apis/prisonRegisterService'

export class CreateTransferReportDestinationController {
  constructor(private readonly prisonRegisterService: PrisonRegisterService) {}

  GET = async (req: Request, res: Response) => {
    const { destination } = req.journeyData.createTransferReport!

    const prisons = await this.prisonRegisterService.getPrisons({ res })
    if (!prisons) throw new Error('Unable to get list of prisons')

    res.render('create-transfer-report/destination/view', {
      backUrl: 'report-type',
      destinations: res.locals.formResponses?.['destination'] ?? destination?.map(({ code }) => code) ?? [''],
      prisons: prisons.filter(({ code }) => code !== res.locals.user.getActiveCaseloadId()),
    })
  }

  POST = async (req: Request<unknown, unknown, SchemaType>, res: Response) => {
    if (req.body.save !== undefined) {
      if (
        req.journeyData.createTransferReport!.destination?.map(({ code }) => code).join(',') !==
        req.body.destination.map(({ code }) => code).join(',')
      ) {
        req.journeyData.createTransferReport!.destination = req.body.destination
        delete req.journeyData.createTransferReport!.linkId
      }
      return res.redirect('report')
    }

    // fallback no-js handling for add/remove actions
    req.body.destination ??= [{ code: '', description: '' }]
    if (req.body.remove !== undefined) {
      req.body.destination.splice(Number(req.body.remove), 1)
    } else if (req.body['add-destination-add-another'] !== undefined) {
      req.body.destination.push({ code: '', description: '' })
    }
    // Always redirect back to input even if we didn't find an action, which should be impossible but there is a small
    // possibility if JS is disabled after a page load or the user somehow removes all identities.
    req.flash(
      'formResponses',
      JSON.stringify({
        ...req.body,
        destination: req.body.destination.map(({ code }) => code),
      }),
    )
    return res.redirect(req.originalUrl)
  }
}
