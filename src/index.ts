import { Elysia } from "elysia"
import { openapi } from "@elysiajs/openapi"
import { OpenAPI } from "@/http/plugins/better-auth"
import { z } from "zod"
import { betterAuthPlugin } from "./http/plugins/better-auth"

const app = new Elysia()

app
	.get("/", () => "Hello Elysia")
	.use(
		openapi({
			mapJsonSchema: {
				zod: z.toJSONSchema
			},
			documentation: {
				components: await OpenAPI.components,
				paths: await OpenAPI.getPaths()
			}
		})
	)

app
	.use(betterAuthPlugin)
	.get(
		"/user/:id",
		({ params, user }) => {
			const userId = params.id

			const authenticatedUser = user.name
			console.log(authenticatedUser)

			return { userId, name: authenticatedUser }
		},
		{
			auth: true,
			detail: {
				summary: "Get user by ID",
				description: "Retrieve user information by their unique ID.",
				tags: ["User"]
			},
			params: z.object({
				id: z.coerce.number()
			}),
			response: z.object({
				userId: z.number(),
				name: z.string()
			})
		}
	)

	.listen(3333)

console.log(
	`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
)
