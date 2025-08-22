import { z } from 'zod';

export const CreatePageSchema = z.object({
  title: z.string().min(1),
  design: z.unknown(),
  html: z.string().min(1),
});

export const UpdatePageSchema = CreatePageSchema.partial();

export type CreatePageDto = z.infer<typeof CreatePageSchema>;
export type UpdatePageDto = z.infer<typeof UpdatePageSchema>;
