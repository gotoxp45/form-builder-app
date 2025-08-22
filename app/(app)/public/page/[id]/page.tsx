'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'next/navigation';
import { AlertCircle } from 'lucide-react';

interface StoredPage {
  id: string;
  title: string;
  design: unknown;
  html: string;
  createdAt: string;
  updatedAt: string;
}

export default function PublicPageView() {
  const params = useParams();
  const pageId = params.id as string;

  const [page, setPage] = useState<StoredPage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPage = useCallback(async (): Promise<void> => {
    try {
      const response = await fetch(`/api/pages/${pageId}`);
      if (!response.ok) {
        throw new Error('Page not found');
      }
      const pageData = await response.json();
      setPage(pageData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load page');
    } finally {
      setLoading(false);
    }
  }, [pageId]);

  useEffect(() => {
    void fetchPage();
  }, [fetchPage]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading page...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <AlertCircle className="mx-auto mb-4 h-16 w-16 text-red-600" />
          <h2 className="mb-2 text-2xl font-bold text-gray-900">Page Not Found</h2>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div suppressHydrationWarning>
      {page?.html ? (
        <div dangerouslySetInnerHTML={{ __html: page.html }} />
      ) : (
        <div className="flex min-h-screen items-center justify-center bg-gray-50">
          <div className="text-center">
            <h2 className="mb-2 text-2xl font-bold text-gray-900">No Content</h2>
            <p className="text-gray-600">This page has no content yet.</p>
          </div>
        </div>
      )}
    </div>
  );
}
