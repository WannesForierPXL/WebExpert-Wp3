// // For more information about this file see https://dove.feathersjs.com/guides/cli/service.schemas.html
import { resolve, virtual } from '@feathersjs/schema'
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
    endDate: Type.String({ format: 'date' }),
    materialName: Type.String()
  },
  { $id: 'Reservation', additionalProperties: false }
)
export const reservationValidator = getValidator(reservationSchema, dataValidator)
export const reservationResolver = resolve({
  materialName: virtual(async (object, context) => {
    let material = await context.app.service('materials').get(object.materialId)
    return material.name
  })
})

export const reservationExternalResolver = resolve({})

// Schema for creating new entries
export const reservationDataSchema = Type.Pick(reservationSchema, ['materialId', 'amount', 'startDate', 'endDate'], {
  $id: 'ReservationData'
})
export const reservationDataValidator = getValidator(reservationDataSchema, dataValidator)
export const reservationDataResolver = resolve({
  userId: async (value, object, context) => {
    return context.params.user._id
  }
})

// Schema for updating existing entries
export const reservationPatchSchema = Type.Partial(Type.Pick(reservationSchema, ['startDate', 'endDate']), {
  $id: 'ReservationPatch'
})
export const reservationPatchValidator = getValidator(reservationPatchSchema, dataValidator)
export const reservationPatchResolver = resolve({})

// Schema for allowed query properties
export const reservationQueryProperties = Type.Pick(reservationSchema, ['_id', 'materialId', 'userId', 'amount', 'startDate', 'endDate'])
export const reservationQuerySchema = Type.Intersect(
  [
    querySyntax(reservationQueryProperties),
    // Add additional query properties here
    Type.Object({}, { additionalProperties: false })
  ],
  { additionalProperties: false }
)
export const reservationQueryValidator = getValidator(reservationQuerySchema, queryValidator)
export const reservationQueryResolver = resolve({
  userId: async (value, object, context) => {
    return context.params.user._id
  }
})
