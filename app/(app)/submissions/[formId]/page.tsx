'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Download, Calendar, User } from 'lucide-react';
import { formatDate, formatDateOnly } from '@/utils/date';

interface FormSubmission {
  id: string;
  formId: string;
  data: Record<string, string | number | boolean>;
  submittedAt: string;
}

interface StoredForm {
  id: string;
  title: string;
  fields: { id: string; name: string; label: string }[];
}

export default function SubmissionsPage() {
  const params = useParams();
  const formId = params.formId as string;

  const [form, setForm] = useState<StoredForm | null>(null);
  const [submissions, setSubmissions] = useState<FormSubmission[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchFormAndSubmissions = useCallback(async (): Promise<void> => {
    try {
      const formResponse = await fetch(`/api/forms/${formId}`);
      if (formResponse.ok) {
        const formData = await formResponse.json();
        setForm(formData);
      }
      const submissionsResponse = await fetch(`/api/submissions/${formId}`);
      if (submissionsResponse.ok) {
        const submissionsData = await submissionsResponse.json();
        setSubmissions(submissionsData);
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  }, [formId]);

  useEffect(() => {
    void fetchFormAndSubmissions();
  }, [fetchFormAndSubmissions]);

  const exportToCSV = () => {
    if (submissions.length === 0) return;

    const csvEscape = (input: unknown): string => {
      if (input === null || input === undefined) return '';
      const s = String(input);
      return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };

    // Get all unique field names
    const fieldNames = new Set<string>();
    submissions.forEach((submission) => {
      Object.keys(submission.data).forEach((key) => fieldNames.add(key));
    });

    const headers = ['Submission ID', 'Submitted At', ...Array.from(fieldNames)];

    const csvContent = [
      headers.map(csvEscape).join(','),
      ...submissions.map((submission) => {
        const row = [
          submission.id,
          new Date(submission.submittedAt).toLocaleString(),
          ...Array.from(fieldNames).map((field) => submission.data[field] ?? ''),
        ];
        return row.map(csvEscape).join(',');
      }),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${form?.title || 'form'}-submissions.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading submissions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div className="flex items-center">
              <Link href="/dashboard" className="mr-4">
                <ArrowLeft className="h-6 w-6 text-gray-600 hover:text-gray-900" />
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Form Submissions</h1>
                <p className="text-gray-600">{form?.title}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={exportToCSV}
                disabled={submissions.length === 0}
                className="flex items-center rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Download className="mr-2 h-4 w-4" />
                Export CSV
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Stats */}
          <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-lg border bg-white p-6 shadow-sm">
              <div className="flex items-center">
                <User className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Total Submissions</p>
                  <p className="text-2xl font-bold text-gray-900">{submissions.length}</p>
                </div>
              </div>
            </div>

            <div className="rounded-lg border bg-white p-6 shadow-sm">
              <div className="flex items-center">
                <Calendar className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Latest Submission</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {submissions.length > 0
                      ? formatDateOnly(submissions[submissions.length - 1].submittedAt)
                      : 'None'}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-lg border bg-white p-6 shadow-sm">
              <div className="flex items-center">
                <Download className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Public Form</p>
                  <Link
                    href={`/public/form/${formId}`}
                    target="_blank"
                    className="text-lg font-semibold text-blue-600 hover:text-blue-800"
                  >
                    View Public Form
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Submissions Table */}
          <div className="rounded-lg border bg-white shadow-sm">
            <div className="border-b border-gray-200 px-6 py-4">
              <h3 className="text-lg font-medium text-gray-900">All Submissions</h3>
            </div>

            {submissions.length === 0 ? (
              <div className="py-12 text-center text-gray-500">
                <User className="mx-auto mb-3 h-12 w-12 text-gray-300" />
                <p>No submissions yet</p>
                <p className="text-sm">Share your form to start collecting responses</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase">
                        Submitted At
                      </th>
                      {/* Dynamic headers based on form fields */}
                      {form?.fields.map((field) => (
                        <th
                          key={field.id}
                          className="px-6 py-3 text-left text-xs font-medium tracking-wider text-gray-500 uppercase"
                        >
                          {field.label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {submissions.map((submission, index) => (
                      <tr
                        key={submission.id}
                        className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                      >
                        <td className="px-6 py-4 text-sm whitespace-nowrap text-gray-900">
                          {formatDate(submission.submittedAt)}
                        </td>
                        {form?.fields.map((field) => (
                          <td key={field.id} className="px-6 py-4 text-sm text-gray-900">
                            <div className="max-w-xs truncate">
                              {submission.data[field.name] || '-'}
                            </div>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
