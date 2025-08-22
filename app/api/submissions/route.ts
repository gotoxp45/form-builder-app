import { NextRequest } from 'next/server';
import { saveSubmission, getSubmissions } from '@/app/modules/submissions/services';
import { ok, badRequest } from '@/utils/response';
import { CreateSubmissionSchema } from '@/app/modules/submissions/validations';

export async function GET() {
  const submissions = await getSubmissions();
  return ok(submissions);
}

export async function POST(request: NextRequest) {
  try {
    const json = await request.json();
    const parsed = CreateSubmissionSchema.safeParse(json);
    if (!parsed.success) return badRequest('Invalid payload');
    const saved = await saveSubmission(parsed.data);
    return ok(saved, 201);
  } catch {
    return badRequest('Failed to save submission');
  }
}
