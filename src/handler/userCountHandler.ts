import { Endpoint } from 'payload'

export const UserCountHandler: Endpoint['handler'] = async (req) => {
  //   const users = await req.payload.find({
  //     collection: 'users',
  //     sort: '-createdAt',
  //     limit: 0,
  //   })

  const users = await req.payload.db.collections['users'].countDocuments()

  return Response.json(users)
}
