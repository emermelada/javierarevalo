/**
 * Content collections.
 *
 * `work` holds one markdown file per project case study
 * (src/content/work/*.md). The frontmatter below feeds the home-page
 * index row and the case header; the markdown body is the case narrative
 * (Problem → Solution → Result). The file name becomes the URL slug:
 * `artcenter.md` → /work/artcenter/.
 */
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const work = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
	schema: z.object({
		title: z.string(),
		tagline: z.string(),
		year: z.string(),
		role: z.string(),
		stack: z.array(z.string()),
		summary: z.string(),
		order: z.number(),
		/**
		 * Where the project actually is. Rendered as its own column in the
		 * work index, so "in progress" reads as a stated fact rather than
		 * something the page is hiding.
		 */
		status: z.enum(['shipped', 'in-progress']),
		/**
		 * External destinations (repo, live site, backend…). A list, because
		 * one project can legitimately be two repositories.
		 */
		links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
		/**
		 * Sibling project this one forms a system with. Rendered as
		 * "<prefix> <name>", where the name links to the sibling's case.
		 */
		related: z
			.object({ slug: z.string(), prefix: z.string(), name: z.string() })
			.optional(),
		/**
		 * Renders as a sub-numbered row (02.1 under 02) instead of its own
		 * number. Type size and columns stay identical, so the numbering
		 * reads as adjacency rather than subordination.
		 */
		sub: z.boolean().default(false),
		/**
		 * Listed on the one-page PDF CV. The site shows every project; the
		 * sheet only has room for the strongest few.
		 */
		cv: z.boolean().default(true),
		/**
		 * Key results shown in a rail beside the text ("At a glance"), with the
		 * links under them. Fills the space the text column leaves on desktop;
		 * on a phone it sits between the lead media and the text.
		 */
		highlights: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
		/**
		 * Lead YouTube video. The case opens on its poster and loads the player
		 * only on click; such a case places its pictures inside the markdown
		 * (`<figure class="case-figure">`), so `gallery` then only feeds the
		 * home thumbnail.
		 */
		youtube: z
			.object({ id: z.string(), title: z.string(), poster: z.string(), caption: z.string() })
			.optional(),
		/**
		 * Self-hosted clip from public/work/, played muted and looped like a
		 * moving screenshot. Width/height are the intrinsic size, so the page
		 * reserves the right box before the video loads.
		 */
		video: z
			.object({
				src: z.string(),
				poster: z.string(),
				caption: z.string(),
				width: z.number(),
				height: z.number(),
			})
			.optional(),
		/**
		 * Real screenshots of the thing, served from public/work/. The media
		 * slot renders these; a project with nothing shot yet leaves the list
		 * empty and gets no media block at all, rather than a stand-in.
		 * Intrinsic width/height are required so the page doesn't jump while
		 * the images load.
		 */
		gallery: z
			.array(
				z.object({
					src: z.string(),
					alt: z.string(),
					caption: z.string().optional(),
					width: z.number(),
					height: z.number(),
				}),
			)
			.default([]),
		/**
		 * Copyright line for screenshots the author doesn't own alone. Shown
		 * under the gallery and under the home-card thumbnail.
		 */
		credit: z.string().optional(),
	}),
});

export const collections = { work };
