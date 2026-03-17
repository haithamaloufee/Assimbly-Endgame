# Assembly Endgame

Assembly Endgame is a small word-guessing game built with React and Vite. Each wrong guess removes one programming language from the stack until only Assembly is left.

## Stack

- React 19
- Vite 7
- ESLint 9
- `clsx`
- `react-confetti`

## Local Development

```bash
npm install
npm run dev
```

## Quality Checks

```bash
npm run lint
npm run build
```

## Deployment

This project is ready for static deployment on Vercel.

- Framework preset: `Vite`
- Build command: `npm run build`
- Output directory: `dist`

## GitHub Upload

If you want to publish it to GitHub after creating a repository:

```bash
git remote add origin <your-repository-url>
git add .
git commit -m "Prepare project for deployment"
git push -u origin main
```
