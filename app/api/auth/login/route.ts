import { NextRequest } from 'next/server';
import { LoginSchema } from '@/app/modules/users/validations';
import { verifyUser } from '@/app/modules/users/services';
import { ok, badRequest, notFound } from '@/utils/response';
import { cookies } from 'next/headers';

export async function POST(request: NextRequest) {
  try {
    const json = await request.json();
    const parsed = LoginSchema.safeParse(json);
    if (!parsed.success) return badRequest('Invalid payload');
    const user = await verifyUser(parsed.data);
    if (!user) return notFound('Invalid credentials');
    // Set a simple session cookie (demo). In production use JWT with HttpOnly/SameSite/secure.
    const cookieStore = await cookies();
    cookieStore.set('fb_session', user.id, { path: '/', httpOnly: false });
    return ok(user);
  } catch (e) {
    return badRequest(e instanceof Error ? e.message : 'Failed to login');
  }
}
