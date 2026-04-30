import DOMPurify from 'isomorphic-dompurify';

/**
 * Sanitizes an input string to prevent XSS attacks.
 */
export function sanitize(input: string): string {
  if (!input) return '';
  return DOMPurify.sanitize(input, {
    ALLOWED_TAGS: [], // No HTML allowed
    ALLOWED_ATTR: [],
  });
}

/**
 * Sanitizes FormData to prevent XSS attacks.
 */
export function sanitizeFormData(formData: FormData): Record<string, string> {
  const data: Record<string, string> = {};
  formData.forEach((value, key) => {
    if (typeof value === 'string') {
      data[key] = sanitize(value);
    }
  });
  return data;
}

/**
 * Sanitizes an object recursively.
 */
export function sanitizeObject<T>(data: T): T {
  if (typeof data !== 'object' || data === null) {
    return typeof data === 'string' ? (sanitize(data) as any) : data;
  }

  const result = Array.isArray(data) ? [] : {};
  
  for (const key in data) {
    if (Object.prototype.hasOwnProperty.call(data, key)) {
      const value = data[key];
      if (typeof value === 'string') {
        (result as any)[key] = sanitize(value);
      } else if (typeof value === 'object' && value !== null) {
        (result as any)[key] = sanitizeObject(value);
      } else {
        (result as any)[key] = value;
      }
    }
  }

  return result as T;
}
