# alevelreligiousstudiestutor.com

Free revision site for OCR A Level Religious Studies (H573) and AS (H173), built from Tom's OCR Religious Studies question bank. Static Astro site on Netlify; one board, one build.

## Build
    npm ci
    npm run build        # astro build, then scripts/noindex.mjs

`scripts/noindex.mjs` marks every `/past-papers/<paper>/` and `/questions/type/<type>/` page noindex and takes them out of the sitemap.

## Data
    python scripts/export.py --bank "<Question Bank folder>" --topics topics.json --config site.config.json [--images]

Bank: `Dropbox\Teaching\Religious Studies\OCR\Question Bank` (90 papers, 323 essay questions, June 2018 to June 2025). `topics.json` has one site topic for each of the 78 specification topics. The export leaves out the tagger's notes on each question (they summarise the mark scheme and report) and keeps the essay style, any scholar or text named in the title and the levels of response grid for each paper.

## Things to keep true
- No tutor is named: `src/data/tutors.json` is empty and the tutor page is the general one.
- Key-term decks in `src/data/decks/` are `"checked": false` until a subject tutor has read them.
- A-level boundaries for 2022 to 2025 are from a third-party table and need checking against OCR's PDFs (`src/data/boundaries.json` says so).
- June 2026 papers are not to be added until OCR makes them public.
- `CROPS=off` in `netlify.toml` swaps every crop for a link to OCR.
