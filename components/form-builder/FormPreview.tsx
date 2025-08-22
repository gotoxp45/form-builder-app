'use client';

import { FormField } from './FormBuilder';

interface FormPreviewProps {
  title: string;
  fields: FormField[];
}

export const FormPreview = ({ title, fields }: FormPreviewProps) => {
  const renderField = (field: FormField) => {
    switch (field.type) {
      case 'text':
      case 'email':
        return (
          <input
            type={field.type}
            id={field.name}
            name={field.name}
            placeholder={field.placeholder}
            required={field.required}
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        );
      case 'textarea':
        return (
          <textarea
            id={field.name}
            name={field.name}
            placeholder={field.placeholder}
            required={field.required}
            rows={4}
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        );
      case 'checkbox':
        return (
          <label className="flex items-center">
            <input
              type="checkbox"
              id={field.name}
              name={field.name}
              required={field.required}
              className="mr-2"
            />
            <span className="text-sm text-gray-700">{field.placeholder}</span>
          </label>
        );
    }
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="rounded-lg border bg-white p-8 shadow-sm">
        <h3 className="mb-6 text-lg font-medium text-gray-900">Form Preview</h3>

        <div className="mx-auto max-w-md rounded-lg bg-gray-50 p-6">
          <form>
            <h2 className="mb-6 text-2xl font-bold text-gray-800">{title}</h2>

            {fields.length === 0 ? (
              <div className="py-8 text-center text-gray-500">
                <p>Add some fields to see the preview</p>
              </div>
            ) : (
              <>
                {fields.map((field) => (
                  <div key={field.id} className="mb-4">
                    <label
                      className="mb-2 block text-sm font-medium text-gray-700"
                      htmlFor={field.name}
                    >
                      {field.label}
                      {field.required && <span className="ml-1 text-red-500">*</span>}
                    </label>
                    {renderField(field)}
                  </div>
                ))}

                <button
                  type="submit"
                  className="mt-6 w-full rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                >
                  Submit
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};
