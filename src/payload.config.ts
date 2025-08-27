// storage-adapter-import-placeholder
import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { payloadCloudPlugin } from '@payloadcms/payload-cloud'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { ProductImage } from './collections/ProductImage'
import { Products } from './collections/Product'
import { Categories } from './collections/Categories'
import { Orders } from './collections/Order'
import { DataSeedHandler } from './seed/DataSeedHandler'
import {
  OrderCountHandler,
  OrderTotalRevenueHandler,
  OrderTrenHandler,
} from './handler/OrderHandler'
import { UserCountHandler } from './handler/userCountHandler'
import { ProductCountHandler, ProductListHanlder } from './handler/productHandler'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  endpoints: [
    {
      path: '/seed',
      method: 'get',
      handler: DataSeedHandler,
    },
    {
      path: '/order/total-revenue',
      method: 'get',
      handler: OrderTotalRevenueHandler,
    },
    {
      path: '/order/order-trend',
      method: 'get',
      handler: OrderTrenHandler,
    },
    {
      path: '/order/order-count',
      method: 'get',
      handler: OrderCountHandler,
    },
    {
      path: '/user/user-count',
      method: 'get',
      handler: UserCountHandler,
    },
    {
      path: '/product/product-list',
      method: 'get',
      handler: ProductListHanlder,
    },
    {
      path: '/product/product-count',
      method: 'get',
      handler: ProductCountHandler,
    },
  ],
  collections: [Users, Media, ProductImage, Products, Categories, Orders],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URI || '',
  }),
  sharp,
  plugins: [
    payloadCloudPlugin(),
    // storage-adapter-placeholder
  ],
})
