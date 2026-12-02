import { BadRequest } from '@feathersjs/errors'

export const checkDates = async context => {
  const { startDate, endDate } = context.data

  if (endDate < startDate) {
    throw new BadRequest('End date cannot be before start date')
  }
}