export enum CroppingEnum {
  DISABLED = 0,
  MARGINS = 1,
  MARGINS_AND_PAGE_NUMBERS = 2,
}

export interface ConvertMangaParams {
  title: string;
  output?: string;
  mangaStyle?: boolean;
  format?: "Auto" | "MOBI" | "EPUB" | "CBZ" | "KFX" | "MOBI+EPUB";
  upscale?: boolean;
  stretch?: boolean;
  cropping?: CroppingEnum;
  [key: string]: any;
}
