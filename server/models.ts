import mongoose, { Schema, Document, SchemaDefinitionProperty, Model } from 'mongoose';

// Base audit interface for reuse
export interface IAuditFields {
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  createdBy: string;
  updatedBy: string;
  deletedBy?: string | null;
  isDeleted: boolean;
}

// Interfaces with audit fields
export interface IForm extends Document, IAuditFields {
  id: string;
  title: string;
  fields: unknown[];
}

export interface IPage extends Document, IAuditFields {
  id: string;
  title: string;
  design: unknown;
  html: string;
}

export interface ISubmission extends Document, IAuditFields {
  id: string;
  formId: string;
  data: Record<string, unknown>;
  submittedAt: Date;
}

// Users
export interface IUser extends Document, IAuditFields {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
}

const auditFields = {
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  deletedAt: { type: Date, default: null },
  createdBy: { type: String, required: true, default: 'system' },
  updatedBy: { type: String, required: true, default: 'system' },
  deletedBy: { type: String, default: null },
  isDeleted: { type: Boolean, default: false },
};

// Schemas
const FormSchema = new Schema<IForm>(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    fields: { type: [Schema.Types.Mixed], required: true } as unknown as SchemaDefinitionProperty<
      unknown[]
    >,
    ...auditFields,
  },
  { timestamps: true }
);

const PageSchema = new Schema<IPage>(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    design: {
      type: Schema.Types.Mixed,
      required: true,
    } as unknown as SchemaDefinitionProperty<unknown>,
    html: { type: String, required: true },
    ...auditFields,
  },
  { timestamps: true }
);

const SubmissionSchema = new Schema<ISubmission>(
  {
    id: { type: String, required: true, unique: true },
    formId: { type: String, required: true },
    data: { type: Schema.Types.Mixed, required: true } as unknown as SchemaDefinitionProperty<
      Record<string, unknown>
    >,
    submittedAt: { type: Date, default: Date.now },
    ...auditFields,
  },
  { timestamps: true }
);

// Helpful indexes for soft-deletes
FormSchema.index({ isDeleted: 1, createdAt: -1 });
PageSchema.index({ isDeleted: 1, createdAt: -1 });
SubmissionSchema.index({ isDeleted: 1, formId: 1, submittedAt: -1 });

// User schema
const UserSchema = new Schema<IUser>(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String, required: true },
    ...auditFields,
  },
  { timestamps: true }
);
UserSchema.index({ email: 1 }, { unique: true });

// Models
function upsertModel<T extends Document>(name: string, schema: Schema<T>): Model<T> {
  const existing = mongoose.models[name] as Model<T> | undefined;
  if (existing) {
    const hasIsDeleted = Object.prototype.hasOwnProperty.call(existing.schema.paths, 'isDeleted');
    if (!hasIsDeleted) {
      // Recompile model with updated schema (dev hot reload case)
      mongoose.deleteModel(name);
      return mongoose.model<T>(name, schema);
    }
    return existing;
  }
  return mongoose.model<T>(name, schema);
}

export const Form = upsertModel<IForm>('Form', FormSchema);
export const Page = upsertModel<IPage>('Page', PageSchema);
export const Submission = upsertModel<ISubmission>('Submission', SubmissionSchema);
export const User = upsertModel<IUser>('User', UserSchema);
