export abstract class BaseHttpLayer {
  #_fileSize?: number;
  #_pageSize?: number;
  #_totalDbPages?: number;

  protected set fileSize(fileSize: number) {
    this.#_fileSize = fileSize;
  }
  get fileSize(): number {
    if (this.#_fileSize === undefined) {
      throw new Error("File size not properly discoverd");
    }
    return this.#_fileSize as number;
  }

  protected set pageSize(pageSize: number) {
    this.#_pageSize = pageSize;
  }
  get pageSize(): number {
    if (this.#_pageSize === undefined) {
      throw new Error("Page size not properly discoverd");
    }
    return this.#_pageSize as number;
  }

  protected set totalDbPages(totalDbPages: number) {
    this.#_totalDbPages = totalDbPages;
  }
  get totalDbPages(): number {
    if (this.#_totalDbPages === undefined) {
      throw new Error("Total DB pages not properly discoverd");
    }
    return this.#_totalDbPages as number;
  }

  abstract checkDB(url: URL): Promise<void>;
  abstract openDb(): Promise<Uint8Array>;
  // abstract getBlock(index: number, byteLength: number): Promise<Uint8Array>;
  abstract getPage(
    pageNumber: number,
    pages?: number,
  ): Promise<Uint8Array> | Promise<{ buffer: Uint8Array; totalPages: number }>;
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
