import { z, defineCollection } from 'astro:content'

const docsSchema = z.object({
  aliases: z.string().or(z.string().array()).optional(),
  description: z.string(),
  sections: z
    .object({
      description: z.string(),
      title: z.string()
    })
    .array()
    .optional(),
  thumbnail: z.string().optional(),
  title: z.string(),
  toc: z.boolean().optional()
})

const docsCollection = defineCollection({
  schema: docsSchema
})

export const collections = {
  docs: docsCollection
}
