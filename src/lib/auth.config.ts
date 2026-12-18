import type { NextAuthConfig, DefaultSession } from 'next-auth';
import { prisma } from './prisma';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      role?: string;
      username?: string | null;
      profilePicture?: string | null;
    } & DefaultSession['user'];
  }
}

export const authConfig = {
  trustHost: true,
  pages: {
    signIn: '/auth/signin',
    signOut: '/auth/signout',
  },
  callbacks: {
    session({ session, token }) {
      return {
        ...session,
        user: {
          ...session.user,
          id: token.sub as string,
          role: (token as { role?: string }).role,
          username: (token as { username?: string | null }).username,
          profilePicture: (token as { profilePicture?: string | null }).profilePicture,
        },
      };
    },
    async jwt({ token, user }) {
      if (user && typeof (user as { role?: string }).role === 'string') {
        token.role = (user as { role?: string }).role;
      }

      // Fetch profile data once per session and cache in token
      if (token.sub && !token.profileFetched) {
        try {
          const userId = parseInt(token.sub, 10);
          const profile = await prisma.profile.findUnique({
            where: { userId },
            select: { username: true, profilePicture: true },
          });
          if (profile) {
            (token as { username?: string | null }).username = profile.username;
            (token as { profilePicture?: string | null }).profilePicture = profile.profilePicture;
          }
        } catch (err) {
          console.error('Failed to fetch profile in JWT callback:', err);
        }
        (token as { profileFetched?: boolean }).profileFetched = true;
      }

      return token;
    },
  },
  providers: [], // Keep empty here; add Credentials in auth.ts
} satisfies NextAuthConfig;
