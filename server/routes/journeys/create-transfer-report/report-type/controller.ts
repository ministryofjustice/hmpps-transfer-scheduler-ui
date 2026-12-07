import { Request, Response } from 'express'
import { SchemaType } from './schema'

export class CreateTransferReportTypeController {
  GET = async (req: Request, res: Response) => {
    const { type } = req.journeyData.createTransferReport!

    res.render('create-transfer-report/report-type/view', {
      backUrl: 'select-transfer',
      type,
    })
  }

  POST = async (req: Request<unknown, unknown, SchemaType>, res: Response) => {
    req.journeyData.createTransferReport!.type = req.body.type
    res.redirect(req.body.type === 'LINK' ? 'destination' : 'print')
  }
}
