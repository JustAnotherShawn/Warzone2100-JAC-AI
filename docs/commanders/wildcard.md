[Field guide](README.md) · Field command · 08 / 25

# Wildcard · Change the next wave

![Wildcard strategy diagram. Copy Wildcard as Shuffle and change Wave size from 5 to 8.](images/wildcard.png)

## Why it plays this way

The seed and wave number vary the target from three to ten. The variation happens between waves while the same commander remains in control.

**Compared with General** · wave size 6 → 5 · trucks 5 → 6 · factories 2 → 3 · power reserve 65 → 38 · repair threshold 36 → 27 · order pace 88 → 95.

Preferred family **FC** · Tactical style **wildcard**. The preference changes the opening score. The actual choice can differ.

## Make Shuffle

1. Download and extract the playtest ZIP. Open **Commander Workshop.html** locally in a current browser. Select **Choose pack** and open **JAC-Commanders-24.wz**.
2. Under **Choose a base**, select **Wildcard**. Enter **Shuffle** as the commander name. Check that the script ID reads `shuffle`.
3. Change **Wave size** from **5** to **8**. Keep the other settings unchanged. The screenshot shows the complete form before you add the copy.

![Actual workshop showing Shuffle, with Wave size set to 8.](images/wildcard-edit.png)

4. Choose **Add commander**. With just this addition you should see **25 + Random**. Select **Download .wz**. The download includes all the originals.
5. Enable only the new file in [your separate test profile](../../README.md#play-on-windows). Select **JAC Shuffle** in a new skirmish.

## What should change

Changing the base from five to eight moves that range to six through thirteen. Keep the seed fixed for a fair comparison.

**Try it** · Read consecutive launch sizes and compare the target ranges over several waves. Keep the map, starting position, difficulty and opponent fixed. Repeat from both starts. The engine can vary even when the commander settings are unchanged.

For a source edit, the field is `wave` in [roster.json](../../pack/multiplay/skirmish/jac/roster.json). Keep the new script ID distinct and retain `style: "wildcard"`. The editor writes the lobby descriptor and entry script for you. See [the behavior code](../../pack/multiplay/skirmish/jac/controller.js).

## Map check · Windows 4.7.0

**Against Nexus** · Urban Duel W in 19:57 · Urban Chaos W in 12:39. One game from start 0 on each map.

Each pair repeats the same three named commanders in the same seats on both maps. Combat and oil are five-minute counts. The timer records the first attack order. A blank attack history means the bot never launched a wave. A timeout means the game reached the limit without a winner. These are observations, not a map rating.

| Pair | Map | Opponents | Result | Plan | Combat | Oil | First attack |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
| 11 | Urban Duel | Spearhead / Ranger | Loss | FR | 3 | 4 | No attack order |
| 11 | Urban Chaos | Spearhead / Ranger | Loss | MR | 6 | 7 | 3:15 |
| 12 | Urban Duel | Sentinel / General | Timeout | FC | 6 | 4 | 3:55 |
| 12 | Urban Chaos | Sentinel / General | Loss | FR | 2 | 6 | 3:45 |

[Map comparison](../../benchmarks/maps.md) · [How to read the results](../../benchmarks/RESULTS.md)

[Previous](strategist.md) · [All guides](README.md) · [Next](spearhead.md)
