import { Endpoint } from 'payload'

export const OrderTrenHandler: Endpoint['handler'] = async (req) => {
  const period = req.searchParams.get('period') ?? '7'

  const endDate = new Date()
  endDate.setHours(23, 59, 59, 999)
  let startDate

  switch (period) {
    case '7':
      startDate = new Date(endDate)
      startDate.setDate(endDate.getDate() - 6)
      break
    case '30':
      startDate = new Date(endDate)
      startDate.setDate(endDate.getDate() - 29)
      break
    case '90':
      startDate = new Date(endDate)
      startDate.setMonth(endDate.getMonth() - 3)
      break
    default:
      throw new Error('Invalid period. Use 7days, 30days, or 3months.')
  }

  startDate.setHours(0, 0, 0, 0)

  const Orders = await req.payload.db.collections['orders'].aggregate([
    {
      $match: {
        createdAt: {
          $gte: startDate,
          $lte: endDate,
        },
      },
    },
    {
      $group: {
        _id: {
          $dateToString: { format: '%Y-%m-%d', date: '$createdAt' },
        },
        completed: {
          $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] },
        },
        pending: {
          $sum: { $cond: [{ $eq: ['$status', 'pending'] }, 1, 0] },
        },
        canceled: {
          $sum: { $cond: [{ $eq: ['$status', 'cancelled'] }, 1, 0] },
        },
      },
    },
    {
      $project: {
        _id: 0,
        date: '$_id',
        completed: 1,
        pending: 1,
        canceled: 1,
      },
    },
    { $sort: { date: 1 } },
  ])

  const dateArray = []
  const currentDate = new Date(startDate)
  while (currentDate <= endDate) {
    dateArray.push(currentDate.toISOString().split('T')[0])
    currentDate.setDate(currentDate.getDate() + 1)
  }

  const resultsMap = new Map(Orders.map((item) => [item.date, item]))

  const finalResults = dateArray.map((date) => ({
    date,
    completed: resultsMap.get(date)?.completed || 0,
    pending: resultsMap.get(date)?.pending || 0,
    canceled: resultsMap.get(date)?.canceled || 0,
  }))

  return Response.json({
    data: finalResults,
  })
}

export const OrderCountHandler: Endpoint['handler'] = async (req) => {
  const orders = await req.payload.db.collections['orders'].countDocuments()

  return Response.json(orders)
}

export const OrderTotalRevenueHandler: Endpoint['handler'] = async (req) => {
  const endDate = new Date()
  endDate.setHours(23, 59, 59, 999)
  const startDate = new Date(endDate)
  startDate.setMonth(endDate.getMonth() - 3)
  startDate.setHours(0, 0, 0, 0)

  const result = await req.payload.db.collections['orders'].aggregate([
    {
      $match: {
        status: 'completed',
        createdAt: {
          $gte: startDate,
          $lte: endDate,
        },
      },
    },
    {
      $group: {
        _id: null,
        totalRevenue: { $sum: '$amount' },
      },
    },
    {
      $project: {
        _id: 0,
        totalRevenue: 1,
      },
    },
  ])

  const totalRevenue = result[0]?.totalRevenue || 0

  return Response.json(totalRevenue)
}
