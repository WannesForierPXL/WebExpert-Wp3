import { BadRequest } from '@feathersjs/errors'

export const checkStock = async context => {
  const { materialId, amount } = context.data

  const material = await context.app.service('materials').get(materialId)

  if (material.quantity < amount) {
    throw new BadRequest(`Only ${material.quantity} available`)
  }
}
