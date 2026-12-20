# Kitchen Perfumery: An Inspired-By Black Opium Recipe

[![make.fun](https://make.fun/badge/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135)
[![rank](https://make.fun/badge/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135/mlakumlakucom-max/black-opium-recipe-line/rank.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135)
[![reward](https://make.fun/badge/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135/mlakumlakucom-max/black-opium-recipe-line/reward.svg)](https://make.fun/bounty/u-jackxyz72-kitchen-perfumery-an-inspired-by-black-33f6d135)

A beginner DIY perfume recipe inspired by the publicly listed Black Opium
notes — black coffee, vanilla, jasmine, orange blossom, pear, pink pepper,
patchouli, and cedar. This is an original inspired-by kitchen blend, not the
brand's formula.

`main.ts` validates the ingredient grams (a 2.00 g aroma blend plus 8.00 g
perfumer's alcohol for a 10 g batch), checks that every note plus the
maceration and patch-test steps appear in the text, enforces the
1–1000 character gate (with a safety margin at 960), writes `entry.txt` to
`$MAKEFUN_OUTPUT_DIR` (or `./out/`), reads it back, and prints its length.

## Run

```sh
node main.ts
cat out/entry.txt
```

## Safety

Use cosmetic-grade materials and check each supplier's IFRA/skin-use limit
before blending; lower any ingredient that exceeds its limit. Patch-test on
the inner elbow and wait 24 hours before wearing. The finished spray is
flammable — keep it away from flame and children, and avoid eyes, broken
skin, and ingestion.
