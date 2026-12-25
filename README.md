# Resume Studio

A responsive resume builder made with React, TypeScript, and Vite. Edit your details, see a live preview, choose one of three templates, and export with your browser's **Print → Save as PDF** option.

## Technology

- React and TypeScript for the interactive form and typed resume data
- Vite for the local development server and production build
- CSS for responsive layouts, template styles, and print formatting

## Run locally in VS Code

1. Install [Node.js](https://nodejs.org/) (the current LTS release includes npm).
2. Open this project folder in VS Code.
3. In **Terminal → New Terminal**, install the project dependencies. In Windows PowerShell, use `npm.cmd` (in Command Prompt, `npm` also works):

   ```bash
   npm.cmd install
   ```

4. Start the local development server:

   ```bash
   npm.cmd run dev
   ```

5. Open the local URL printed in the terminal (usually `http://localhost:5173`).
6. To check the production build:

   ```bash
   npm.cmd run build
   ```

## Project structure

```text
resume-builder/
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── styles.css
    ├── types.ts
    ├── components/
    │   ├── ResumeForm.tsx
    │   └── ResumePreview.tsx
    └── data/
        └── sampleResume.ts
```

## Export a resume

Select **Download PDF**. In the browser's print dialog, choose **Save as PDF** as the destination. The print stylesheet formats the resume for A4 and hides the editor controls.

## Publish to GitHub

Create an empty repository on GitHub, then run these commands in the project terminal (replace the URL with your repository URL):

```bash
git init
git add .
git commit -m "Build responsive resume builder"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Do not commit `node_modules`; it is installed locally by `npm install`.
