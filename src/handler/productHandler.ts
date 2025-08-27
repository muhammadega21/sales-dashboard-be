import { Endpoint } from 'payload'

export const ProductListHanlder: Endpoint['handler'] = async (req) => {
  const products = await req.payload.find({
    collection: 'products',
    sort: '-createdAt',
    limit: 10,
  })

  return Response.json(products)
}

export const ProductCountHandler: Endpoint['handler'] = async (req) => {
  const products = await req.payload.db.collections['products'].countDocuments()

  return Response.json(products)
}
