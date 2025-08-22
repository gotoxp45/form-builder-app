// Deterministic ID generation utilities
// This ensures consistent ID generation across server and client

let counter = 0;

// Reset counter function for testing
export const resetCounter = () => {
  counter = 0;
};

// Generate deterministic IDs that won't cause hydration issues
export const generateId = (prefix: string = 'id'): string => {
  counter += 1;
  return `${prefix}_${counter}`;
};

// For server-side operations (API routes), we can still use timestamp + random
export const generateServerSideId = (prefix: string): string => {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substr(2, 9);
  return `${prefix}_${timestamp}_${random}`;
};

// For client-side operations that need uniqueness but deterministic during SSR
export const generateClientId = (prefix: string): string => {
  // Use a combination that's deterministic during initial render
  // but unique enough for practical purposes
  const timestamp = typeof window !== 'undefined' ? Date.now() : 0;
  return `${prefix}_${counter}_${timestamp}`;
};
