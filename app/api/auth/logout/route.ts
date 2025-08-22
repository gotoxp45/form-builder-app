import { ok } from '@/utils/response';
import { cookies } from 'next/headers';

export async function POST() {
  const cookieStore = await cookies();
  cookieStore.delete('fb_session');
  return ok({ success: true, redirect: '/login' });
}
