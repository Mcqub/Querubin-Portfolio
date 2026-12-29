# Querubin · Portfolio

The personal portfolio of **Maria Celeste Querubin M. San Juan**, an Information Technology student.
It is a scrollable, mobile-responsive website with a light RPG theme: a pixel-art character walks a
side trail as you scroll through each "level".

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

- HTML5
- CSS3 (Grid, Flexbox, custom properties)
- Vanilla JavaScript
- SVG for the trail and character
- Plus Jakarta Sans and JetBrains Mono (Google Fonts)

No frameworks or build step.

## Run it locally

Download or clone the project, then open `index.html` in a browser.
In VS Code, the Live Server extension reloads the page as you edit.

## Project structure

```
├── index.html          Page content
├── css/styles.css      Theme and layout
├── js/script.js        Trail animation, copy buttons, contact form
└── assets/images/      Portrait and character art
```

## Note

The contact form opens the visitor's email app with the message filled in; the site has no backend.

## Branch rules

- `development`: every new feature or fix branch is merged here.
- `main`: released version. It only accepts a pull request from `development`.
