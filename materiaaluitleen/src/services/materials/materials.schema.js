// // For more information about this file see https://dove.feathersjs.com/guides/cli/service.schemas.html
import { resolve } from '@feathersjs/schema'
import { Type, getValidator, querySyntax } from '@feathersjs/typebox'
import { ObjectIdSchema } from '@feathersjs/typebox'
import { dataValidator, queryValidator } from '../../validators.js'

// Main data model schema
export const materialSchema = Type.Object(
  {
    _id: ObjectIdSchema(),
    text: Type.String()
  },
  { $id: 'Material', additionalProperties: false }
)
export const materialValidator = getValidator(materialSchema, dataValidator)
export const materialResolver = resolve({})

export const materialExternalResolver = resolve({})

// Schema for creating new entries
export const materialDataSchema = Type.Pick(materialSchema, ['text'], {
  $id: 'MaterialData'
})
export const materialDataValidator = getValidator(materialDataSchema, dataValidator)
export const materialDataResolver = resolve({})

// Schema for updating existing entries
export const materialPatchSchema = Type.Partial(materialSchema, {
  $id: 'MaterialPatch'
})
export const materialPatchValidator = getValidator(materialPatchSchema, dataValidator)
export const materialPatchResolver = resolve({})

// Schema for allowed query properties
export const materialQueryProperties = Type.Pick(materialSchema, ['_id', 'text'])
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
