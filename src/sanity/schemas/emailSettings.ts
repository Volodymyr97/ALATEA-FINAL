import { defineType, defineField } from 'sanity'

export const emailSettings = defineType({
  name: 'emailSettings',
  title: 'Email Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'contactEmail',
      title: 'Contact Email',
      type: 'string',
      validation: (Rule) => Rule.email(),
    }),
    defineField({
      name: 'autoReplyEnabled',
      title: 'Enable Auto Reply',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'autoReplySubject',
      title: 'Auto Reply Subject',
      type: 'string',
      initialValue: 'Thank you for contacting Alatea Group',
    }),
    defineField({
      name: 'autoReplyMessage',
      title: 'Auto Reply Message',
      type: 'text',
      initialValue: 'Thank you for your interest in Alatea Group. We have received your message and will get back to you within 24 hours.',
    }),
  ],
})