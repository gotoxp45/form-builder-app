import connectDB from '@/server/mongodb';
import { Form } from '@/server/models';
import { generateServerSideId } from '@/utils/id-generator';
import type { CreateFormDto, UpdateFormDto } from './validations';
import type { FormAttributes, FormField } from './interfaces';

// Narrow unknown mongoose docs to our attributes shape
type FormDoc = {
  id: string;
  title: string;
  fields: unknown[];
  createdAt: Date | string;
  updatedAt: Date | string;
  isDeleted?: boolean;
  toObject?: () => FormDoc;
};
function toFormAttributes(raw: FormDoc): FormAttributes {
  const obj: FormDoc = typeof raw?.toObject === 'function' ? raw.toObject() : raw;
  return {
    id: obj.id as string,
    title: obj.title as string,
    fields: (obj.fields ?? []) as FormField[],
    createdAt: new Date(obj.createdAt),
    updatedAt: new Date(obj.updatedAt),
    isDeleted: Boolean(obj.isDeleted),
  };
}

export const initSampleData = async (): Promise<void> => {
  // no-op placeholder; keep for compatibility
};

export const saveForms = async (input: CreateFormDto): Promise<FormAttributes> => {
  await connectDB();
  const doc = await new Form({
    ...input,
    id: generateServerSideId('form'),
    createdAt: new Date(),
    updatedAt: new Date(),
    isDeleted: false,
  }).save();
  return toFormAttributes(doc);
};

export const getForms = async (): Promise<FormAttributes[]> => {
  await connectDB();
  const docs = await Form.find({ isDeleted: false }).sort({ createdAt: -1 }).lean();
  return docs.map((d) => toFormAttributes(d));
};

export const getFormById = async (id: string): Promise<FormAttributes | null> => {
  await connectDB();
  const doc = await Form.findOne({ id, isDeleted: false }).lean();
  return doc ? toFormAttributes(doc) : null;
};

export const updateForm = async (
  id: string,
  updates: UpdateFormDto
): Promise<FormAttributes | null> => {
  await connectDB();
  const doc = await Form.findOneAndUpdate(
    { id, isDeleted: false },
    { ...updates, updatedAt: new Date(), updatedBy: 'system' },
    { new: true }
  );
  return doc ? toFormAttributes(doc) : null;
};

export const deleteForm = async (id: string): Promise<boolean> => {
  await connectDB();
  const doc = await Form.findOneAndUpdate(
    { id, isDeleted: false },
    {
      isDeleted: true,
      deletedAt: new Date(),
      deletedBy: 'system',
      updatedAt: new Date(),
      updatedBy: 'system',
    },
    { new: true }
  );
  return !!doc;
};
