'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { PlusCircle, FileText, Layout, BarChart3, ExternalLink, Trash2, X } from 'lucide-react';
import { formatDate, formatDateOnly } from '@/utils/date';

interface StoredForm {
  id: string;
  title: string;
  fields: { id: string; name: string; label: string }[];
  createdAt: string;
  updatedAt: string;
}

interface StoredPage {
  id: string;
  title: string;
  design: unknown;
  html: string;
  createdAt: string;
  updatedAt: string;
}

interface FormSubmission {
  id: string;
  formId: string;
  data: Record<string, string | number | boolean>;
  submittedAt: string;
}

export default function Dashboard() {
  const [forms, setForms] = useState<StoredForm[]>([]);
  const [pages, setPages] = useState<StoredPage[]>([]);
  const [submissions, setSubmissions] = useState<FormSubmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deletingFormId, setDeletingFormId] = useState<string | null>(null);

  useEffect(() => {
    void fetchData();
  }, []);

  const fetchData = async (): Promise<void> => {
    try {
      // Fetch forms
      const formsResponse = await fetch('/api/forms');
      if (formsResponse.ok) {
        const formsData = await formsResponse.json();
        setForms(formsData);
      }

      // Fetch pages
      const pagesResponse = await fetch('/api/pages');
      if (pagesResponse.ok) {
        const pagesData = await pagesResponse.json();
        setPages(pagesData);
      }

      // Fetch submissions
      const submissionsResponse = await fetch('/api/submissions');
      if (submissionsResponse.ok) {
        const submissionsData = await submissionsResponse.json();
        setSubmissions(submissionsData);
      }
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const openDeleteConfirm = (id: string) => {
    setDeletingFormId(id);
    setConfirmOpen(true);
  };

  const performDelete = async () => {
    if (!deletingFormId) return;
    try {
      const response = await fetch(`/api/forms/${deletingFormId}`, { method: 'DELETE' });
      if (response.ok) {
        setForms((prev) => prev.filter((form) => form.id !== deletingFormId));
        setSubmissions((prev) => prev.filter((s) => s.formId !== deletingFormId));
      }
    } catch (error) {
      console.error('Failed to delete form:', error);
    } finally {
      setConfirmOpen(false);
      setDeletingFormId(null);
    }
  };

  const getSubmissionCount = (formId: string) => {
    return submissions.filter((sub) => sub.formId === formId).length;
  };
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <header className="border-b bg-white shadow-sm">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between py-6">
              <h1 className="text-3xl font-bold text-gray-900">Form Builder Dashboard</h1>
              <button
                onClick={async () => {
                  await fetch('/api/auth/logout', { method: 'POST' });
                  window.location.href = '/login';
                }}
                className="rounded-md border px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
              >
                Logout
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            {/* Quick Actions */}
            <div className="mb-8">
              <h2 className="mb-4 text-xl font-semibold text-gray-900">Quick Actions</h2>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <Link href="/form-builder" className="group">
                  <div className="rounded-lg border bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <PlusCircle className="h-8 w-8 text-blue-600" />
                      </div>
                      <div className="ml-4">
                        <h3 className="text-lg font-medium text-gray-900 group-hover:text-blue-600">
                          Create Form
                        </h3>
                        <p className="text-gray-500">Build a new form with drag-and-drop fields</p>
                      </div>
                    </div>
                  </div>
                </Link>

                <Link href="/page-builder" className="group">
                  <div className="rounded-lg border bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                    <div className="flex items-center">
                      <div className="flex-shrink-0">
                        <Layout className="h-8 w-8 text-green-600" />
                      </div>
                      <div className="ml-4">
                        <h3 className="text-lg font-medium text-gray-900 group-hover:text-green-600">
                          Create Page
                        </h3>
                        <p className="text-gray-500">Design a landing page with Unlayer editor</p>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            </div>

            {/* Forms and Pages Overview */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {/* Forms */}
              <div className="rounded-lg border bg-white shadow-sm">
                <div className="border-b border-gray-200 px-6 py-4">
                  <div className="flex items-center justify-between">
                    <h3 className="flex items-center text-lg font-medium text-gray-900">
                      <FileText className="mr-2 h-5 w-5" />
                      My Forms ({forms.length})
                    </h3>
                    <Link
                      href="/form-builder"
                      className="text-sm text-blue-600 hover:text-blue-800"
                    >
                      Create New
                    </Link>
                  </div>
                </div>
                <div className="p-6">
                  {loading ? (
                    <div className="py-8 text-center">
                      <div className="mx-auto h-8 w-8 animate-spin rounded-full border-b-2 border-blue-600"></div>
                    </div>
                  ) : forms.length === 0 ? (
                    <div className="py-8 text-center text-gray-500">
                      <FileText className="mx-auto mb-3 h-12 w-12 text-gray-300" />
                      <p>No forms created yet</p>
                      <p className="text-sm">Create your first form to get started</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {forms.slice(0, 3).map((form) => (
                        <div
                          key={form.id}
                          className="flex items-center justify-between rounded-lg border border-gray-200 p-3 hover:bg-gray-50"
                        >
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">{form.title}</h4>
                            <p className="text-sm text-gray-500">
                              {getSubmissionCount(form.id)} submissions
                            </p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Link
                              href={`/public/form/${form.id}`}
                              target="_blank"
                              className="p-1 text-gray-400 hover:text-blue-600"
                              title="View public form"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </Link>
                            <Link
                              href={`/submissions/${form.id}`}
                              className="p-1 text-gray-400 hover:text-green-600"
                              title="View submissions"
                            >
                              <BarChart3 className="h-4 w-4" />
                            </Link>
                            <button
                              onClick={() => openDeleteConfirm(form.id)}
                              className="p-1 text-gray-400 hover:text-red-600"
                              title="Delete form"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                      {forms.length > 3 && (
                        <div className="text-center">
                          <p className="text-sm text-gray-500">
                            And {forms.length - 3} more forms...
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Pages */}
              <div className="rounded-lg border bg-white shadow-sm">
                <div className="border-b border-gray-200 px-6 py-4">
                  <div className="flex items-center justify-between">
                    <h3 className="flex items-center text-lg font-medium text-gray-900">
                      <Layout className="mr-2 h-5 w-5" />
                      My Pages ({pages.length})
                    </h3>
                    <Link
                      href="/page-builder"
                      className="text-sm text-green-600 hover:text-green-800"
                    >
                      Create New
                    </Link>
                  </div>
                </div>
                <div className="p-6">
                  {loading ? (
                    <div className="py-8 text-center">
                      <div className="mx-auto h-8 w-8 animate-spin rounded-full border-b-2 border-green-600"></div>
                    </div>
                  ) : pages.length === 0 ? (
                    <div className="py-8 text-center text-gray-500">
                      <Layout className="mx-auto mb-3 h-12 w-12 text-gray-300" />
                      <p>No pages created yet</p>
                      <p className="text-sm">Create your first page to get started</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {pages.slice(0, 3).map((page) => (
                        <div
                          key={page.id}
                          className="flex items-center justify-between rounded-lg border border-gray-200 p-3 hover:bg-gray-50"
                        >
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">{page.title}</h4>
                            <p className="text-sm text-gray-500">
                              Created {formatDateOnly(page.createdAt)}
                            </p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Link
                              href={`/public/page/${page.id}`}
                              target="_blank"
                              className="p-1 text-gray-400 hover:text-green-600"
                              title="View public page"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </Link>
                          </div>
                        </div>
                      ))}
                      {pages.length > 3 && (
                        <div className="text-center">
                          <p className="text-sm text-gray-500">
                            And {pages.length - 3} more pages...
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Recent Submissions */}
            <div className="mt-8 rounded-lg border bg-white shadow-sm">
              <div className="border-b border-gray-200 px-6 py-4">
                <h3 className="flex items-center text-lg font-medium text-gray-900">
                  <BarChart3 className="mr-2 h-5 w-5" />
                  Recent Submissions ({submissions.length})
                </h3>
              </div>
              <div className="p-6">
                {loading ? (
                  <div className="py-8 text-center">
                    <div className="mx-auto h-8 w-8 animate-spin rounded-full border-b-2 border-purple-600"></div>
                  </div>
                ) : submissions.length === 0 ? (
                  <div className="py-8 text-center text-gray-500">
                    <BarChart3 className="mx-auto mb-3 h-12 w-12 text-gray-300" />
                    <p>No submissions yet</p>
                    <p className="text-sm">Form submissions will appear here</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {submissions
                      .slice(-5)
                      .reverse()
                      .map((submission) => {
                        const form = forms.find((f) => f.id === submission.formId);
                        return (
                          <div
                            key={submission.id}
                            className="flex items-center justify-between rounded-lg border border-gray-200 p-3 hover:bg-gray-50"
                          >
                            <div className="flex-1">
                              <h4 className="font-medium text-gray-900">
                                {form?.title || 'Unknown Form'}
                              </h4>
                              <p className="text-sm text-gray-500">
                                {formatDate(submission.submittedAt)}
                              </p>
                            </div>
                            <div className="flex items-center space-x-2">
                              {form && (
                                <Link
                                  href={`/submissions/${form.id}`}
                                  className="text-sm text-blue-600 hover:text-blue-800"
                                >
                                  View Details
                                </Link>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    {submissions.length > 5 && (
                      <div className="text-center">
                        <p className="text-sm text-gray-500">
                          Showing latest 5 of {submissions.length} submissions
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
      {confirmOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setConfirmOpen(false)}></div>
          <div className="relative mx-4 w-full max-w-md rounded-lg border bg-white shadow-xl">
            <div className="flex items-center justify-between border-b px-5 py-4">
              <h3 className="text-lg font-semibold text-gray-900">Delete form?</h3>
              <button
                onClick={() => setConfirmOpen(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="px-5 py-4">
              <p className="text-sm text-gray-600">
                Are you sure you want to delete this form? This will also remove all of its
                submissions from your views. You can restore from the database if needed.
              </p>
            </div>
            <div className="flex items-center justify-end gap-3 border-t px-5 py-4">
              <button
                onClick={() => setConfirmOpen(false)}
                className="rounded-md border px-4 py-2 text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={performDelete}
                className="rounded-md bg-red-600 px-4 py-2 text-white hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
