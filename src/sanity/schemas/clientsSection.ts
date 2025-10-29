import { defineType, defineField } from 'sanity'

export const clientsSection = defineType({
  name: 'clients',
  title: 'Clients Section',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      initialValue: 'Who We Work With',
    }),
    defineField({
      name: 'clientTypes',
      title: 'Client Types',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'type', title: 'Client Type', type: 'string' },
            { name: 'description', title: 'Description', type: 'text' },
            { name: 'image', title: 'Image', type: 'image' },
          ],
        },
      ],
    }),
  ],
})