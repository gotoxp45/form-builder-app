'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Save, Eye, Code, Plus, Edit } from 'lucide-react';
import { FormField, FormBuilder } from '@/components/form-builder/FormBuilder';
import { FormPreview } from '@/components/form-builder/FormPreview';
import { generateId } from '@/utils/id-generator';

export default function FormBuilderPage() {
  const [formFields, setFormFields] = useState<FormField[]>([]);
  const [formTitle, setFormTitle] = useState('Untitled Form');
  const [activeTab, setActiveTab] = useState<'builder' | 'preview' | 'export'>('builder');
  const [saving, setSaving] = useState(false);
  const [savedFormId, setSavedFormId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const addField = (type: FormField['type']) => {
    const fieldId = generateId('field');
    const newField: FormField = {
      id: fieldId,
      type,
      label: `${type.charAt(0).toUpperCase() + type.slice(1)} Field`,
      name: `${type}_${fieldId}`,
      placeholder: `Enter ${type}...`,
      required: false,
    };
    setFormFields([...formFields, newField]);
  };

  const updateField = (id: string, updates: Partial<FormField>) => {
    setFormFields((fields) =>
      fields.map((field) => (field.id === id ? { ...field, ...updates } : field))
    );
  };

  const deleteField = (id: string) => {
    setFormFields((fields) => fields.filter((field) => field.id !== id));
  };

  const moveField = (fromIndex: number, toIndex: number) => {
    const newFields = [...formFields];
    const [movedField] = newFields.splice(fromIndex, 1);
    newFields.splice(toIndex, 0, movedField);
    setFormFields(newFields);
  };

  const saveForm = async () => {
    if (formFields.length === 0) {
      alert('Please add at least one field to your form');
      return;
    }

    setSaving(true);
    try {
      const response = await fetch('/api/forms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: formTitle,
          fields: formFields,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to save form');
      }

      const savedForm = await response.json();
      setSavedFormId(savedForm.id);
      alert('Form saved successfully!');
    } catch (error) {
      console.error('Error saving form:', error);
      alert('Failed to save form. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const generateFormHTML = () => {
    let html = `<form class="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">\n`;
    html += `  <h2 class="text-2xl font-bold mb-6 text-gray-800">${formTitle}</h2>\n`;

    formFields.forEach((field) => {
      html += `  <div class="mb-4">\n`;
      html += `    <label class="block text-sm font-medium text-gray-700 mb-2" for="${field.name}">${field.label}${field.required ? '*' : ''}</label>\n`;

      switch (field.type) {
        case 'text':
        case 'email':
          html += `    <input type="${field.type}" id="${field.name}" name="${field.name}" placeholder="${field.placeholder}" ${field.required ? 'required' : ''} class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />\n`;
          break;
        case 'textarea':
          html += `    <textarea id="${field.name}" name="${field.name}" placeholder="${field.placeholder}" ${field.required ? 'required' : ''} rows="4" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>\n`;
          break;
        case 'checkbox':
          html += `    <label class="flex items-center">\n`;
          html += `      <input type="checkbox" id="${field.name}" name="${field.name}" ${field.required ? 'required' : ''} class="mr-2 " />\n`;
          html += `      <span class="text-sm text-gray-700">${field.placeholder}</span>\n`;
          html += `    </label>\n`;
          break;
      }
      html += `  </div>\n`;
    });

    html += `  <button type="submit" class="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">Submit</button>\n`;
    html += `</form>`;

    return html;
  };

  // Prevent hydration mismatch by only rendering after mount
  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading Form Builder...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center">
              <Link href="/dashboard" className="mr-4">
                <ArrowLeft className="h-6 w-6 text-gray-600 hover:text-gray-900" />
              </Link>
              <div className="group flex items-center">
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  className="w-auto flex-shrink-0 border-none bg-transparent text-2xl font-bold text-gray-900 outline-none"
                />
                <Edit className="ml-2 h-5 w-5 text-gray-400 transition-colors group-hover:text-gray-600" />
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={saveForm}
                disabled={saving || formFields.length === 0}
                className="flex items-center rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Save className="mr-2 h-4 w-4" />
                {saving ? 'Saving...' : 'Save Form'}
              </button>
              {savedFormId && (
                <Link
                  href={`/public/form/${savedFormId}`}
                  target="_blank"
                  className="flex items-center rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
                >
                  <Eye className="mr-2 h-4 w-4" />
                  View Public Form
                </Link>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('builder')}
                className={`border-b-2 px-1 py-2 text-sm font-medium ${
                  activeTab === 'builder'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                }`}
              >
                <Plus className="mr-2 inline h-4 w-4" />
                Builder
              </button>
              <button
                onClick={() => setActiveTab('preview')}
                className={`border-b-2 px-1 py-2 text-sm font-medium ${
                  activeTab === 'preview'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                }`}
              >
                <Eye className="mr-2 inline h-4 w-4" />
                Preview
              </button>
              <button
                onClick={() => setActiveTab('export')}
                className={`border-b-2 px-1 py-2 text-sm font-medium ${
                  activeTab === 'export'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                }`}
              >
                <Code className="mr-2 inline h-4 w-4" />
                Export HTML
              </button>
            </nav>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'builder' && (
          <FormBuilder
            fields={formFields}
            onAddField={addField}
            onUpdateField={updateField}
            onDeleteField={deleteField}
            onMoveField={moveField}
          />
        )}

        {activeTab === 'preview' && <FormPreview title={formTitle} fields={formFields} />}

        {activeTab === 'export' && (
          <div className="rounded-lg border bg-white p-6 shadow-sm">
            <h3 className="mb-4 text-lg font-medium text-gray-900">HTML Export</h3>
            <p className="mb-4 text-gray-600">Copy this HTML code to embed your form anywhere:</p>
            <div className="overflow-x-auto rounded-lg bg-gray-100 p-4">
              <pre className="text-sm whitespace-pre-wrap text-gray-800">{generateFormHTML()}</pre>
            </div>
            <button
              onClick={() => navigator.clipboard.writeText(generateFormHTML())}
              className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              Copy to Clipboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
