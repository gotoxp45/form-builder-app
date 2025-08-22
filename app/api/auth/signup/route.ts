import { NextRequest } from 'next/server';
import { SignupSchema } from '@/app/modules/users/validations';
import { createUser } from '@/app/modules/users/services';
import { ok, badRequest } from '@/utils/response';

export async function POST(request: NextRequest) {
  try {
    const json = await request.json();
    const parsed = SignupSchema.safeParse(json);
    if (!parsed.success) return badRequest('Invalid payload');
    const user = await createUser(parsed.data);
    return ok(user, 201);
  } catch (e) {
    return badRequest(e instanceof Error ? e.message : 'Failed to signup');
  }
}
