import { NextRequest } from 'next/server';
import { getPageById, updatePage, deletePage } from '@/app/modules/pages/services';
import { ok, badRequest, notFound } from '@/utils/response';
import { UpdatePageSchema } from '@/app/modules/pages/validations';

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const page = await getPageById(id);
  if (!page) return notFound('Page not found');
  return ok(page);
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const json = await request.json();
    const parsed = UpdatePageSchema.safeParse(json);
    if (!parsed.success) return badRequest('Invalid payload');
    const updated = await updatePage(id, parsed.data);
    if (!updated) return notFound('Page not found');
    return ok(updated);
  } catch {
    return badRequest('Failed to update page');
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const deleted = await deletePage(id);
  if (!deleted) return notFound('Page not found');
  return ok({ message: 'Page deleted successfully' });
}
