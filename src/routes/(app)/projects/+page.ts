import type { ProjectType } from '#lib/sanity/schemas/projectSchema.js'
import { client } from '#lib/utils/sanity.js'

export const load = async () => {
	const projects: ProjectType[] = await client
		.fetch(
			/* groq */ `*[
        _type == "project"
    ]{
        ...
    }`
		)
		.catch((error: unknown) => {
			throw new Error(String(error))
		})

	return { projects }
}
