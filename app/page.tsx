import Link from 'next/link';
import { ArrowRight, FileText, Layout, Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-20">
          {/* Hero Section */}
          <div className="text-center">
            <div className="mb-6 flex justify-center">
              <Sparkles className="h-16 w-16 text-blue-600" />
            </div>
            <h1 className="mb-6 text-5xl font-bold text-gray-900">Form Builder App</h1>
            <p className="mx-auto mb-12 max-w-2xl text-xl text-gray-600">
              Create beautiful forms and landing pages without coding. Build, customize, and deploy
              in minutes.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/login"
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-8 py-4 font-semibold text-white transition-colors hover:bg-blue-700"
              >
                Log in
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Features */}
          <div className="mt-20 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl border bg-white p-8 shadow-sm">
              <div className="mb-4 flex items-center">
                <FileText className="mr-3 h-8 w-8 text-blue-600" />
                <h3 className="text-xl font-semibold text-gray-900">Form Builder</h3>
              </div>
              <p className="text-gray-600">
                Drag and drop form fields to create custom forms. Support for text inputs, emails,
                textareas, and checkboxes.
              </p>
            </div>

            <div className="rounded-xl border bg-white p-8 shadow-sm">
              <div className="mb-4 flex items-center">
                <Layout className="mr-3 h-8 w-8 text-green-600" />
                <h3 className="text-xl font-semibold text-gray-900">Page Builder</h3>
              </div>
              <p className="text-gray-600">
                Design stunning landing pages with the Unlayer editor. Embed your forms seamlessly
                into any page.
              </p>
            </div>

            <div className="rounded-xl border bg-white p-8 shadow-sm">
              <div className="mb-4 flex items-center">
                <Sparkles className="mr-3 h-8 w-8 text-purple-600" />
                <h3 className="text-xl font-semibold text-gray-900">Public Access</h3>
              </div>
              <p className="text-gray-600">
                Generate unique public URLs for your forms and pages. Collect submissions and manage
                data easily.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
