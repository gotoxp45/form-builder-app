export interface FormField {
  id: string;
  type: 'text' | 'email' | 'textarea' | 'checkbox';
  label: string;
  name: string;
  placeholder: string;
  required: boolean;
}

export interface FormAttributes {
  id: string;
  title: string;
  fields: FormField[];
  createdAt: Date;
  updatedAt: Date;
  isDeleted?: boolean;
}

export interface CreateFormInput {
  title: string;
  fields: FormField[];
}

export type UpdateFormInput = Partial<CreateFormInput>;
