/// <reference types="node" />
/// <reference types="node" />
import { ExecOptions } from "child_process";
export declare enum CroppingEnum {
    DISABLED = 0,
    MARGINS = 1,
    MARGINS_AND_PAGE_NUMBERS = 2
}
export interface ConvertMangaOptions {
    title: string;
    mangaStyle?: boolean;
    format?: "Auto" | "MOBI" | "EPUB" | "CBZ" | "KFX" | "MOBI+EPUB";
    upscale?: boolean;
    stretch?: boolean;
    cropping?: CroppingEnum;
    [key: string]: any;
}
export type ExecWithStdioOptions = ExecOptions & {
    stdio?: "pipe" | "inherit" | "ignore" | Array<null | NodeJS.WritableStream | number>;
};
export interface ConvertParams {
    inputFile: string;
    convertOptions: ConvertMangaOptions;
    verbose?: boolean;
}
