# Querubin · Portfolio

## Features

- **Side-trail journey:** the character follows your scroll position between four milestones, with a speech bubble for each section. Milestones are clickable.
- **Sticky navigation:** smooth scrolling and highlighting of the current section.
- **Character sheet:** a short bio beside a "Player Stats" card with skill bars and tools.
- **Quest log:** academic projects shown as quest cards with difficulty ratings and tech tags.
- **Contact section:** a message form and one-click copy for email, LinkedIn and GitHub.
- **Responsive and accessible:** adapts to phones and respects the reduced-motion setting.

## Sections

| Level | Section | Content |
|---|---|---|
| 01 | Home | Introduction and portrait |
| 02 | About | Bio and player stats |
| 03 | Academic Projects | Intara, Admin Intara, Booking Management System, VoiceNote, C-Guro |
| 04 | Contacts | Message form and links |

## Built with

- TypeScript and React
- Vite
- Tailwind CSS
- ESLint
- GitHub Actions and Dependabot
- Docker and Nginx
- Plus Jakarta Sans and JetBrains Mono (Google Fonts)

## Run it locally

Needs Node.js 22.12 or newer.

```bash
npm install
npm run dev       # development server with live reload
npm run lint      # check the code
npm run build     # production files in dist/
npm run preview   # try the production build
```

## Run it with Docker

```bash
docker build -t portfolio .
docker run -p 8080:80 portfolio
```

Then open http://localhost:8080.

## Project structure

```
├── index.html            Page shell
├── src/
│   ├── data.ts           Text, skills, projects and links (edit this)
│   ├── components/       Page sections, navigation and trail
│   ├── hooks/            Current-section tracking
│   └── index.css         Tailwind theme and custom styles
├── public/images/        Portrait and character art
├── .github/              CI, branch rules and Dependabot
├── Dockerfile
└── nginx.conf
```

## Note

The contact form opens the visitor's email app with the message filled in; the site has no backend.

## Branch rules

- `development`: every new feature or fix branch is merged here.
- `main`: released version. It only accepts a pull request from `development`.
