"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.KccNode = void 0;
const child_process_1 = require("child_process");
const fs_1 = require("fs");
const path_1 = require("path");
__exportStar(require("./models"), exports);
class KccNode {
    constructor({ outputDir }) {
        this.outputDir = outputDir;
        this.kccPath = (0, path_1.join)(__dirname, "../kcc/kcc-c2e.py");
        this.ensureOutputDirectoryExists();
    }
    ensureOutputDirectoryExists() {
        if (!(0, fs_1.existsSync)(this.outputDir)) {
            (0, fs_1.mkdirSync)(this.outputDir, { recursive: true });
        }
    }
    async convert({ inputFile, convertOptions, verbose = false, }) {
        const inputFileExists = this.checkIfInputFileExists(inputFile);
        if (!inputFileExists) {
            throw new Error(`Input file "${inputFile}" doesn't exist`);
        }
        const optionsArgs = this.convertOptionsToArgs(convertOptions, this.outputDir);
        const command = `python3 ${this.kccPath} ${optionsArgs} "${inputFile}"`;
        const execOptions = {
            stdio: "inherit",
        };
        return new Promise((resolve, reject) => {
            var _a, _b;
            const kccProcess = (0, child_process_1.exec)(command, execOptions);
            if (verbose) {
                (_a = kccProcess.stdout) === null || _a === void 0 ? void 0 : _a.on("data", (data) => {
                    console.log(data.toString());
                });
                (_b = kccProcess.stderr) === null || _b === void 0 ? void 0 : _b.on("data", (data) => {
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
    checkIfInputFileExists(inputFile) {
        if (!(0, fs_1.existsSync)(inputFile)) {
            throw new Error(`Input file "${inputFile}" doesn't exist`);
        }
        return true;
    }
    convertOptionsToArgs(convertOptions, outputDir) {
        const convertedOptions = [];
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
exports.KccNode = KccNode;
//# sourceMappingURL=index.js.map