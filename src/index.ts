import { exec, ExecOptions, execSync, spawn } from "child_process";
import { join } from "path";
import { ConvertMangaParams, CroppingEnum } from "./models";

type ExecWithStdioOptions = ExecOptions & {
  stdio?:
    | "pipe"
    | "inherit"
    | "ignore"
    | Array<null | NodeJS.WritableStream | number>;
};

async function main() {
  const kcc = join(__dirname, "../kcc/kcc-c2e.py");

  const options = convertOptionsToArgs({
    title: "Nijigahara Holograph",
    output: join(__dirname, "../tmp/nijigahara"),
    cropping: CroppingEnum.MARGINS,
    format: "MOBI",
    mangaStyle: true,
    upscale: true,
    stretch: true,
  });

  const input = join(__dirname, "../tmp/nijigahara.pdf");

  const command = `python3 ${kcc} ${options} ${input}`;

  const execOptions: ExecWithStdioOptions = {
    stdio: "inherit",
  };

  const kccProcess = exec(command, execOptions);

  kccProcess.stdout?.on("data", (data) => {
    console.log(data.toString());
  });

  kccProcess.stderr?.on("data", (data) => {
    console.error(data.toString());
  });

  kccProcess.on("close", (code) => {
    console.log(`KCC process exited with code ${code}`);
  });
}

function convertOptionsToArgs(options: ConvertMangaParams): string {
  const optionsArray = Object.keys(options);

  const convertedOptions: string[] = [];

  for (const option of optionsArray) {
    const camelCaseToDash = option.replace(/([A-Z])/g, "-$1").toLowerCase();

    if (typeof options[option] === "boolean") {
      convertedOptions.push(`--${camelCaseToDash}`);
    }

    if (typeof options[option] === "string") {
      convertedOptions.push(`--${camelCaseToDash}="${options[option]}"`);
    }

    if (typeof options[option] === "number") {
      convertedOptions.push(`--${camelCaseToDash}=${options[option]}`);
    }
  }

  return convertedOptions.join(" ");
}

void main();
