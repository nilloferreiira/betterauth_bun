import { env } from "@/env"
import { schema } from "./schema"
import { drizzle } from "drizzle-orm/node-postgres"

export const db = drizzle(env.DATABASE_URL, {
	schema,
	casing: "snake_case"
})
