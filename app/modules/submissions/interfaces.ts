export interface SubmissionAttributes {
  id: string;
  formId: string;
  data: Record<string, string | number | boolean>;
  submittedAt: Date;
  createdAt?: Date;
  updatedAt?: Date;
  isDeleted?: boolean;
}

export interface CreateSubmissionInput {
  formId: string;
  data: Record<string, string | number | boolean>;
}
