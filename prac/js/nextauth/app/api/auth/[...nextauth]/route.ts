import nextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { NextResponse } from "next/server";

// export function GET() {
//   return NextResponse.json({ message: 'Hello from GET /api/auth' });
// }

const handler = nextAuth({
  providers: [
    CredentialsProvider({
      name: "Email",
      credentials: {
        email: { label: 'email', type: 'text', placeholder: 'Email' },
        password: { label: 'password', type: 'password', placeholder: 'Password' }
      },
      async authorize(credentials: any) {
        return {
          id: 'user1',
          email: 'easy@peasy.com',
          name: 'ea3y'
        }
      }
    })
  ],
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    jwt: ({token, user}) => {
      token.userId = token.sub
      console.log(token)
      return token
    }
  }
})


export { handler as GET, handler as POST}