'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Save, Eye, Globe } from 'lucide-react';
import dynamic from 'next/dynamic';
import type { EditorRef } from 'react-email-editor';

// Dynamically import the EmailEditor to avoid SSR issues
const EmailEditor = dynamic(() => import('react-email-editor'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center">
      <div className="text-center">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-b-2 border-blue-600"></div>
        <p className="mt-4 text-gray-600">Loading Page Builder...</p>
      </div>
    </div>
  ),
});

export default function PageBuilderPage() {
  const emailEditorRef = useRef<EditorRef | null>(null);
  const [pageTitle, setPageTitle] = useState('Untitled Page');
  const [activeTab, setActiveTab] = useState<'editor' | 'preview'>('editor');
  const [exportedHtml, setExportedHtml] = useState<string>('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const exportHtml = () => {
    const editor = emailEditorRef.current?.editor;
    if (!editor) return;
    editor.exportHtml((data: { html: string }) => {
      const { html } = data;
      setExportedHtml(html);
      setActiveTab('preview');
    });
  };

  const saveDesign = () => {
    const editor = emailEditorRef.current?.editor;
    if (!editor) return;
    editor.saveDesign((design: unknown) => {
      console.log('saveDesign', design);
      // Here you would save the design to your backend/storage
      alert('Page saved successfully!');
    });
  };

  const onLoad = () => {
    // Editor loaded; you can call editor.loadDesign here with a valid JSONTemplate if desired.
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center">
              <Link href="/dashboard" className="mr-4">
                <ArrowLeft className="h-6 w-6 text-gray-600 hover:text-gray-900" />
              </Link>
              <input
                type="text"
                value={pageTitle}
                onChange={(e) => setPageTitle(e.target.value)}
                className="border-none bg-transparent text-2xl font-bold text-gray-900 outline-none"
                autoComplete="off"
                data-form-type="other"
                suppressHydrationWarning={true}
              />
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={exportHtml}
                className="flex items-center rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
                suppressHydrationWarning={true}
              >
                <Eye className="mr-2 h-4 w-4" />
                Preview
              </button>
              <button
                onClick={saveDesign}
                className="flex items-center rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                suppressHydrationWarning={true}
              >
                <Save className="mr-2 h-4 w-4" />
                Save Page
              </button>
              <button
                className="flex items-center rounded-lg bg-purple-600 px-4 py-2 text-white hover:bg-purple-700"
                suppressHydrationWarning={true}
              >
                <Globe className="mr-2 h-4 w-4" />
                Publish
              </button>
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
                onClick={() => setActiveTab('editor')}
                className={`border-b-2 px-1 py-2 text-sm font-medium ${
                  activeTab === 'editor'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                }`}
                suppressHydrationWarning={true}
              >
                Editor
              </button>
              <button
                onClick={() => {
                  exportHtml();
                  setActiveTab('preview');
                }}
                className={`border-b-2 px-1 py-2 text-sm font-medium ${
                  activeTab === 'preview'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                }`}
                suppressHydrationWarning={true}
              >
                Preview
              </button>
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="rounded-lg border bg-white shadow-sm">
          {activeTab === 'editor' ? (
            <div style={{ height: '80vh' }}>
              {mounted ? (
                <EmailEditor
                  ref={emailEditorRef}
                  onLoad={onLoad}
                  options={{
                    displayMode: 'web',
                    locale: 'en',
                    tools: {
                      form: {
                        enabled: true,
                      },
                      text: {
                        enabled: true,
                      },
                      button: {
                        enabled: true,
                      },
                      divider: {
                        enabled: true,
                      },
                      html: {
                        enabled: true,
                      },
                      image: {
                        enabled: true,
                      },
                      social: {
                        enabled: true,
                      },
                      spacer: {
                        enabled: true,
                      },
                    },
                    appearance: {
                      theme: 'light',
                      panels: {
                        tools: {
                          dock: 'left',
                        },
                      },
                    },
                  }}
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <div className="text-center">
                    <div className="mx-auto h-12 w-12 animate-spin rounded-full border-b-2 border-blue-600"></div>
                    <p className="mt-4 text-gray-600">Loading Page Builder...</p>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="p-6">
              <h3 className="mb-4 text-lg font-medium text-gray-900">Page Preview</h3>
              <div className="rounded-lg border bg-gray-50 p-4">
                {exportedHtml ? (
                  <iframe
                    srcDoc={exportedHtml}
                    style={{ width: '100%', height: '600px', border: 'none' }}
                    title="Page Preview"
                  />
                ) : (
                  <div className="py-12 text-center text-gray-500">
                    <p>Click &quot;Preview&quot; to see your page</p>
                  </div>
                )}
              </div>
              {exportedHtml && (
                <div className="mt-4">
                  <button
                    onClick={() => navigator.clipboard.writeText(exportedHtml)}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                  >
                    Copy HTML
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
