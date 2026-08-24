import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/* ===========================================================================
   The session feed.

   This schema is the safety net. It is intentionally strict: if Lucy mistypes
   a field name or forgets alt text, the build should FAIL with a message
   naming the file and the field — not publish a silently broken page. A failed
   build leaves the live site on its last working version.
   =========================================================================== */

const posts = defineCollection({
  // '[^_]*.md', not '*.md': the glob loader does NOT skip underscore-prefixed
  // files on its own, so a plain '**/*.md' publishes _template.md as a real
  // post. This pattern is what keeps the template out of the feed.
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/posts' }),
  schema: ({ image }) =>
    z
      .object({
        title: z
          .string({ error: 'title is required — put it in quote marks' })
          .min(1, 'title cannot be empty'),

        // coerce, not a bare z.date(): YAML reads an unquoted 2026-05-11 as a
        // date but a quoted "2026-05-11" as a string, and Lucy will quote it
        // sooner or later. Coercion accepts both and still rejects anything
        // that isn't a real date.
        //
        // The custom message matters: the default is 'Expected type "date",
        // received "object"', which tells a non-developer nothing.
        date: z.coerce.date({
          error: 'date must be written as YYYY-MM-DD, for example 2026-09-14',
        }),

        summary: z.string().optional(),
        image: image().optional(),
        imageAlt: z.string().optional(),
        upcoming: z.boolean().default(false),
      })
      // Unknown keys are an error, so `titel:` fails loudly instead of being
      // dropped without a word.
      .strict()
      // Alt text is enforced here rather than remembered.
      .refine((data) => !data.image || Boolean(data.imageAlt), {
        message: 'imageAlt is required whenever image is set',
        path: ['imageAlt'],
      }),
});

export const collections = { posts };
