[Field guide](README.md) · Maneuver · 10 / 25

# Pincer · Approach from two sides

![Pincer strategy diagram. Copy Pincer as Caliper and change Wave size from 6 to 8.](images/pincer.png)

## Why it plays this way

Pincer alternates vehicles between two approach lanes for 28 seconds after an attack begins. Both lanes then converge on the current objective.

**Compared with General** · factories 2 → 3 · power reserve 65 → 50 · repair threshold 36 → 28 · order pace 88 → 108.

Preferred family **MR** · Tactical style **pincer**. The preference changes the opening score. The actual choice can differ.

## Make Caliper

1. Download and extract the playtest ZIP. Open **Commander Workshop.html** locally in a current browser. Select **Choose pack** and open **JAC-Commanders-24.wz**.
2. Under **Choose a base**, select **Pincer**. Enter **Caliper** as the commander name. Check that the script ID reads `caliper`.
3. Change **Wave size** from **6** to **8**. Keep the other settings unchanged. The screenshot shows the complete form before you add the copy.

![Actual workshop showing Caliper, with Wave size set to 8.](images/pincer-edit.png)

4. Choose **Add commander**. With just this addition you should see **25 + Random**. Select **Download .wz**. The download includes all the originals.
5. Enable only the new file in [your separate test profile](../../README.md#play-on-windows). Select **JAC Caliper** in a new skirmish.

## What should change

Two extra units raise the target and give both lanes a chance to grow before the split. The 28-second clock stays fixed.

**Try it** · Check the first two movement orders, then the orders after 28 seconds. Nearby threats can interrupt the route. Keep the map, starting position, difficulty and opponent fixed. Repeat from both starts. The engine can vary even when the commander settings are unchanged.

For a source edit, the field is `wave` in [roster.json](../../pack/multiplay/skirmish/jac/roster.json). Keep the new script ID distinct and retain `style: "pincer"`. The editor writes the lobby descriptor and entry script for you. See [the behavior code](../../pack/multiplay/skirmish/jac/controller.js).

## Map check · Windows 4.7.0

**Against Nexus** · Urban Duel L in 16:39 · Urban Chaos W in 12:18. One game from start 0 on each map.

Each pair repeats the same three named commanders in the same seats on both maps. Combat and oil are five-minute counts. The timer records the first attack order. A blank attack history means the bot never launched a wave. A timeout means the game reached the limit without a winner. These are observations, not a map rating.

| Pair | Map | Opponents | Result | Plan | Combat | Oil | First attack |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
| 02 | Urban Duel | Warden / Warlord | Loss | MR | 6 | 4 | 4:02 |
| 02 | Urban Chaos | Warden / Warlord | Loss | MR | 4 | 8 | 4:02 |
| 07 | Urban Duel | Gunner / Engineer | Timeout | MR | 7 | 4 | 4:00 |
| 07 | Urban Chaos | Gunner / Engineer | Loss | MC | 5 | 6 | 4:17 |

[Map comparison](../../benchmarks/maps.md) · [How to read the results](../../benchmarks/RESULTS.md)

[Previous](spearhead.md) · [All guides](README.md) · [Next](vanguard.md)
