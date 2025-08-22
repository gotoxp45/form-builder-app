import { z } from 'zod';

export const FormFieldSchema = z.object({
  id: z.string().min(1),
  type: z.enum(['text', 'email', 'textarea', 'checkbox']),
  label: z.string().min(1),
  name: z.string().min(1),
  placeholder: z.string().default(''),
  required: z.boolean(),
});

export const CreateFormSchema = z.object({
  title: z.string().min(1),
  fields: z.array(FormFieldSchema).min(1),
});

export const UpdateFormSchema = CreateFormSchema.partial();

export type CreateFormDto = z.infer<typeof CreateFormSchema>;
export type UpdateFormDto = z.infer<typeof UpdateFormSchema>;
