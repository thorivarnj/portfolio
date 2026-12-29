import type { ProjectType } from '#lib/sanity/schemas/projectSchema.js'
import { client } from '#lib/utils/sanity.js'

export const load = async ({ params }) => {
	const project: ProjectType = await client.fetch(/* groq */ `*[
        _type == "project"
        && slug.current == "${params.slug}"
    ]{
        ...
    }`)

	return { project }
}
