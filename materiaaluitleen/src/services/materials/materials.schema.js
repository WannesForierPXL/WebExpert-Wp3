// // For more information about this file see https://dove.feathersjs.com/guides/cli/service.schemas.html
import { resolve } from '@feathersjs/schema'
import { Type, getValidator, querySyntax } from '@feathersjs/typebox'
import { ObjectIdSchema } from '@feathersjs/typebox'
import { dataValidator, queryValidator } from '../../validators.js'

// Main data model schema
export const materialSchema = Type.Object(
  {
    _id: ObjectIdSchema(),
    name: Type.String({ minLength: 2, maxLength: 50 }),
    category: Type.Union([
      Type.Literal('tent'),
      Type.Literal('koken'),
      Type.Literal('spel'),
      Type.Literal('ander')
    ]),
    quantity: Type.Integer({ minimum : 0 })
  },
  { $id: 'Material', additionalProperties: false }
)
export const materialValidator = getValidator(materialSchema, dataValidator)
export const materialResolver = resolve({})

export const materialExternalResolver = resolve({})

// Schema for creating new entries
export const materialDataSchema = Type.Pick(materialSchema, ['name','category','quantity'], {
  $id: 'MaterialData'
})
export const materialDataValidator = getValidator(materialDataSchema, dataValidator)
export const materialDataResolver = resolve({})

// Schema for updating existing entries
export const materialPatchSchema = Type.Partial(Type.Pick(materialSchema, ['name','category','quantity']), {
  $id: 'MaterialPatch'
})
export const materialPatchValidator = getValidator(materialPatchSchema, dataValidator)
export const materialPatchResolver = resolve({})

// Schema for allowed query properties
export const materialQueryProperties = Type.Pick(materialSchema, ['_id', 'category', 'name', 'quantity'])
export const materialQuerySchema = Type.Intersect(
  [
    querySyntax(materialQueryProperties),
    // Add additional query properties here
    Type.Object({}, { additionalProperties: false })
  ],
  { additionalProperties: false }
)
export const materialQueryValidator = getValidator(materialQuerySchema, queryValidator)
export const materialQueryResolver = resolve({})
