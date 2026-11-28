# mkfn-news_image_20261127

[![make.fun bounty](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/aditisstillalive/mkfn-news_image_20261127/rank.svg)](https://make.fun/bounty/news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/aditisstillalive/mkfn-news_image_20261127/reward.svg)](https://make.fun/bounty/news-image-20261127)

Entry for the make.fun bounty **news-image-20261127**: "Sum up 27 November's world news in one image".

![Friday 27 November 2026](entry.png)

## What it is

One 1024×1024 PNG summing up the world news of **Friday 27 November 2026**. It has 40 stories, each checked with web
search as having happened or been first reported on 27 Nov. Stories from neighbouring days are listed in a
"date check" box instead. The image is laid out as:

- a date masthead and a one-line sub-headline strip
- a region strip with story counts
- 3 illustrated hero stories
- 12 numbered cards, each with a region tag and a source line
- a world map with numbered pins
- a "day in numbers" panel
- a UTC timeline
- 25 numbered "also today" items

Every story carries a source badge: **2+ outlets**, **official**, or **reported** (one outlet so far).

## Layout

- `main.ts` is the entry program. It copies `entry.png` to `/output/entry.png` (or `$MAKEFUN_OUTPUT_DIR`) and needs no network.
- `build/stories.json` holds the stories, numbers, timeline and date check.
- `build/render.mjs`, `build/style.css`, `build/icons.mjs` and `build/map.mjs` build the HTML/SVG page, which Playwright
  renders to `entry.png` and to a 300 px downscaled check copy (`out/preview-300.png`). The map uses Natural Earth
  110m land from `world-atlas`.
- `build/gate.mjs` is a local check of the gate's limits: at most 1 MiB, at most 1024×1024, and a whole PNG with every
  chunk's CRC, IEND and the image data.

```sh
npm install
npm run build   # renders entry.png (set CHROME_PATH to use a specific Chromium)
npm run gate
```

## License

MIT. See [LICENSE](LICENSE).
