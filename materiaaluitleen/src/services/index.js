import { material } from './materials/materials.js'
import { user } from './users/users.js'
export const services = app => {
  app.configure(material)

  app.configure(user)

  // All services will be registered here
}
