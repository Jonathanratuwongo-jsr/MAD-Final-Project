import { mutation, query } from './_generated/server';
import { v } from 'convex/values';

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function bytesToHex(bytes: Uint8Array) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

function randomSalt() {
  const salt = new Uint8Array(16);
  globalThis.crypto.getRandomValues(salt);
  return bytesToHex(salt);
}

async function hashPassword(password: string, salt: string) {
  const encoder = new TextEncoder();
  const data = encoder.encode(`${salt}:${password}`);
  const digest = await globalThis.crypto.subtle.digest('SHA-256', data);
  return bytesToHex(new Uint8Array(digest));
}

export const register = mutation({
  args: {
    email: v.string(),
    password: v.string(),
    type: v.union(v.literal('individual'), v.literal('organization'), v.literal('admin')),
  },
  handler: async (ctx: any, args: any) => {
    const email = normalizeEmail(args.email);
    const existing = await ctx.db.query('users').withIndex('by_email', (q: any) => q.eq('email', email)).unique();

    if (existing) {
      return {
        ok: false,
        message: 'Email already registered.',
      };
    }

    const passwordSalt = randomSalt();
    const passwordHash = await hashPassword(args.password, passwordSalt);
    const userId = await ctx.db.insert('users', {
      email,
      passwordHash,
      passwordSalt,
      type: args.type,
      createdAt: Date.now(),
    });

    return {
      ok: true,
      user: {
        _id: userId,
        email,
        type: args.type,
      },
    };
  },
});

export const login = query({
  args: {
    email: v.string(),
    password: v.string(),
  },
  handler: async (ctx: any, args: any) => {
    const email = normalizeEmail(args.email);
    const user = await ctx.db.query('users').withIndex('by_email', (q: any) => q.eq('email', email)).unique();

    if (!user) {
      return null;
    }

    const storedHash = user.passwordHash ?? null;
    const storedSalt = user.passwordSalt ?? null;

    if (!storedHash || !storedSalt) {
      return null;
    }

    const computedHash = await hashPassword(args.password, storedSalt);
    if (computedHash !== storedHash) {
      return null;
    }

    return {
      _id: user._id,
      email: user.email,
      type: user.type,
    };
  },
});
