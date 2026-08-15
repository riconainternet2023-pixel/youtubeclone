import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { Role, Tier, AccessLevel } from '@prisma/client';

const JWT_SECRET = process.env.JWT_SECRET || 'cineflow_default_jwt_secret_928374928374';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'cineflow_default_refresh_secret_283749823';

export interface TokenPayload {
  userId: string;
  email: string;
  name: string;
  role: Role;
  tier: Tier;
  avatarUrl?: string | null;
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function generateAccessToken(payload: TokenPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function generateRefreshToken(userId: string): string {
  return jwt.sign({ userId }, JWT_REFRESH_SECRET, { expiresIn: '30d' });
}

export function verifyAccessToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as TokenPayload;
  } catch {
    return null;
  }
}

export function extractTokenFromHeader(authHeader?: string | null): string | null {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  return authHeader.substring(7);
}

export function parseCookies(cookieHeader?: string | null): Record<string, string> {
  if (!cookieHeader) return {};
  return cookieHeader.split(';').reduce((res, item) => {
    const data = item.trim().split('=');
    if (data[0] && data[1]) {
      res[data[0]] = decodeURIComponent(data[1]);
    }
    return res;
  }, {} as Record<string, string>);
}

export function getUserFromRequest(request: Request): TokenPayload | null {
  // 1. Try Authorization header
  const authHeader = request.headers.get('authorization');
  const bearerToken = extractTokenFromHeader(authHeader);
  if (bearerToken) {
    const user = verifyAccessToken(bearerToken);
    if (user) return user;
  }

  // 2. Try cookie
  const cookieHeader = request.headers.get('cookie');
  const cookies = parseCookies(cookieHeader);
  const cookieToken = cookies['cineflow_token'];
  if (cookieToken) {
    return verifyAccessToken(cookieToken);
  }

  return null;
}

export function canAccessContent(userTier: Tier | 'VISITOR', requiredLevel: AccessLevel): boolean {
  if (requiredLevel === AccessLevel.PUBLIC) {
    return true;
  }

  if (userTier === 'VISITOR' || userTier === Tier.FREE) {
    return false;
  }

  if (requiredLevel === AccessLevel.PREMIUM) {
    return userTier === Tier.PREMIUM || userTier === Tier.VIP;
  }

  if (requiredLevel === AccessLevel.VIP) {
    return userTier === Tier.VIP;
  }

  return false;
}
