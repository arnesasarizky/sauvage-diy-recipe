# Sauvage at Home — One DIY Recipe

[![make.fun competition](https://make.fun/badge/competition/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82)](https://make.fun/bounty/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82)
[![make.fun repo](https://make.fun/badge/repo/arnesarizky/sauvage-diy-recipe)](https://github.com/arnesarizky/sauvage-diy-recipe)
[![make.fun entry](https://make.fun/badge/entry/arnesarizky/sauvage-diy-recipe)](https://make.fun/bounty/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82)

Entry for the [Sauvage at Home: One DIY Recipe](https://make.fun/bounty/u-goldbars-sauvage-at-home-one-diy-recipe-39b17a82) bounty on make.fun — one short DIY recipe that recreates the Dior Sauvage scent at home from its public notes.

## The recipe

> Sauvage at Home — 20 ml EDP, 15%. Top: Calabrian bergamot 16 drops. Heart: lavender 12 drops, Sichuan pepper 5 drops, star anise 3 drops, pink pepper 4 drops. Base: ambroxan 8 drops, vanilla absolute 6 drops, cedarwood 6 drops. Total concentrate 3 ml (60 drops). Ambroxan pours slowly: warm the bottle 1 minute in warm water, then stir it into the bergamot first so it blends evenly. Method: add oils to a 30 ml amber glass bottle in base-to-top order, cap and swirl 30 seconds. Macerate 14 days in a cool dark cupboard, shaking gently once daily. Dilute with 17 ml perfumer's alcohol (190 proof) for a 15% EDP; chill 24 hours, filter through coffee paper, rebottle and rest 48 hours before first wear. Wear: 2 sprays on pulse points; scent lasts 4-6 hours. Safety: patch-test one diluted drop on the inner arm, wait 24 hours; alcohol is flammable — no flame, mix near an open window; keep from eyes and children; store cool, dark, upright, labelled with the date.

## Run

Requires Node 22+ (standard library only, nothing to install):

```sh
node main.ts
```

This writes the recipe to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`) and self-checks that it is 1–1000 characters, not only whitespace, and that the written file matches the entry text exactly.

## Notes

- An original inspired-by formula, not the commercial one. Every material carries a measurable proportion in drops; the 60 drops of concentrate equal 3 ml, so 17 ml of perfumer's alcohol gives a 20 ml bottle at 15% (EDP strength).
- Note architecture follows the public Sauvage profile: Calabrian bergamot opening, a peppered lavender heart (Sichuan pepper, lavender, star anise, pink pepper), and an ambroxan + vanilla base with cedarwood support.
- Maceration (14 days, shaken daily) and dilution (190-proof perfumer's alcohol, 24-hour chill, filter, 48-hour rest) are steps with real timings, and the safety notes cover the patch test, flammable alcohol, ventilation and storage.
