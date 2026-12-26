[Field guide](README.md) · Field command · 07 / 25

# Strategist · Wait out a bad approach

![Strategist strategy diagram. Copy Strategist as Watchman and change Repair threshold from 38 to 48.](images/strategist.png)

## Why it plays this way

Strategist counts visible opponents. If they outnumber healthy units by more than 1.3 to 1, it removes attack. It also commits for 24 seconds instead of 14.

**Compared with General** · wave size 6 → 7 · factories 2 → 3 · guard towers 1 → 2 · power reserve 65 → 75 · repair threshold 36 → 38 · order pace 88 → 71.

Preferred family **MR** · Tactical style **strategist**. The preference changes the opening score. The actual choice can differ.

## Make Watchman

1. Download and extract the playtest ZIP. Open **Commander Workshop.html** locally in a current browser. Select **Choose pack** and open **JAC-Commanders-24.wz**.
2. Under **Choose a base**, select **Strategist**. Enter **Watchman** as the commander name. Check that the script ID reads `watchman`.
3. Change **Repair threshold** from **38** to **48**. Keep the other settings unchanged. The screenshot shows the complete form before you add the copy.

![Actual workshop showing Watchman, with Repair threshold set to 48.](images/strategist-edit.png)

4. Choose **Add commander**. With just this addition you should see **25 + Random**. Select **Download .wz**. The download includes all the originals.
5. Enable only the new file in [your separate test profile](../../README.md#play-on-windows). Select **JAC Watchman** in a new skirmish.

## What should change

A higher health cutoff counts fewer units as ready. The outnumbered check can stop an attack earlier even without a repair center.

**Try it** · With three enemies visible, compare two healthy units with three. Only the visible count should matter. Keep the map, starting position, difficulty and opponent fixed. Repeat from both starts. The engine can vary even when the commander settings are unchanged.

For a source edit, the field is `recover` in [roster.json](../../pack/multiplay/skirmish/jac/roster.json). Keep the new script ID distinct and retain `style: "strategist"`. The editor writes the lobby descriptor and entry script for you. See [the behavior code](../../pack/multiplay/skirmish/jac/controller.js).

## Map check · Windows 4.7.0

**Against Nexus** · Urban Duel L in 19:54 · Urban Chaos W in 13:15. One game from start 0 on each map.

Each pair repeats the same three named commanders in the same seats on both maps. Combat and oil are five-minute counts. The timer records the first attack order. A blank attack history means the bot never launched a wave. A timeout means the game reached the limit without a winner. These are observations, not a map rating.

| Pair | Map | Opponents | Result | Plan | Combat | Oil | First attack |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
| 14 | Urban Duel | Prospector / Architect | Loss | MR | 7 | 4 | 4:27 |
| 14 | Urban Chaos | Prospector / Architect | Win | MR | 5 | 7 | 5:52 |
| 15 | Urban Duel | Marshal / Mechanic | Loss | MR | 7 | 4 | 4:30 |
| 15 | Urban Chaos | Marshal / Mechanic | Win | MR | 7 | 7 | 4:12 |

[Map comparison](../../benchmarks/maps.md) · [How to read the results](../../benchmarks/RESULTS.md)

[Previous](opportunist.md) · [All guides](README.md) · [Next](wildcard.md)
