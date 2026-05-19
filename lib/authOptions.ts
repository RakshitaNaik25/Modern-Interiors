import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import prisma from '@/lib/prisma';

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Please enter an email and password');
        }

        // ── Hardcoded admin — instant, no DB ──
        const isAdminEmail =
          credentials.email === 'admin@moderninteriors.com' ||
          credentials.email === 'admin';
        const isAdminPassword =
          credentials.password === 'admin' || credentials.password === 'admin123';

        if (isAdminEmail && isAdminPassword) {
          return { id: 'admin_id', name: 'Admin', email: 'admin@moderninteriors.com', role: 'admin' };
        }

        // ── PostgreSQL user lookup ──
        try {
          const user = await Promise.race([
            prisma.user.findUnique({ where: { email: credentials.email } }),
            new Promise<null>((_, reject) =>
              setTimeout(() => reject(new Error('DB timeout')), 3000)
            ),
          ]);

          if (!user) throw new Error('No user found with this email');

          const isMatch = await bcrypt.compare(credentials.password, user.password);
          if (!isMatch) throw new Error('Incorrect password');

          return { id: String(user.id), name: user.name, email: user.email, role: user.role };
        } catch (err: any) {
          if (err.message === 'DB timeout') {
            throw new Error('Database is busy. Try again.');
          }
          throw err;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.id as string;
        (session.user as any).role = token.role as string;
      }
      return session;
    },
  },
  pages: { signIn: '/admin/login' },
  session: { strategy: 'jwt' },
  secret: process.env.NEXTAUTH_SECRET,
};
