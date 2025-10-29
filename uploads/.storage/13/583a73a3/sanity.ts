import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  useCdn: true,
  apiVersion: '2023-12-01',
})

const builder = imageUrlBuilder(client)

export function urlFor(source: any) {
  return builder.image(source)
}

export async function getSiteSettings() {
  return await client.fetch(`*[_type == "siteSettings"][0]`)
}

export async function getPageContent() {
  return await client.fetch(`*[_type == "page" && slug.current == "home"][0]{
    ...,
    content[]{
      ...,
      _type == "hero" => {
        ...,
        backgroundImage{
          asset->
        }
      },
      _type == "about" => {
        ...,
        image{
          asset->
        }
      }
    }
  }`)
}