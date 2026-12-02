# Silencio Roto

**English** | [Español](README.es.md)

**A true-crime documentary film festival · Málaga, Spain · October 16–18**

Silencio Roto ("Broken Silence") is the website for a **fictional** film festival: three days of screenings of documentaries about real criminal cases, with talks, panel discussions and activities. The festival is created in the name of the victims. It isn't about the morbid side of these stories. It's about giving the victims a voice and making sure people know what happened.

Final project of my Master's in Web Design and Frontend Development. **Designed and built by me**, from start to finish. The site content is in Spanish, since the festival is aimed at a Spanish audience.

🔗 **[See the live site](https://silencioroto.vercel.app)**

![Silencio Roto's official program page](docs/preview-programa.jpg)

## Features

- **Browse the official program**, filtering screenings by day.
- **Read a detail page for each documentary**: synopsis, case facts, venue, schedule and trailer.
- **Buy tickets** through a 4-step checkout flow (selection, personal details, summary and payment), with form validation and automatic card number formatting. The payment is simulated.
- **Follow the countdown** to the start of the festival.
- **Explore the activities**, the team and the FAQ.

## Approach

- **Usability and accessibility for every audience.** I tested the site with users of different profiles to make sure anyone can reach what they're looking for (a film, a ticket, a venue) in just a few steps.
- **Realism.** The festival is fictional, but I wanted the site to feel like a real event's website: a full program, venues, ticket types and a complete checkout process.
- **A distinct visual identity.** I designed the site in Figma before coding it. The black, beige and orange palette, the display typeface and the black-and-white photography aim for a sober tone that respects the subject.

## Tech stack

| | |
|---|---|
| **Framework** | React 19 + Vite |
| **Styling** | Tailwind CSS v4 |
| **Routing** | React Router 7 (dynamic routes per film and a 404 page) |
| **Design** | Figma |
| **Deployment** | Vercel |

## Running it locally

You need [Node.js](https://nodejs.org) installed.

```bash
git clone git@github.com:lunnadossantos/silencioroto.git
cd silencioroto
npm install
npm run dev
```

The site will be available at `http://localhost:5173`.

## Project structure

```
src/
├── components/   # Reusable pieces: Header, Footer, Card, Button…
├── pages/        # One page per route: Home, Program, Film, Checkout…
├── data/         # Film and activity catalog
└── assets/       # Images and fonts
```

## Next steps

- Split the checkout flow into smaller components, one per step.
- Move colors and fonts into the Tailwind theme as design tokens.
- Migrate the project to TypeScript.

## Credits

Non-profit academic project. The documentaries and cases featured are real; all images belong to their respective owners.
