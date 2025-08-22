import connectDB from '@/server/mongodb';
import { Submission } from '@/server/models';
import { generateServerSideId } from '@/utils/id-generator';
import type { CreateSubmissionDto } from './validations';
import type { SubmissionAttributes } from './interfaces';

type SubmissionDoc = {
  id: string;
  formId: string;
  data: Record<string, unknown>;
  submittedAt: Date | string;
  createdAt?: Date | string;
  updatedAt?: Date | string;
  isDeleted?: boolean;
  toObject?: () => SubmissionDoc;
};

function toSubmissionAttributes(raw: SubmissionDoc): SubmissionAttributes {
  const obj: SubmissionDoc = typeof raw?.toObject === 'function' ? raw.toObject() : raw;
  return {
    id: obj.id as string,
    formId: obj.formId as string,
    data: obj.data as Record<string, string | number | boolean>,
    submittedAt: new Date(obj.submittedAt),
    createdAt: obj.createdAt ? new Date(obj.createdAt) : undefined,
    updatedAt: obj.updatedAt ? new Date(obj.updatedAt) : undefined,
    isDeleted: Boolean(obj.isDeleted),
  };
}

export const saveSubmission = async (input: CreateSubmissionDto): Promise<SubmissionAttributes> => {
  await connectDB();
  const doc = await new Submission({
    ...input,
    id: generateServerSideId('submission'),
    submittedAt: new Date(),
    isDeleted: false,
  }).save();
  return toSubmissionAttributes(doc);
};

export const getSubmissions = async (): Promise<SubmissionAttributes[]> => {
  await connectDB();
  const docs = await Submission.find({ isDeleted: false }).sort({ submittedAt: -1 }).lean();
  return docs.map((d) => toSubmissionAttributes(d));
};

export const getSubmissionsByFormId = async (formId: string): Promise<SubmissionAttributes[]> => {
  await connectDB();
  const docs = await Submission.find({ formId, isDeleted: false }).sort({ submittedAt: -1 }).lean();
  return docs.map((d) => toSubmissionAttributes(d));
};

export const getSubmissionById = async (id: string): Promise<SubmissionAttributes | null> => {
  await connectDB();
  const doc = await Submission.findOne({ id, isDeleted: false }).lean();
  return doc ? toSubmissionAttributes(doc) : null;
};
