export const updateStock = async context => {
  const { materialId, amount } = context.result
  const materials = context.app.service('materials')

  const material = await materials.get(materialId)
  const change = context.method === 'create' ? -amount : amount

  await materials.patch(materialId, { quantity: material.quantity + change })
}
