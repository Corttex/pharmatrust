import DOMPurify from 'dompurify';
import { JSDOM } from 'jsdom';

const window = new JSDOM('').window;
const purify = DOMPurify(window as unknown as Window);

/**
 * Sanitizes a string to prevent XSS attacks.
 */
export function sanitizeString(input: string): string {
  return purify.sanitize(input);
}

/**
 * Sanitizes an object by recursively sanitizing all its string properties.
 */
export function sanitizeObject<T>(obj: T): T {
  if (typeof obj !== 'object' || obj === null) {
    return obj;
  }

  if (Array.isArray(obj)) {
    return obj.map((item) => sanitizeObject(item)) as unknown as T;
  }

  const sanitized = {} as Record<string, unknown>;
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === 'string') {
      sanitized[key] = sanitizeString(value);
    } else if (typeof value === 'object' && value !== null) {
      sanitized[key] = sanitizeObject(value);
    } else {
      sanitized[key] = value;
    }
  }
  return sanitized as T;
}

/**
 * Sanitizes FormData by converting it to an object and sanitizing string values.
 */
export function sanitizeFormData(formData: FormData): Record<string, unknown> {
  const data: Record<string, unknown> = {};
  formData.forEach((value, key) => {
    if (typeof value === 'string') {
      data[key] = sanitizeString(value);
    } else {
      data[key] = value;
    }
  });
  return data;
}
