import { NextRequest } from 'next/server';
import { getFormById, updateForm, deleteForm } from '@/app/modules/forms/services';
import { ok, badRequest, notFound } from '@/utils/response';
import { z } from 'zod';

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const form = await getFormById(id);

  if (!form) return notFound('Form not found');
  return ok(form);
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const json = await request.json();
    const UpdateFormSchema = z.object({
      title: z.string().min(1).optional(),
      fields: z.array(z.any()).optional(),
    });
    const parsed = UpdateFormSchema.safeParse(json);
    if (!parsed.success) return badRequest('Invalid payload');
    const updatedForm = await updateForm(id, parsed.data);
    if (!updatedForm) return notFound('Form not found');
    return ok(updatedForm);
  } catch {
    return badRequest('Failed to update form');
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const deleted = await deleteForm(id);
  if (!deleted) return notFound('Form not found');
  return ok({ message: 'Form deleted successfully', cascaded: true });
}
