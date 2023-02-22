import { exec } from "child_process";
import { existsSync, mkdirSync } from "fs";
import { join } from "path";
import {
  ConvertMangaOptions,
  ConvertParams,
  ExecWithStdioOptions,
} from "./models";

export * from "./models";

export class KccNode {
  private readonly kccPath: string;
  private readonly outputDir: string;

  constructor({ outputDir }: { outputDir: string }) {
    this.outputDir = outputDir;
    this.kccPath = join(__dirname, "../kcc/kcc-c2e.py");
    this.ensureOutputDirectoryExists();
  }

  private ensureOutputDirectoryExists(): void {
    if (!existsSync(this.outputDir)) {
      mkdirSync(this.outputDir, { recursive: true });
    }
  }

  public async convert({
    inputFile,
    convertOptions,
    verbose = false,
  }: ConvertParams): Promise<void> {
    const inputFileExists = this.checkIfInputFileExists(inputFile);

    if (!inputFileExists) {
      throw new Error(`Input file "${inputFile}" doesn't exist`);
    }

    const optionsArgs = this.convertOptionsToArgs(
      convertOptions,
      this.outputDir
    );

    const command = `python3 ${this.kccPath} ${optionsArgs} "${inputFile}"`;

    const execOptions: ExecWithStdioOptions = {
      stdio: "inherit",
    };

    return new Promise((resolve, reject) => {
      const kccProcess = exec(command, execOptions);

      if (verbose) {
        kccProcess.stdout?.on("data", (data) => {
          console.log(data.toString());
        });

        kccProcess.stderr?.on("data", (data) => {
          console.error(data.toString());
        });
      }

      kccProcess.on("close", (code) => {
        if (code !== 0) {
          reject(new Error(`KCC process exited with code ${code}`));
        }

        if (verbose) {
          console.log(`KCC process exited with code ${code}`);
        }

        resolve();
      });
    });
  }

  private checkIfInputFileExists(inputFile: string): boolean {
    if (!existsSync(inputFile)) {
      throw new Error(`Input file "${inputFile}" doesn't exist`);
    }

    return true;
  }

  private convertOptionsToArgs(
    convertOptions: ConvertMangaOptions,
    outputDir: string
  ): string {
    const convertedOptions: string[] = [];

    for (const [option, value] of Object.entries(convertOptions)) {
      const camelCaseToDash = option.replace(/([A-Z])/g, "-$1").toLowerCase();

      switch (typeof value) {
        case "boolean":
          convertedOptions.push(`--${camelCaseToDash}`);
          break;

        case "string":
          convertedOptions.push(`--${camelCaseToDash}="${value}"`);
          break;

        case "number":
          convertedOptions.push(`--${camelCaseToDash}=${value}`);
          break;
      }
    }

    return `${convertedOptions.join(" ")} --output="${outputDir}"`;
  }
}
