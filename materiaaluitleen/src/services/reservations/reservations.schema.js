// // For more information about this file see https://dove.feathersjs.com/guides/cli/service.schemas.html
import { resolve } from '@feathersjs/schema'
import { Type, getValidator, querySyntax } from '@feathersjs/typebox'
import { ObjectIdSchema } from '@feathersjs/typebox'
import { dataValidator, queryValidator } from '../../validators.js'

// Main data model schema
export const reservationSchema = Type.Object(
  {
    _id: ObjectIdSchema(),
    text: Type.String()
  },
  { $id: 'Reservation', additionalProperties: false }
)
export const reservationValidator = getValidator(reservationSchema, dataValidator)
export const reservationResolver = resolve({})

export const reservationExternalResolver = resolve({})

// Schema for creating new entries
export const reservationDataSchema = Type.Pick(reservationSchema, ['text'], {
  $id: 'ReservationData'
})
export const reservationDataValidator = getValidator(reservationDataSchema, dataValidator)
export const reservationDataResolver = resolve({})

// Schema for updating existing entries
export const reservationPatchSchema = Type.Partial(reservationSchema, {
  $id: 'ReservationPatch'
})
export const reservationPatchValidator = getValidator(reservationPatchSchema, dataValidator)
export const reservationPatchResolver = resolve({})

// Schema for allowed query properties
export const reservationQueryProperties = Type.Pick(reservationSchema, ['_id', 'text'])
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
