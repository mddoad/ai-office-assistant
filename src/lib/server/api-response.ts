import "server-only";

import { NextResponse } from "next/server";

export type ApiSuccessResponse<T> = {
  success: true;
  data: T;
};

const API_ERRORS = {
  INVALID_REQUEST: {
    status: 400,
    message: "The request is invalid.",
  },
  INTERNAL_SERVER_ERROR: {
    status: 500,
    message: "An unexpected server error occurred.",
  },
} as const;

export type ApiErrorCode = keyof typeof API_ERRORS;

export type ApiErrorResponse = {
  success: false;
  error: {
    code: ApiErrorCode;
    message: string;
  };
};

export function successResponse<T>(
  data: T,
  status = 200,
): NextResponse<ApiSuccessResponse<T>> {
  return NextResponse.json<ApiSuccessResponse<T>>(
    { success: true, data },
    { status },
  );
}

// Keep public messages fixed; never pass exception or service details to this helper.
export function errorResponse(
  code: ApiErrorCode,
  status = API_ERRORS[code].status,
): NextResponse<ApiErrorResponse> {
  return NextResponse.json<ApiErrorResponse>(
    {
      success: false,
      error: {
        code,
        message: API_ERRORS[code].message,
      },
    },
    { status },
  );
}
