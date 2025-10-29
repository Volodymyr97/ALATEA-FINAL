import { defineConfig } from 'sanity'
import { deskTool } from 'sanity/desk'
import { visionTool } from '@sanity/vision'
import { presentationTool } from '@sanity/presentation'

import { schemaTypes } from './src/sanity/schema'

const resolve = {
  mainDocuments: [],
  locations: {}
}

export default defineConfig({
  name: 'default',
  title: 'Alatea Landing',
  
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'your-project-id',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  
  plugins: [
    deskTool(),
    visionTool(),
    presentationTool({
      previewUrl: {
        draftMode: {
          enable: '/api/draft',
        },
      },
    }),
  ],
  
  schema: {
    types: schemaTypes,
  },
})