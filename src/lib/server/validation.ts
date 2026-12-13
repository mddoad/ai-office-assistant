import "server-only";

import type { ZodType } from "zod";

export type RequestValidationIssue = {
  code: string;
  path: (string | number)[];
  message: string;
};

export type RequestValidationResult<T> =
  | { success: true; data: T }
  | { success: false; errors: RequestValidationIssue[] };

// Use in server-side request handlers, passing untrusted request data as unknown.
export function validateRequest<TSchema extends ZodType>(
  schema: TSchema,
  input: unknown,
): RequestValidationResult<TSchema["_output"]> {
  const result = schema.safeParse(input);

  if (result.success) {
    return { success: true, data: result.data };
  }

  return {
    success: false,
    errors: result.error.issues.map((issue) => ({
      code: issue.code,
      path: issue.path.map((segment) =>
        typeof segment === "number" ? segment : String(segment),
      ),
      message: "Invalid value.",
    })),
  };
}
