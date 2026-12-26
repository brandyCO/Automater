# Everyday moments as .suit v2 (reference files)

Made in Chromium by `momentSuit()` (ayah-studio `claude/char-moments-suit` f0615614, on next-update a0c1ee12), px 2, paper d3efe6.
They are only for checking the phone player against the bench: in the app the phone makes the file for the user's own look.

| File | Look (figure slots) | view [l, t, w, h] | open / loop / still (s) |
|---|---|---|---|
| complete4-man | body 0, skin 2, beard 1, head 1 (kufi), headC 0, outfit 0, outC 0 | -150, -219, 475, 464 | 2.8 / 0.267 / 2.8 |
| complete4-woman | body 1, skin 2, head 4 (hijab), headC 1, outfit 3, outC 8 | -325, -219, 475, 464 | same |
| complete4-boy | body 2, skin 1, hair 1, head 1, headC 0, outfit 0, outC 0 | -150, -219, 475, 464 | same |
| complete4-girl | body 3, skin 4, head 4, headC 3, glasses 1, outfit 3, outC 5 | -325, -219, 475, 464 | same |
| day7orig-* | the same four looks | man/boy -255, -300, 670, 560; woman/girl -415, -300, 670, 560 | 5.2 / 0.267 / 5.2 |
| day7orig-girl-rtl | girl, tiles counted right to left (Arabic) | -415, -300, 670, 560 | same |

The woman and the girl are drawn facing left inside the file: play them in an unmirrored box.

## Day 7's gold rim (optional; a player that does not know it shows no rim)

Head `rim`: `{ "colour": "FFD66B", "by": "rim", "steps": [[-3.4, -3, 0.8], [3.6, -2.7, 0.8]] }`; parts with `"rim": true`
(11 shown at the burst: shoes, robe, face, cap, arms, hands, cuffs). The film has the param `rim` (0..1; up only at the burst,
about half a second). While it is above 0, just before the first shown rim part (outside flat / echo passes): for each step,
draw the shown rim parts again moved [dx, dy] units, tinted solid `colour` (alpha from the part's own pixels), at opacity
op x rim x the part's own fade. Then the parts as usual. Cost: 22 extra part draws during the burst only.
`day7-rim-compare.jpg`: the film beside the file (4 passes, the 2 shipped, none) at 2.33 s and 2.40 s.
