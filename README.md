# CronCalc

> Calculate Cronbach's alpha (α) from survey responses, showing every step of the calculation.

<p align="center">
 <img src="lp.png" alt="CronCalc interface" />
</p>

_Check it out:_ [https://croncalc.vercel.app/](https://croncalc.vercel.app/)

## Supported File Extensions

- **XLSX / XLS**
- **CSV**

## Features

- **Flexible input** - Drag and drop a file, browse for one, or type responses directly into the grid
- **Traceable calculation** - Every number in the solution is underlined. Hover it to mark the exact cell it came from, or click to jump there
- **Live formula** - Hover a step's result to light up the part of the alpha formula it fills in
- **Scale builder** - Tick items in and out to see alpha, the totals, and the whole calculation update instantly
- **Interpretation bands** - The coefficient is placed on a scale from unacceptable through excellent
- **Light and dark themes** - Follows your system on first visit, then remembers your choice

## Built with

- **React 19 + Vite (SWC)**
- **TailwindCSS v4**
- **SheetJS (xlsx)** for spreadsheet parsing

## Getting started

```sh
npm install
npm run dev      # start the dev server
npm run build    # production build
npm run lint     # eslint
npm run format   # prettier over src/
```

## Project structure

Feature-first. Each feature owns its components and logic, and exposes a public
API through its `index.js`:

```
src/
  features/
    input/     upload and manual entry
    result/    alpha, interpretation, and the calculation breakdown
    guide/     onboarding
  layout/      nav and footer
  ui/          shared primitives
  hooks/       shared behaviour
  styles/      design tokens
```

Import across features through the barrel (`@/features/result`), never into a
feature's internals. Inside a feature, use relative paths.

## TODO

- [ ] a raster og:image, since some platforms will not render the SVG
- [ ] other reliability assessment methods (?)

## Validation

Verified against existing <a href="https://www.canva.com/design/DAGv_1uZTjU/5WjqaU-uwj2cLHTULlKvFQ/view?utm_content=DAGv_1uZTjU&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=ha097b70846" target="_blank" rel="noopener noreferrer">calculators and references</a> for accuracy testing.

Sample [input file](./sample.xlsx). The header row is intentionally included to simulate an error; remove it to retain only the raw data.

_Send your feedbacks <a href="https://tally.so/r/m6BXP5" target="_blank" rel="noopener noreferrer">here</a>._

## Credits

- [Uedufy](https://uedufy.com/how-to-calculate-cronbachs-alpha-in-excel/) - Interpretation reference tables, validation reference
- [Eugene O'Loughlin](https://youtu.be/Hgf22LMcOHc) - Validation reference
- [Wessa, P. (2025), _Free Statistics Software_, Office for Research Development and Education](https://www.wessa.net/rwasp_cronbach.wasp#cite) - Validation reference
- [Cogn-IQ](https://www.cogn-iq.org/statistical-tools/cronbach-alpha.html) - Validation reference
- [Datalab](https://datatab.net/statistics-calculator/reliability-analysis/cronbachs-alpha-calculator?example=Cronbachs_Alpha) - Validation reference
