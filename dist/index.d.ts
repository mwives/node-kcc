import { ConvertParams } from "./models";
export * from "./models";
export declare class KccNode {
    private readonly kccPath;
    private readonly outputDir;
    constructor({ outputDir }: {
        outputDir: string;
    });
    private ensureOutputDirectoryExists;
    convert({ inputFile, convertOptions, verbose, }: ConvertParams): Promise<void>;
    private checkIfInputFileExists;
    private convertOptionsToArgs;
}
