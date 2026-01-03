
import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import GoogleProvider from "next-auth/providers/google"
import { createUser, authenticateUser } from "app/lib/users"

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),

    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { type: "email" },
        password: { type: "password" },
        mode: { type: "text" } // signup | login
      },

      async authorize(credentials) {
        if (!credentials) return null

        const { email, password, mode } = credentials

        if (!email || !password) return null

        if (mode === 'signup') {
          return createUser(email, password)
        }

        if (mode === 'login') {
          return authenticateUser(email, password)
        }

        return null
      }
    })
  ],

  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET,
})

export { handler as GET, handler as POST }
