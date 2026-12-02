// // For more information about this file see https://dove.feathersjs.com/guides/cli/service.schemas.html
import { resolve } from '@feathersjs/schema'
import { Type, getValidator, querySyntax } from '@feathersjs/typebox'
import { ObjectIdSchema } from '@feathersjs/typebox'
import { dataValidator, queryValidator } from '../../validators.js'

// Main data model schema
export const reservationSchema = Type.Object(
  {
    _id: ObjectIdSchema(),
    materialId: Type.String({ objectid: true }),
    userId: Type.String({ objectid: true }),
    amount: Type.Integer({ minimum: 1 }),
    startDate: Type.String({ format: 'date' }),
    endDate: Type.String({ format: 'date' })
  },
  { $id: 'Reservation', additionalProperties: false }
)
export const reservationValidator = getValidator(reservationSchema, dataValidator)
export const reservationResolver = resolve({})

export const reservationExternalResolver = resolve({})

// Schema for creating new entries
export const reservationDataSchema = Type.Pick(reservationSchema, ['materialId', 'amount', 'startDate', 'endDate', 'endDate'], {
  $id: 'ReservationData'
})
export const reservationDataValidator = getValidator(reservationDataSchema, dataValidator)
export const reservationDataResolver = resolve({})

// Schema for updating existing entries
export const reservationPatchSchema = Type.Partial(Type.Pick(reservationSchema, ['startDate', 'endDate']), {
  $id: 'ReservationPatch'
})
export const reservationPatchValidator = getValidator(reservationPatchSchema, dataValidator)
export const reservationPatchResolver = resolve({})

// Schema for allowed query properties
export const reservationQueryProperties = Type.Pick(reservationSchema, ['_id', 'materialId', 'userId', 'amount', 'startDate', 'endDate', 'endDate'], {})
export const reservationQuerySchema = Type.Intersect(
  [
    querySyntax(reservationQueryProperties),
    // Add additional query properties here
    Type.Object({}, { additionalProperties: false })
  ],
  { additionalProperties: false }
)
export const reservationQueryValidator = getValidator(reservationQuerySchema, queryValidator)
export const reservationQueryResolver = resolve({})
