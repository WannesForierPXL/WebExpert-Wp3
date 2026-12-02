// For more information about this file see https://dove.feathersjs.com/guides/cli/service.html
import { authenticate } from '@feathersjs/authentication'

import { hooks as schemaHooks } from '@feathersjs/schema'
import {
  reservationDataValidator,
  reservationPatchValidator,
  reservationQueryValidator,
  reservationResolver,
  reservationExternalResolver,
  reservationDataResolver,
  reservationPatchResolver,
  reservationQueryResolver
} from './reservations.schema.js'
import { ReservationService, getOptions } from './reservations.class.js'
import { checkDates } from '../../hooks/check-dates.js'

export const reservationPath = 'reservations'
export const reservationMethods = ['find', 'get', 'create', 'patch', 'remove']

export * from './reservations.class.js'
export * from './reservations.schema.js'

// A configure function that registers the service and its hooks via `app.configure`
export const reservation = app => {
  // Register our service on the Feathers application
  app.use(reservationPath, new ReservationService(getOptions(app)), {
    // A list of all methods this service exposes externally
    methods: reservationMethods,
    // You can add additional custom events to be sent to clients here
    events: []
  })
  // Initialize hooks
  app.service(reservationPath).hooks({
    around: {
      all: [
        authenticate('jwt'),
        schemaHooks.resolveExternal(reservationExternalResolver),
        schemaHooks.resolveResult(reservationResolver)
      ]
    },
    before: {
      all: [
        schemaHooks.validateQuery(reservationQueryValidator),
        schemaHooks.resolveQuery(reservationQueryResolver)
      ],
      find: [],
      get: [],
      create: [
        schemaHooks.validateData(reservationDataValidator),
        schemaHooks.resolveData(reservationDataResolver),
        checkDates
      ],
      patch: [
        schemaHooks.validateData(reservationPatchValidator),
        schemaHooks.resolveData(reservationPatchResolver),
        checkDates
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
