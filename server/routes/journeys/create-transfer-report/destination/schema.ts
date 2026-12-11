import { z } from 'zod'
import { Request, Response } from 'express'
import { createSchema } from '../../../../middleware/validation/validationMiddleware'
import PrisonRegisterService from '../../../../services/apis/prisonRegisterService'
import { validateAndTransformCodedDescription } from '../../../../utils/validations/validateCodedDescription'
import { CodedDescription } from '../../../../@types/journeys'

const ERR_MESSAGE = 'Enter and select a prison'

export const schemaFactory = (prisonRegisterService: PrisonRegisterService) => async (req: Request, res: Response) => {
  const prisons = await prisonRegisterService.getPrisons({ res })
  if (!prisons) throw new Error('Reference data unavailable')

  return createSchema({
    destination: z.array(
      z
        .string()
        .transform(
          req.body.save === undefined
            ? val => ({ code: val, description: '' }) as CodedDescription
            : validateAndTransformCodedDescription(prisons, ERR_MESSAGE),
        ),
    ),
    'add-destination-add-another': z.string().optional(),
    save: z.string().optional(),
    remove: z.string().optional(),
  })
}

export type SchemaType = z.infer<Awaited<ReturnType<ReturnType<typeof schemaFactory>>>>
