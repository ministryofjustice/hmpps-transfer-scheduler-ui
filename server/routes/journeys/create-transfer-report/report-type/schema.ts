import { z } from 'zod'
import { createSchema } from '../../../../middleware/validation/validationMiddleware'

export const schema = createSchema({
  type: z.enum(['LINK', 'PRINT'], {
    message: 'Select whether you want to generate a share link or to print a report',
  }),
})

export type SchemaType = z.infer<typeof schema>
