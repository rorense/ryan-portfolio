# Ryan Portfolio

Personal portfolio site.

URL: https://ryan-orense-portfolio.vercel.app/

## When a fact changes

Some facts are written out in more than one file, each worded to fit its spot, so there is no
single copy to edit. When one changes, update every place listed. Components are in
`src/components/sections/` and data files in `src/data/`.

- **Headline and location:** `Hero.tsx` (headline and masthead), `index.html` (`title`,
  `og:title`, `description`, `og:description` and `og:image:alt`), and `public/og.png`, which has
  both drawn into the image.
- **Current role:** `Hero.tsx` (masthead), `About.tsx` (first paragraph), `index.html`
  (`description` and `og:description`), `experience.ts`.
- **Employer:** every place the current role appears, plus the rest of the `About.tsx` body,
  which describes the job down to the closing pickle joke.
- **Client website count:** `Hero.tsx` (masthead), `experience.ts` (Full Stack Developer).
- **Client countries:** `index.html` (`description`), `experience.ts` (Full Stack Developer).
- **Paradox Roasters order value:** `Hero.tsx` (masthead), `projects.ts` (Paradox Roasters).
- **Certifications:** `Hero.tsx` (masthead), `About.tsx` (credentials list).
- **Site URL:** this README, `index.html` (`og:url` and `og:image`).
- **The CV**, kept outside this repo, repeats these facts. It takes them from `experience.ts` and
  `projects.ts`, so update it after those two.
