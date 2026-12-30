# Guide for coding agents

## Project
A one-page portfolio built with React, TypeScript, Vite and Tailwind CSS.

- Text, skills, projects and links: `src/data.ts`
- Components: `src/components/`
- Theme colours and custom CSS: `src/index.css`
- Images: `public/images/`

## Checks
Run `npm run lint` and `npm run build` before committing.

## Branches
- Branch from `development` and open the pull request into `development`.
- `main` only accepts pull requests from `development`.

## Commit messages (Conventional Commits)
- Format: `<type>(<optional scope>): <short imperative summary>`
- Subject under 50 characters, lowercase after the colon, no trailing period.
- Types: feat, fix, refactor, docs, style, test, chore.
- Add bullet points (wrapped at 72 characters) only for complex changes.
