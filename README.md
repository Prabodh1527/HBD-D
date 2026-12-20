# A Little Universe — For Deepu

A six-page interactive romantic birthday experience built with React, Vite, and GSAP.

## Personalising Your Experience

Everything you need to customise lives in one file:

- `src/data/content.js`

Inside `src/data/content.js`, you can edit:
- `recipientName` (`Deepu`), `senderName`, `birthdayDate` (`22 December`), and `birthdayAge` (`20`)
- `music` (`filename` inside `public/music/`, `label`, and `volume`)
- **Page 1** (`page1`): Greeting, subtitle, and CTA label
- **Page 2** (`page2`): Intro note, birthday letter paragraphs, signature, and 2 photos (`photo-01.jpg`, `photo-02.jpg`)
- **Page 3** (`page3`): 10 memory photographs (`photo-03.jpg` to `photo-12.jpg`) representing 10 years, with captions and memory notes
- **Page 4** (`page4`): `confessions` array of 20 personal confessions (for turning 20)
- **Page 5** (`page5`): 5 letters (`Letter 01` to `Letter 05`) under **Dil Ki Baate**, supporting multi-paragraph long-form messages
- **Page 6** (`page6`): Final dedication, 2 closing photos (`photo-13.jpg`, `photo-14.jpg`), closing birthday wish, and secret reveal message

## Complete Photograph Inventory (14 Photos in `public/photos/`)

| Filename | Photograph to use | Page |
|---|---|---|
| `photo-01.jpg` | Her solo portrait | Page 2 |
| `photo-02.jpg` | Favourite couple photograph | Page 2 |
| `photo-03.jpg` | Early couple photograph | Page 3 |
| `photo-04.jpg` | Couple photograph from an earlier memory | Page 3 |
| `photo-05.jpg` | Her solo photograph | Page 3 |
| `photo-06.jpg` | Couple photograph from an outing/date | Page 3 |
| `photo-07.jpg` | Funny or candid photograph | Page 3 |
| `photo-08.jpg` | Couple photograph from a special occasion | Page 3 |
| `photo-09.jpg` | Her solo photograph | Page 3 |
| `photo-10.jpg` | Recent couple photograph | Page 3 |
| `photo-11.jpg` | Special memory, selfie or screenshot | Page 3 |
| `photo-12.jpg` | Most meaningful couple photograph | Page 3 |
| `photo-13.jpg` | Favourite couple photograph for the finale | Page 6 |
| `photo-14.jpg` | Another meaningful couple or solo photograph | Page 6 |

Missing photographs automatically render a styled archival placeholder showing the filename without breaking the layout.

## Music

Place your audio track at `public/music/our-song.mp3` (or update `music.filename` in `src/data/content.js`). Music defaults to ON, autoplays when permitted by the browser, and starts on the first user interaction if blocked by browser autoplay restrictions.

## Running Locally

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
```
