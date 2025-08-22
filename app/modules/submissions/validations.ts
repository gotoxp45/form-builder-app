import { z } from 'zod';

export const CreateSubmissionSchema = z.object({
  formId: z.string().min(1),
  data: z.record(z.string(), z.union([z.string(), z.number(), z.boolean()])),
});

export type CreateSubmissionDto = z.infer<typeof CreateSubmissionSchema>;
