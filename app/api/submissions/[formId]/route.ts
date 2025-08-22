import { NextRequest } from 'next/server';
import { getSubmissionsByFormId } from '@/app/modules/submissions/services';
import { ok } from '@/utils/response';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ formId: string }> }
) {
  const { formId } = await params;
  const submissions = await getSubmissionsByFormId(formId);
  return ok(submissions);
}
