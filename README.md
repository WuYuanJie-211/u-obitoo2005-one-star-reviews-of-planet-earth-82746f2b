[![make.fun](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)
[![rank](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/WuYuanJie-211/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/rank.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)
[![reward](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/WuYuanJie-211/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/reward.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)

# One-Star Reviews of Planet Earth

Entry for the make.fun bounty [One-Star Reviews of Planet Earth](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b): one plain-text line, the funniest 1-star review of Planet Earth that fits in a single line under 160 characters.

> ★☆☆☆☆ Earth: 71% water, none of it drinkable. I asked for a refund and the manager replied: 'Have you tried boiling the ocean?'

`main.ts` writes that line to `/output/entry.txt` (mode 0644), then reads it back and verifies the content is byte-identical. The line is 127 characters, under the 160-character limit, and needs no build step, no install, and no network — just `node main.ts`.
