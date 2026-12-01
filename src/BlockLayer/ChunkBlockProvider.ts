import type { ChunkedDbConfig } from "../HttpRangeVFS.ts";
import type { BlockProvider } from "./BaseBlockProvider.ts";
import { LRUCache } from "lru-cache";
import { ChunkDbHttpLayer } from "../HttpLayer";

const MAX_PREDICTIVE_READ_SPEED = 3;

export class SimpleChunkBlockProvider implements BlockProvider {
  #cache: LRUCache<number, Uint8Array>;
  #predictiveReadHead: LRUCache<number, number>;

  #httpLayer: ChunkDbHttpLayer;
  constructor(httpLayer: ChunkDbHttpLayer) {
    const options = {
      max: 500,

      // for use with tracking overall storage size
      // maxSize: 5000,
      // sizeCalculation: (value, key: string) => {
      //   return 1;
      // },

      // how long to live in ms
      ttl: 1000 * 60 * 5,

      // return stale items before removing from cache?
      allowStale: false,
      updateAgeOnGet: true,
      updateAgeOnHas: false,
    };

    this.#cache = new LRUCache(options);

    // For implementing the predictive read like sql.js-httpvfs
    this.#predictiveReadHead = new LRUCache({
      max: 3,
      ttl: 1000 * 60 * 5,
    });

    this.#httpLayer = httpLayer;
  }

  static async create(
    dbConfig: ChunkedDbConfig,
  ): Promise<SimpleChunkBlockProvider> {
    const httpLayer = await ChunkDbHttpLayer.create(dbConfig);
    return new SimpleChunkBlockProvider(httpLayer);
  }

  get fileSize(): number {
    return this.#httpLayer.fileSize;
  }

  get pageSize(): number {
    return this.#httpLayer.pageSize;
  }

  async openDb(): Promise<void> {
    await this.#httpLayer.openDb();
  }

  async getBlock(iOffset: number, byteLength: number): Promise<Uint8Array> {
    // console.log(`iOffset: ${iOffset}, byteLength: ${byteLength}`);

    // Sometimes SQLite tries to read partial page
    const pageNumber = Math.floor(iOffset / this.pageSize);
    const blockOffset = iOffset % this.pageSize;

    // console.log(`pageNumber: ${pageNumber}, blockOffset: ${blockOffset}`);

    const cachedBuffer = this.#cache.get(pageNumber);
    if (cachedBuffer !== undefined) {
      return cachedBuffer.subarray(blockOffset, blockOffset + byteLength);
    } else {
      const cachedPredictiveFetchSpeed =
        this.#predictiveReadHead.get(pageNumber);
      console.log(cachedPredictiveFetchSpeed);

      const predictiveFetchSpeed: number =
        cachedPredictiveFetchSpeed !== undefined
          ? Math.min(cachedPredictiveFetchSpeed, MAX_PREDICTIVE_READ_SPEED - 1)
          : 0;

      const predictiveFetchPageCount = Math.pow(2, predictiveFetchSpeed);

      // Always fetch and cache full page and return approach slice when needed
      const { buffer: fetchedBuffer, totalPages: totalPages } =
        await this.#httpLayer.getPage(pageNumber, predictiveFetchPageCount);

      console.log(
        `This page: ${pageNumber}, Next page: ${pageNumber + totalPages}`,
      );

      if (totalPages === predictiveFetchPageCount) {
        this.#predictiveReadHead.set(
          pageNumber + totalPages,
          Math.min(MAX_PREDICTIVE_READ_SPEED - 1, predictiveFetchSpeed + 1),
        );
      }

      console.log(this.#predictiveReadHead.get(pageNumber + totalPages));

      for (let i = 0; i < totalPages; i++) {
        this.#cache.set(
          pageNumber + i,
          fetchedBuffer.subarray(this.pageSize * i, this.pageSize * (i + 1)),
        );
      }

      return fetchedBuffer.subarray(blockOffset, blockOffset + byteLength);
    }
  }
}
