import { NextRequest } from 'next/server';
import { savePage, getPages } from '@/app/modules/pages/services';
import { ok, badRequest } from '@/utils/response';
import { CreatePageSchema } from '@/app/modules/pages/validations';

export async function GET() {
  const pages = await getPages();
  return ok(pages);
}

export async function POST(request: NextRequest) {
  try {
    const json = await request.json();
    const parsed = CreatePageSchema.safeParse(json);
    if (!parsed.success) return badRequest('Invalid payload');
    const savedPage = await savePage(parsed.data);
    return ok(savedPage, 201);
  } catch {
    return badRequest('Failed to save page');
  }
}
