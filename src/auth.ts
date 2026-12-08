import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import bcrypt from "bcryptjs";
import { connectToDatabase } from "@/lib/mongodb";
import User from "@/models/User";

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: process.env.AUTH_SECRET,
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    Credentials({
      credentials: { email: { label: "Email", type: "email" }, password: { label: "Password", type: "password" } },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) return null;
        await connectToDatabase();
        const user = await User.findOne({ email: String(credentials.email).toLowerCase() }).select("+password");
        if (!user?.password) return null;
        if (!(await bcrypt.compare(String(credentials.password), user.password))) return null;
        return { id: String(user._id), name: user.name, email: user.email, image: user.image, role: user.role };
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google" && user.email) {
        await connectToDatabase();
        const dbUser = await User.findOneAndUpdate(
          { email: user.email.toLowerCase() },
          { $setOnInsert: { name: user.name ?? "Google User", email: user.email.toLowerCase(), image: user.image, role: "USER" } },
          { upsert: true, new: true, setDefaultsOnInsert: true },
        );
        user.id = String(dbUser._id);
        (user as { role?: "USER" | "ADMIN" }).role = dbUser.role;
      }
      return true;
    },
    async jwt({ token, user, trigger }) {
      if (user) {
        token.id = String(user.id);
        token.role = (user as { role?: "USER" | "ADMIN" }).role ?? "USER";
      }
      if (trigger === "update" && token.email) {
        await connectToDatabase();
        const dbUser = await User.findOne({ email: token.email });
        if (dbUser) { token.id = String(dbUser._id); token.role = dbUser.role; }
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = String(token.id);
        (session.user as { role?: "USER" | "ADMIN" }).role = token.role as "USER" | "ADMIN";
      }
      return session;
    },
  },
  pages: { signIn: "/login" },
  session: { strategy: "jwt" },
});
