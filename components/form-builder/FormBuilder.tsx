'use client';

import { DragDropContext, Droppable, Draggable, type DropResult } from '@hello-pangea/dnd';
import { Type, Mail, FileText, CheckSquare, Settings, Trash2, GripVertical } from 'lucide-react';
import { useState, useEffect } from 'react';

export interface FormField {
  id: string;
  type: 'text' | 'email' | 'textarea' | 'checkbox';
  label: string;
  name: string;
  placeholder: string;
  required: boolean;
}

interface FormBuilderProps {
  fields: FormField[];
  onAddField: (type: FormField['type']) => void;
  onUpdateField: (id: string, updates: Partial<FormField>) => void;
  onDeleteField: (id: string) => void;
  onMoveField: (fromIndex: number, toIndex: number) => void;
}

interface FieldComponentProps {
  field: FormField;
  onUpdate: (updates: Partial<FormField>) => void;
  onDelete: () => void;
}

const FieldComponent = ({ field, onUpdate, onDelete }: FieldComponentProps) => {
  const [isEditing, setIsEditing] = useState(false);

  const renderFieldPreview = () => {
    switch (field.type) {
      case 'text':
      case 'email':
        return (
          <input
            type={field.type}
            placeholder={field.placeholder}
            className="w-full rounded-md border border-gray-300 px-3 py-2 font-medium text-gray-900"
            disabled
          />
        );
      case 'textarea':
        return (
          <textarea
            placeholder={field.placeholder}
            rows={3}
            className="w-full rounded-md border border-gray-300 px-3 py-2 font-medium text-gray-900"
            disabled
          />
        );
      case 'checkbox':
        return (
          <label className="flex items-center text-gray-900">
            <input type="checkbox" className="mr-2 text-gray-900" disabled />
            <span>{field.placeholder}</span>
          </label>
        );
    }
  };

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 transition-colors hover:border-blue-300">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center">
          <GripVertical className="mr-2 h-4 w-4 text-gray-400" />
          <span className="text-sm font-medium text-gray-700">{field.type.toUpperCase()}</span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="p-1 text-gray-400 hover:text-blue-600"
          >
            <Settings className="h-4 w-4" />
          </button>
          <button onClick={onDelete} className="p-1 text-gray-400 hover:text-red-600">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {isEditing ? (
        <div className="space-y-3">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Label</label>
            <input
              type="text"
              value={field.label}
              onChange={(e) => onUpdate({ label: e.target.value })}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm font-medium text-gray-900"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Name</label>
            <input
              type="text"
              value={field.name}
              onChange={(e) => onUpdate({ name: e.target.value })}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm font-medium text-gray-900"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              {field.type === 'checkbox' ? 'Text' : 'Placeholder'}
            </label>
            <input
              type="text"
              value={field.placeholder}
              onChange={(e) => onUpdate({ placeholder: e.target.value })}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm font-medium text-gray-900"
            />
          </div>
          <div>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={field.required}
                onChange={(e) => onUpdate({ required: e.target.checked })}
                className="mr-2 font-medium text-gray-900"
              />
              <span className="text-sm text-gray-700">Required field</span>
            </label>
          </div>
        </div>
      ) : (
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            {field.label}
            {field.required && (
              <span className="ml-1 font-medium text-gray-900 text-red-500">*</span>
            )}
          </label>
          {renderFieldPreview()}
        </div>
      )}
    </div>
  );
};

export const FormBuilder = ({
  fields,
  onAddField,
  onUpdateField,
  onDeleteField,
  onMoveField,
}: FormBuilderProps) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    onMoveField(result.source.index, result.destination.index);
  };

  const fieldTypes = [
    { type: 'text' as const, icon: Type, label: 'Text Input' },
    { type: 'email' as const, icon: Mail, label: 'Email Input' },
    { type: 'textarea' as const, icon: FileText, label: 'Text Area' },
    { type: 'checkbox' as const, icon: CheckSquare, label: 'Checkbox' },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
      {/* Field Types Sidebar */}
      <div className="lg:col-span-1">
        <div className="rounded-lg border bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-lg font-medium text-gray-900">Field Types</h3>
          <div className="space-y-2">
            {fieldTypes.map(({ type, icon: Icon, label }) => (
              <button
                key={type}
                onClick={() => onAddField(type)}
                className="flex w-full items-center rounded-lg border border-gray-200 p-3 text-left transition-colors hover:border-blue-300 hover:bg-blue-50"
              >
                <Icon className="mr-3 h-5 w-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-700">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Form Builder Area */}
      <div className="lg:col-span-3">
        <div className="rounded-lg border bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-lg font-medium text-gray-900">Form Fields</h3>

          {!mounted ? (
            <div className="py-12 text-center text-gray-500">
              <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-b-2 border-blue-600"></div>
              <p>Loading...</p>
            </div>
          ) : fields.length === 0 ? (
            <div className="py-12 text-center text-gray-500">
              <FileText className="mx-auto mb-3 h-12 w-12 text-gray-300" />
              <p>No fields added yet</p>
              <p className="text-sm">Click on field types to add them to your form</p>
            </div>
          ) : (
            <DragDropContext onDragEnd={handleDragEnd}>
              <Droppable droppableId="form-fields">
                {(provided) => (
                  <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-4">
                    {fields.map((field, index) => (
                      <Draggable key={field.id} draggableId={field.id} index={index}>
                        {(provided) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                          >
                            <FieldComponent
                              field={field}
                              onUpdate={(updates) => onUpdateField(field.id, updates)}
                              onDelete={() => onDeleteField(field.id)}
                            />
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </DragDropContext>
          )}
        </div>
      </div>
    </div>
  );
};
