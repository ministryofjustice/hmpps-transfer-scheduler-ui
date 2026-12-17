import { z } from 'zod'
import { createSchema } from '../../middleware/validation/validationMiddleware'

const statusEnum = z.enum(['SCHEDULED', 'IN_TRANSIT', 'COMPLETED', 'CANCELLED', 'EXPIRED'])

export const schema = createSchema({
  reason: z.string().optional(),
  status: z.union([statusEnum.transform(val => [val]), z.array(statusEnum)]).optional(),
  sort: z.string().optional(),
  size: z
    .enum(['10', '25', '50', '100'])
    .optional()
    .transform(val => {
      if (!val) return 50
      const num = Number(val)
      if (!Number.isNaN(num)) return num
      return 50
    }),
  page: z
    .string()
    .optional()
    .transform(val => {
      if (!val) return 1
      const num = Number(val)
      if (!Number.isNaN(num)) return num
      return 1
    }),
})

type SchemaType = z.infer<typeof schema>
export type ResQuerySchemaType = SchemaType & { validated?: SchemaType }
