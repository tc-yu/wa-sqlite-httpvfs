export declare abstract class BaseHttpLayer {
    #private;
    protected set fileSize(fileSize: number);
    get fileSize(): number;
    protected set pageSize(pageSize: number);
    get pageSize(): number;
    protected set totalDbPages(totalDbPages: number);
    get totalDbPages(): number;
    abstract checkDB(url: URL): Promise<void>;
    abstract openDb(): Promise<Uint8Array>;
    abstract getPage(pageNumber: number, pages?: number): Promise<Uint8Array> | Promise<{
        buffer: Uint8Array;
        totalPages: number;
    }>;
}
export declare function normalizeUrl(input: string, base?: string): URL;
