# PDF edition

Builds the handbook as one PDF, with the chapters in the order the main README lists them. Links between chapters become links inside the PDF.

```bash
cd pdf
npm install
npm run build
```

The PDF is written to `pdf/dist/`. Chrome or Chromium must be installed; set `CHROME_PATH` if it is not found.

When a release is published on GitHub, the PDF is built and attached to it. Every pull request also builds it, and the PDF can be downloaded from the run.
