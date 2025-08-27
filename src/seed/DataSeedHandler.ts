import { Endpoint } from 'payload'
import { faker } from '@faker-js/faker'

export const DataSeedHandler: Endpoint['handler'] = async (req) => {
  // const users = []
  // for (let i = 0; i < 20; i++) {
  //   const user = await req.payload.create({
  //     collection: 'users',
  //     data: {
  //       email: `${faker.person.firstName().toLowerCase()}@gmail.com`,
  //       password: '12345678',
  //     },
  //   })
  //   users.push(user)
  // }

  const categories = []
  for (let i = 0; i < 20; i++) {
    const category = await req.payload.create({
      collection: 'categories',
      data: {
        name: faker.commerce.department(),
      },
    })
    categories.push(category)
  }

  const products = []
  for (let i = 0; i < 100; i++) {
    const price = +faker.commerce.price({ min: 1, max: 100 })
    const originalPrice = price + faker.number.int({ min: 500, max: 5000 })
    const product = await req.payload.create({
      collection: 'products',
      data: {
        name: faker.commerce.productName(),
        price,
        originalPrice,
        description: faker.commerce.productDescription(),
        category: faker.helpers.arrayElement(categories),
      },
    })
    products.push(product)
  }

  for (let i = 0; i < 200; i++) {
    const product = faker.helpers.arrayElement(products)
    const quantity = faker.number.int({ min: 1, max: 10 })
    const selectedCategory = categories.find((category) => category.id === product.category)

    await req.payload.create({
      collection: 'orders',
      data: {
        amount: product.price * quantity,
        product: {
          name: product.name,
          price: product.price,
          categoryName: selectedCategory?.name,
          quantity,
          description: product.description,
        },
        orderNo: 'ORDER-' + i + 1,
        liveProduct: product.id,
        createdAt: faker.date
          .between({
            from: '2025-06-01T00:00:00.000Z',
            to: '2025-12-31T00:00:00.000Z',
          })
          .toISOString(),
        status: faker.helpers.arrayElement(['cancelled', 'completed', 'pending']),
      },
    })
  }

  return Response.json({
    message: 'Data dummy berhasil ditambahkan',
  })
}
