import "server-only";

// Use only in server-side code; require integration settings when that integration is used.
export function getOptionalEnv(name: string): string | undefined {
  const value = process.env[name];

  if (value === undefined || value.trim() === "") {
    return undefined;
  }

  return value;
}

export class MissingEnvironmentVariableError extends Error {
  readonly variableName: string;

  constructor(variableName: string) {
    super(`Required environment variable "${variableName}" is not set.`);
    this.name = "MissingEnvironmentVariableError";
    this.variableName = variableName;
  }
}

export function requireEnv(name: string): string {
  const value = getOptionalEnv(name);

  if (value === undefined) {
    throw new MissingEnvironmentVariableError(name);
  }

  return value;
}
