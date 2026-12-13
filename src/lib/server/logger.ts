import "server-only";

type LogLevel = "info" | "warn" | "error";

const SAFE_LOG_EVENTS = ["api.health_check.failed"] as const;
const SAFE_LOG_CODES = [
  "MISSING_CONFIGURATION",
  "INVALID_REQUEST",
  "INTERNAL_SERVER_ERROR",
] as const;

const safeLogEventSet = new Set<string>(SAFE_LOG_EVENTS);
const safeLogCodeSet = new Set<string>(SAFE_LOG_CODES);

export type SafeLogEvent = (typeof SAFE_LOG_EVENTS)[number];
export type SafeLogCode = (typeof SAFE_LOG_CODES)[number];

function writeLog(
  level: LogLevel,
  event: SafeLogEvent,
  code?: SafeLogCode,
): void {
  if (!safeLogEventSet.has(event)) {
    throw new TypeError("Unsupported log event.");
  }

  if (code !== undefined && !safeLogCodeSet.has(code)) {
    throw new TypeError("Unsupported log error code.");
  }

  const entry = JSON.stringify({
    timestamp: new Date().toISOString(),
    level,
    event,
    ...(code === undefined ? {} : { code }),
  });

  if (level === "info") {
    console.info(entry);
  } else if (level === "warn") {
    console.warn(entry);
  } else {
    console.error(entry);
  }
}

export function info(event: SafeLogEvent, code?: SafeLogCode): void {
  writeLog("info", event, code);
}

export function warn(event: SafeLogEvent, code?: SafeLogCode): void {
  writeLog("warn", event, code);
}

export function error(event: SafeLogEvent, code?: SafeLogCode): void {
  writeLog("error", event, code);
}
