import { NextRequest } from 'next/server';
import { saveForms, getForms, initSampleData } from '@/app/modules/forms/services';
import { ok, badRequest } from '@/utils/response';
import { z } from 'zod';

export async function GET() {
  initSampleData();
  const forms = await getForms();
  return ok(forms);
}

const CreateFormSchema = z.object({
  title: z.string().min(1),
  fields: z.array(z.any()).min(1),
});

export async function POST(request: NextRequest) {
  try {
    const json = await request.json();
    const parsed = CreateFormSchema.safeParse(json);
    if (!parsed.success) return badRequest('Invalid payload');
    const savedForm = await saveForms(parsed.data);
    return ok(savedForm, 201);
  } catch {
    return badRequest('Failed to save form');
  }
}
