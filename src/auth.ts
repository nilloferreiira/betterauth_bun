import { drizzleAdapter } from "better-auth/adapters/drizzle"
import { openAPI } from "better-auth/plugins"
import { betterAuth } from "better-auth"
import { db } from "./database/client"

export const auth = betterAuth({
	basePath: "/auth",
	plugins: [openAPI()],
	secret: process.env.BETTER_AUTH_SECRET,
	database: drizzleAdapter(db, {
		provider: "pg",
		usePlural: true,
		camelCase: false
	}),
	advanced: {
		database: {
			generateId: false
		}
	},
	emailAndPassword: {
		enabled: true,
		autoSignIn: true,
		password: {
			hash: (password: string) => Bun.password.hash(password),
			verify: ({ password, hash }) => Bun.password.verify(password, hash)
		}
	},
	session: {
		expiresIn: 60 * 60 * 24 * 7, // 7 dias
		// garante que a session nao bata no banco todas as vezes durante esses 5 minutos
		// funciona bem com vps, com autoscalling precisa de redis
		cookieCache: {
			enabled: true,
			maxAge: 60 * 5
		}
	}
})
