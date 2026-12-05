# Chrome measurements

Each row is the first rendered example of that element fragment within its landmark and template family. A → B means desktop → phone. A single value is shared. A viewport label means the fragment was measured only there. Dimensions, computed tracks, letter spacing, radii and box offsets use CSS pixels. Transparent surfaces show the parent. Measured widths and heights describe the sample content; use the responsive rules to size new content.


## body.is-home on /

| Element | Box W × H | Layout | Type size/leading × weight | Ink and surface |
| --- | --- | --- | --- | --- |
| `a.skip` | 142.5 × 43.3 → 142.5 × 45.3 | block, absolute, pad 10 16, r 999 → block, absolute, pad 11 16, r 999 | 15/23.25 × 500 General Sans | #ffffff on #131316 |

## header.bar on /

| Element | Box W × H | Layout | Type size/leading × weight | Ink and surface |
| --- | --- | --- | --- | --- |
| `header.bar` | 1240 × 75.3 → 390 × 72 | flex, relative, max 1240, pad 18 24, margin 0 100, gap 16 → flex, relative, max 1240, pad 14 16, gap 16 | 16/24.8 × 500 General Sans | #131316 on clear |
| `a.brand` | 103.2 × 28 | flex, relative, gap 8 | 17/26.35 × 550 General Sans track -0.34 | #131316 on clear |
| `.brand > img` | 28 × 28 | block, max 100%, clip clip | 17/26.35 × 550 General Sans track -0.34 | #131316 on clear |
| `.bar > nav` | 318.3 × 39.3 → 72.5 × 39.3 | flex, gap 4 → flex, margin 0 0 0 106.297, gap 4 | 16/24.8 × 500 General Sans | #131316 on clear |
| `a` | 91.6 × 39.3 → 94.7 × 48 | block, pad 8 12, r 999 → flex, relative, pad 8 9, r 14 | 15/23.25 × 500 General Sans → 17/26.35 × 500 General Sans | #131316 on clear |
| `a.cta` | 76.5 × 39.3 → 70.5 × 39.3 | block, relative, pad 8 16, margin 0 0 0 8, r 999 → block, relative, pad 8 13, margin 0 0 0 2, r 999 | 15/23.25 × 500 General Sans | #ffffff on #131316 |
| `details.menu` | Phone 44 × 44 | Phone block | Phone 16/24.8 × 500 General Sans | Phone #131316 on clear |
| `.menu > summary` | Phone 44 × 44 | Phone grid, cols 44, r 50% | Phone 16/24.8 × 500 General Sans | Phone #131316 on #f5f5f3 |
| `span.vh` | Phone 1 × 1 | Phone block, absolute, clip hidden | Phone 16/24.8 × 500 General Sans | Phone #131316 on clear |
| `span.burger` | Phone 16 × 13 | Phone block, relative | Phone 16/24.8 × 500 General Sans | Phone #131316 on clear |
| `.burger > i` | Phone 16 × 1.8 | Phone block, absolute, r 1 | Phone 16/24.8 × 500 General Sans | Phone #131316 on #131316 |
| `.menu > nav` | Phone 20 × 390.7 | Phone grid, absolute, pad 8, gap 2, cols 94.6562, r 22 | Phone 16/24.8 × 500 General Sans | Phone #131316 on #ffffff · shadow rgba(0, 0, 0, 0.25) 0px 18px 40px -16px |

## footer.foot on /

| Element | Box W × H | Layout | Type size/leading × weight | Ink and surface |
| --- | --- | --- | --- | --- |
| `footer.foot` | 1440 × 364.8 → 390 × 1276.2 | block | 16/24.8 × 500 General Sans | #131316 on clear |
| `div.foot-in` | 1240 × 319.3 → 390 × 1195.7 | grid, max 1240, pad 40 24 28, margin 0 100, gap 32, cols 261.844 154.031 154.031 154.031 154.031 154.031 → grid, max 1240, pad 40 24 28, gap 32, cols 155 155 | 16/24.8 × 500 General Sans | #131316 on clear |
| `div.foot-brand` | 261.8 × 251.3 → 342 × 142.2 | block | 16/24.8 × 500 General Sans | #131316 on clear |
| `a.brand` | 103.2 × 28 | inline-flex, relative, gap 8 | 17/26.35 × 550 General Sans track -0.34 | #131316 on clear |
| `.brand > img` | 28 × 28 | block, max 100%, clip clip | 17/26.35 × 550 General Sans track -0.34 | #131316 on clear |
| `.foot-brand > p` | 217.3 × 43.4 | block, max 217.308, margin 12 0 0 | 14/21.7 × 500 General Sans | #55555f on clear |
| `a.foot-mail` | 109.1 × 31.3 → 109.1 × 44 | inline-block, pad 4 0, margin 14 0 0 → inline-flex, margin 8 0 0 | 15/23.25 × 500 General Sans | #44444d on clear |
| `.foot-in > div` | 154 × 251.3 → 155 × 208.5 | block | 16/24.8 × 500 General Sans | #131316 on clear |
| `h2` | 154 × 12.5 → 155 × 12.5 | block, margin 6 0 14 | 12.5/12.5 × 500 Geist Mono track 0.25 | #55555f on clear |
| `a` | 154 × 31.3 → 155 × 44 | block, pad 4 0 → flex | 15/23.25 × 500 General Sans | #44444d on clear |
| `p.foot-fine` | 1240 × 45.5 → 390 × 80.5 | block, max 1240, pad 0 24 28, margin 0 100 → block, max 1240, pad 0 24 28 | 12.5/17.5 × 500 Geist Mono | #55555f on clear |
| `.foot-fine > span` | 285 × 17 | inline | 12.5/17.5 × 500 Geist Mono | #55555f on clear |
