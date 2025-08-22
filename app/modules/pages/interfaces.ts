export interface PageAttributes {
  id: string;
  title: string;
  design: unknown;
  html: string;
  createdAt: Date;
  updatedAt: Date;
  isDeleted?: boolean;
}

export interface CreatePageInput {
  title: string;
  design: unknown;
  html: string;
}

export type UpdatePageInput = Partial<CreatePageInput>;
