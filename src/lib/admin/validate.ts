/** Small input checks for admin forms. Everything from a form is untrusted. */

export type FieldErrors = Record<string, string>;

export interface FormState {
  error?: string;
  fieldErrors?: FieldErrors;
  /** What the person typed, so a failed save does not wipe the form. */
  values?: Record<string, string>;
  ok?: boolean;
}

/** Text fields of a submitted form, to put back in the form after an error. */
export function formValues(data: FormData): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of data.entries()) {
    if (typeof value === "string" && key !== "images" && key !== "image") out[key] = value;
  }
  return out;
}

export class Fields {
  errors: FieldErrors = {};
  constructor(private data: FormData) {}

  text(
    key: string,
    label: string,
    opts: { required?: boolean; max?: number; min?: number } = {}
  ): string {
    const raw = this.data.get(key);
    const value = typeof raw === "string" ? raw.trim() : "";
    const max = opts.max ?? 200;
    if (opts.required && !value) this.errors[key] = `${label} is required`;
    else if (value.length > max)
      this.errors[key] = `${label} must be ${max} characters or fewer`;
    else if (opts.min && value && value.length < opts.min)
      this.errors[key] = `${label} must be at least ${opts.min} characters`;
    return value;
  }

  number(
    key: string,
    label: string,
    opts: { min?: number; max?: number; integer?: boolean; required?: boolean } = {}
  ): number | null {
    const raw = this.data.get(key);
    const text = typeof raw === "string" ? raw.trim() : "";
    if (!text) {
      if (opts.required) this.errors[key] = `${label} is required`;
      return null;
    }
    const value = Number(text);
    if (!Number.isFinite(value)) {
      this.errors[key] = `${label} must be a number`;
      return null;
    }
    if (opts.integer && !Number.isInteger(value)) {
      this.errors[key] = `${label} must be a whole number`;
      return null;
    }
    if (opts.min != null && value < opts.min) {
      this.errors[key] = `${label} must be ${opts.min} or more`;
      return null;
    }
    if (opts.max != null && value > opts.max) {
      this.errors[key] = `${label} must be ${opts.max} or less`;
      return null;
    }
    return value;
  }

  oneOf<T extends string>(key: string, label: string, allowed: readonly T[]): T {
    const raw = this.data.get(key);
    const value = typeof raw === "string" ? raw : "";
    if (!allowed.includes(value as T)) {
      this.errors[key] = `Choose a valid ${label.toLowerCase()}`;
      return allowed[0];
    }
    return value as T;
  }

  uuid(key: string, label: string, required = true): string | null {
    const raw = this.data.get(key);
    const value = typeof raw === "string" ? raw.trim() : "";
    if (!value) {
      if (required) this.errors[key] = `${label} is required`;
      return null;
    }
    if (!isUuid(value)) {
      this.errors[key] = `${label} is not valid`;
      return null;
    }
    return value;
  }

  bool(key: string): boolean {
    return this.data.get(key) === "on" || this.data.get(key) === "true";
  }

  get ok() {
    return Object.keys(this.errors).length === 0;
  }
}

export const isUuid = (v: string) =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export const isSlug = (v: string) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(v) && v.length <= 60;

/** Turns a database error into a message that is safe to show. */
export function dbMessage(error: { code?: string; message?: string }, fallback: string) {
  if (error.code === "23505") return "That code or name is already used. Pick a different one.";
  if (error.code === "23503") return "This item is still used somewhere else, so it cannot be removed.";
  if (error.code === "42501") return "You do not have permission to do that.";
  // Messages raised by our own SQL functions (create_order etc.) are written for admins.
  if (error.code === "P0001" && error.message) return error.message;
  return fallback;
}
