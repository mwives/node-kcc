# node-kcc

> **Not maintained.** I wrote this several years ago and only made it public now. It's very outdated, and I don't plan to update it, fix issues or review PRs. It's here as a reference. Feel free to fork it.

Node.js wrapper for [Kindle Comic Converter](https://github.com/ciromattia/kcc) (KCC). It converts manga and comic archives (CBZ, CBR, PDF, folders) to Kindle-friendly formats from TypeScript or JavaScript.

It shells out to KCC's `kcc-c2e` command, so KCC must be installed separately.

## Requirements

- Node.js 18+
- KCC's `kcc-c2e` command on your `PATH`. KCC isn't on PyPI, so install it from GitHub (needs Python 3):

  ```sh
  pip install git+https://github.com/ciromattia/kcc
  ```

  See the [KCC wiki](https://github.com/ciromattia/kcc/wiki) for platform notes. If `kcc-c2e` lives elsewhere, pass `kccPath` (below).

## Install

Not published to npm. Install straight from GitHub:

```sh
npm install github:mwives/node-kcc
```

`dist/` is gitignored, so build after cloning:

```sh
npm install
npm run build
```

## Usage

```ts
import { KccNode, CroppingEnum } from "node-kcc";

const kcc = new KccNode({
  outputDir: "./output",
  // kccPath: "/path/to/kcc-c2e", // optional, defaults to "kcc-c2e" on PATH
});

await kcc.convert({
  inputFile: "./my-manga/vol-01.cbz",
  convertOptions: {
    title: "My Manga Vol. 1",
    mangaStyle: true,
    format: "MOBI",
    upscale: true,
    cropping: CroppingEnum.MARGINS,
  },
  verbose: true,
});
```

`outputDir` is created if it doesn't exist. `convert` rejects if the input file is missing or KCC exits with a non-zero code.

## Options

| Option | Type | Description |
|---|---|---|
| `title` | `string` | Title of the output book (required) |
| `mangaStyle` | `boolean` | Right-to-left reading order |
| `format` | `"Auto" \| "MOBI" \| "EPUB" \| "CBZ" \| "KFX" \| "MOBI+EPUB"` | Output format |
| `upscale` | `boolean` | Upscale images smaller than the device screen |
| `stretch` | `boolean` | Stretch images to the device screen |
| `cropping` | `CroppingEnum` | `DISABLED` (0), `MARGINS` (1), `MARGINS_AND_PAGE_NUMBERS` (2) |

Any other key is passed to KCC as a flag. camelCase becomes kebab-case, so `{ targetSize: 100 }` becomes `--target-size=100`. Booleans become bare flags, and strings and numbers become `--key=value`. Run `kcc-c2e --help` to see everything KCC supports.

## License

GPL-3.0. KCC is a separate project by Ciro Mattia Gonano and Paweł Jastrzębski, under its own license.
