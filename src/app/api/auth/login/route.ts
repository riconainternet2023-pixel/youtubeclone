import { NextResponse } from 'next/server';
import { generateAccessToken, generateRefreshToken } from '@/lib/auth';
import { Role, Tier } from '@prisma/client';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    let role: Role = Role.USER;
    let tier: Tier = Tier.FREE;
    let name = 'Usuário CineFlow';

    if (email?.includes('admin')) {
      role = Role.ADMIN;
      tier = Tier.VIP;
      name = 'Diretor Supremo CineFlow';
    } else if (email?.includes('vip')) {
      role = Role.USER;
      tier = Tier.VIP;
      name = 'Lucas Brandão (VIP)';
    } else if (email?.includes('premium')) {
      role = Role.USER;
      tier = Tier.PREMIUM;
      name = 'Mariana Duarte (Premium)';
    }

    const payload = {
      userId: `usr_${Date.now()}`,
      email: email || 'user@cineflow.com',
      name,
      role,
      tier,
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
    };

    const token = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload.userId);

    const response = NextResponse.json({
      success: true,
      user: payload,
      token,
      refreshToken,
    });

    response.cookies.set('cineflow_token', token, {
      httpOnly: false,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: '/',
    });

    return response;
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
