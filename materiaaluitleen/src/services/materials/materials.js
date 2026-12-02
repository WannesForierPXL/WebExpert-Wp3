// For more information about this file see https://dove.feathersjs.com/guides/cli/service.html
import { authenticate } from '@feathersjs/authentication'

import { hooks as schemaHooks } from '@feathersjs/schema'
import {
  materialDataValidator,
  materialPatchValidator,
  materialQueryValidator,
  materialResolver,
  materialExternalResolver,
  materialDataResolver,
  materialPatchResolver,
  materialQueryResolver
} from './materials.schema.js'
import { MaterialService, getOptions } from './materials.class.js'

export const materialPath = 'materials'
export const materialMethods = ['find', 'get', 'create', 'patch', 'remove']

export * from './materials.class.js'
export * from './materials.schema.js'

// A configure function that registers the service and its hooks via `app.configure`
export const material = app => {
  // Register our service on the Feathers application
  app.use(materialPath, new MaterialService(getOptions(app)), {
    // A list of all methods this service exposes externally
    methods: materialMethods,
    // You can add additional custom events to be sent to clients here
    events: []
  })
  // Initialize hooks
  app.service(materialPath).hooks({
    around: {
      all: [
        authenticate('jwt'),
        schemaHooks.resolveExternal(materialExternalResolver),
        schemaHooks.resolveResult(materialResolver)
      ]
    },
    before: {
      all: [
        schemaHooks.validateQuery(materialQueryValidator),
        schemaHooks.resolveQuery(materialQueryResolver)
      ],
      find: [],
      get: [],
      create: [
        schemaHooks.validateData(materialDataValidator),
        schemaHooks.resolveData(materialDataResolver)
      ],
      patch: [
        schemaHooks.validateData(materialPatchValidator),
        schemaHooks.resolveData(materialPatchResolver)
      ],
      remove: []
    },
    after: {
      all: []
    },
    error: {
      all: []
    }
  })
}
