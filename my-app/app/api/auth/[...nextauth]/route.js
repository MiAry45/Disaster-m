import NextAuth from "next-auth";
import EmailProvider from "next-auth/providers/email";
import { MongoDBAdapter } from "@auth/mongodb-adapter";
import clientPromise from "@/lib/mongodbAdapter";

import { connectDB } from "@/lib/db";
import User from "@/models/User";

// ⬇⬇ THIS IS WHERE YOUR CALLBACKS ARE
export const authOptions = {
  providers: [
    EmailProvider({
      server: {
        service: "gmail",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      },
      from: process.env.SMTP_USER,
    }),
  ],


  adapter: MongoDBAdapter(clientPromise),
  secret: process.env.NEXTAUTH_SECRET,

  session: { strategy: "jwt" },

  pages: {
    signIn: "/auth/signin",
  },

  callbacks: {
    async signIn({ user }) {
      await connectDB();

      let existing = await User.findOne({ email: user.email });

      if (!existing) {
        existing = await User.create({
          name: user.name || "User",
          email: user.email,
          profilePhoto: user.image || "",
          role: "user",
        });
      }

      return true;
    },

    // ⬇⬇ PASTE THIS UPDATED CALLBACK HERE
    async session({ session }) {
      await connectDB();

      const dbUser = await User.findOne({ email: session.user.email });

      if (dbUser) {
        session.user.id = dbUser._id.toString();
        session.user.role = dbUser.role;
        session.user.profilePhoto = dbUser.profilePhoto;
      }

      return session;
    },

    async jwt({ token, user }) {
      if (user) token.email = user.email;
      return token;
    },
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
