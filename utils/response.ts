export function ok<T>(data: T, init?: number | ResponseInit): Response {
  if (typeof init === 'number') return Response.json(data, { status: init });
  return Response.json(data, init);
}

export function badRequest(message: string, extra?: Record<string, unknown>): Response {
  return Response.json({ error: message, ...(extra ?? {}) }, { status: 400 });
}

export function notFound(message: string = 'Not Found'): Response {
  return Response.json({ error: message }, { status: 404 });
}
