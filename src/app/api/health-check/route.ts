import { z } from "zod";
import {
  errorResponse,
  successResponse,
} from "@/lib/server/api-response";
import { error as logError } from "@/lib/server/logger";
import { validateRequest } from "@/lib/server/validation";

const HealthCheckRequestSchema = z
  .object({
    message: z.string().min(1).max(100),
  })
  .strict();

export async function POST(request: Request) {
  try {
    let input: unknown;

    try {
      input = await request.json();
    } catch (cause) {
      if (cause instanceof SyntaxError) {
        return errorResponse("INVALID_REQUEST", 400);
      }

      throw cause;
    }

    const validation = validateRequest(HealthCheckRequestSchema, input);

    if (!validation.success) {
      return errorResponse("INVALID_REQUEST", 400);
    }

    return successResponse({ message: "The API endpoint is working." });
  } catch {
    logError("api.health_check.failed", "INTERNAL_SERVER_ERROR");
    return errorResponse("INTERNAL_SERVER_ERROR", 500);
  }
}
