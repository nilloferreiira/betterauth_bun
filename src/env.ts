import { safeParse, z } from "zod"

const envSchema = z.object({
	DATABASE_URL: z.string().startsWith("postgresql://"),
	BETTER_AUTH_SECRET: z.string(),
	BETTER_AUTH_URL: z.string()
})

export const env = envSchema.parse(process.env)
