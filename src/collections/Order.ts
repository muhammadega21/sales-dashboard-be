import { unique } from 'next/dist/build/utils'
import { CollectionConfig } from 'payload'

export const Orders: CollectionConfig = {
  slug: 'orders',
  fields: [
    {
      name: 'orderNo',
      type: 'text',
      unique: true,
    },
    {
      name: 'liveProduct',
      type: 'relationship',
      relationTo: 'products',
    },
    {
      name: 'product',
      type: 'group',
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
        },
        {
          name: 'price',
          type: 'number',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
        },
        {
          name: 'categoryName',
          type: 'text',
        },
        {
          name: 'quantity',
          type: 'number',
          defaultValue: 1,
        },
      ],
    },
    {
      name: 'amount',
      type: 'number',
      required: true,
    },
    {
      name: 'status',
      type: 'select',
      options: ['pending', 'completed', 'cancelled'],
    },
  ],
}
