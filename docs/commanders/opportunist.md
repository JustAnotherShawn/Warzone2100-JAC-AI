[Field guide](README.md) · Reconnaissance · 06 / 25

# Opportunist · Raid visible oil

![Opportunist strategy diagram. Copy Opportunist as Jackal and change Wave size from 4 to 7.](images/opportunist.png)

## Why it plays this way

Two scouts leave the group. When one spots an exposed oil well, the director may consider attacking with fewer units than usual.

**Compared with General** · wave size 6 → 4 · research labs 2 → 1 · guard towers 1 → 0 · power reserve 65 → 30 · repair threshold 36 → 44 · order pace 88 → 115.

Preferred family **FR** · Tactical style **opportunist**. The preference changes the opening score. The actual choice can differ.

## Make Jackal

1. Download and extract the playtest ZIP. Open **Commander Workshop.html** locally in a current browser. Select **Choose pack** and open **JAC-Commanders-24.wz**.
2. Under **Choose a base**, select **Opportunist**. Enter **Jackal** as the commander name. Check that the script ID reads `jackal`.
3. Change **Wave size** from **4** to **7**. Keep the other settings unchanged. The screenshot shows the complete form before you add the copy.

![Actual workshop showing Jackal, with Wave size set to 7.](images/opportunist-edit.png)

4. Choose **Add commander**. With just this addition you should see **25 + Random**. Select **Download .wz**. The download includes all the originals.
5. Enable only the new file in [your separate test profile](../../README.md#play-on-windows). Select **JAC Jackal** in a new skirmish.

## What should change

Increasing the target makes the normal attack check stricter. The visible-oil exception still opens a second route.

**Try it** · Compare a scouted well with an unseen one and inspect the exposure flag and legal orders. Keep the map, starting position, difficulty and opponent fixed. Repeat from both starts. The engine can vary even when the commander settings are unchanged.

For a source edit, the field is `wave` in [roster.json](../../pack/multiplay/skirmish/jac/roster.json). Keep the new script ID distinct and retain `style: "opportunist"`. The editor writes the lobby descriptor and entry script for you. See [the behavior code](../../pack/multiplay/skirmish/jac/controller.js).

## Map check · Windows 4.7.0

**Against Nexus** · Urban Duel L in 14:18 · Urban Chaos W in 15:45. One game from start 0 on each map.

Each pair repeats the same three named commanders in the same seats on both maps. Combat and oil are five-minute counts. The timer records the first attack order. A blank attack history means the bot never launched a wave. A timeout means the game reached the limit without a winner. These are observations, not a map rating.

| Pair | Map | Opponents | Result | Plan | Combat | Oil | First attack |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
| 08 | Urban Duel | Scientist / Gunner | Loss | FR | 2 | 4 | 3:32 |
| 08 | Urban Chaos | Scientist / Gunner | Loss | MC | 7 | 6 | 3:07 |
| 13 | Urban Duel | Architect / Sentinel | Timeout | FR | 7 | 4 | 3:15 |
| 13 | Urban Chaos | Architect / Sentinel | Timeout | FR | 6 | 6 | 3:32 |

[Map comparison](../../benchmarks/maps.md) · [How to read the results](../../benchmarks/RESULTS.md)

[Previous](scientist.md) · [All guides](README.md) · [Next](strategist.md)
