import connectDB from '@/server/mongodb';
import { Page } from '@/server/models';
import { generateServerSideId } from '@/utils/id-generator';
import type { CreatePageDto, UpdatePageDto } from './validations';
import type { PageAttributes } from './interfaces';

export const savePage = async (input: CreatePageDto): Promise<PageAttributes> => {
  await connectDB();
  const doc = await new Page({
    ...input,
    id: generateServerSideId('page'),
    createdAt: new Date(),
    updatedAt: new Date(),
    isDeleted: false,
  }).save();
  return doc.toObject();
};

export const getPages = async (): Promise<PageAttributes[]> => {
  await connectDB();
  const docs = await Page.find({ isDeleted: false }).sort({ createdAt: -1 });
  return docs.map((d) => d.toObject());
};

export const getPageById = async (id: string): Promise<PageAttributes | null> => {
  await connectDB();
  const doc = await Page.findOne({ id, isDeleted: false });
  return doc ? doc.toObject() : null;
};

export const updatePage = async (
  id: string,
  updates: UpdatePageDto
): Promise<PageAttributes | null> => {
  await connectDB();
  const doc = await Page.findOneAndUpdate(
    { id, isDeleted: false },
    { ...updates, updatedAt: new Date(), updatedBy: 'system' },
    { new: true }
  );
  return doc ? doc.toObject() : null;
};

export const deletePage = async (id: string): Promise<boolean> => {
  await connectDB();
  const doc = await Page.findOneAndUpdate(
    { id, isDeleted: false },
    {
      isDeleted: true,
      deletedAt: new Date(),
      deletedBy: 'system',
      updatedAt: new Date(),
      updatedBy: 'system',
    }
  );
  return !!doc;
};
