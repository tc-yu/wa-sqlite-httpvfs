export abstract class BaseHttpLayer {
  abstract checkDB(url: URL): Promise<void>;
  abstract openDb(): Promise<Uint8Array>;
  // abstract getBlock(index: number, byteLength: number): Promise<Uint8Array>;
  abstract getPage(pageNumber: number): Promise<Uint8Array>;
}

export function normalizeUrl(
  input: string,
  base = globalThis.location?.origin,
): URL {
  if (!input || !input.trim()) {
    throw new Error("URL input must not be empty.");
  }

  // 1. Try parsing as an absolute URL first
  try {
    return new URL(input);
  } catch {
    // Not a valid absolute URL; fall through to base resolution
  }

  // 2. Only allow root-relative (absolute) paths when resolving against a base
  if (!input.startsWith("/")) {
    throw new Error(
      `Invalid URL "${input}": must be an absolute URL or an absolute path starting with "/".`,
    );
  }

  if (base && base !== "null") {
    return new URL(input, base); // Throws TypeError if this also fails
  }

  // 3. Neither worked
  throw new Error(`Invalid URL "${input}" and no valid base origin available.`);
}
