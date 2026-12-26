[Field guide](README.md) · Protection · 13 / 25

# Sentinel · Keep a home guard

![Sentinel strategy diagram. Copy Sentinel as Lookout and change Guard towers from 3 to 1.](images/sentinel.png)

## Why it plays this way

Sentinel responds to visible threats within 34 tiles of home. It normally keeps up to three of its units back, even after launching an attack.

**Compared with General** · wave size 6 → 7 · guard towers 1 → 3 · power reserve 65 → 71 · repair threshold 36 → 41 · order pace 88 → 105.

Preferred family **MR** · Tactical style **sentinel**. The preference changes the opening score. The actual choice can differ.

## Make Lookout

1. Download and extract the playtest ZIP. Open **Commander Workshop.html** locally in a current browser. Select **Choose pack** and open **JAC-Commanders-24.wz**.
2. Under **Choose a base**, select **Sentinel**. Enter **Lookout** as the commander name. Check that the script ID reads `lookout`.
3. Change **Guard towers** from **3** to **1**. Keep the other settings unchanged. The screenshot shows the complete form before you add the copy.

![Actual workshop showing Lookout, with Guard towers set to 1.](images/sentinel-edit.png)

4. Choose **Add commander**. With just this addition you should see **25 + Random**. Select **Download .wz**. The download includes all the originals.
5. Enable only the new file in [your separate test profile](../../README.md#play-on-windows). Select **JAC Lookout** in a new skirmish.

## What should change

One tower instead of three tests how much protection the mobile reserve can provide by itself.

**Try it** · Compare the number of returning units and damage to the HQ after a raid. Keep the map, starting position, difficulty and opponent fixed. Repeat from both starts. The engine can vary even when the commander settings are unchanged.

For a source edit, the field is `towers` in [roster.json](../../pack/multiplay/skirmish/jac/roster.json). Keep the new script ID distinct and retain `style: "sentinel"`. The editor writes the lobby descriptor and entry script for you. See [the behavior code](../../pack/multiplay/skirmish/jac/controller.js).

## Map check · Windows 4.7.0

**Against Nexus** · Urban Duel L in 14:18 · Urban Chaos W in 13:36. One game from start 0 on each map.

Each pair repeats the same three named commanders in the same seats on both maps. Combat and oil are five-minute counts. The timer records the first attack order. A blank attack history means the bot never launched a wave. A timeout means the game reached the limit without a winner. These are observations, not a map rating.

| Pair | Map | Opponents | Result | Plan | Combat | Oil | First attack |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
| 12 | Urban Duel | General / Wildcard | Loss | MR | 8 | 4 | 4:25 |
| 12 | Urban Chaos | General / Wildcard | Win | MR | 7 | 8 | 4:27 |
| 13 | Urban Duel | Architect / Opportunist | Timeout | MR | 7 | 4 | 4:27 |
| 13 | Urban Chaos | Architect / Opportunist | Loss | MR | 5 | 7 | 4:47 |

[Map comparison](../../benchmarks/maps.md) · [How to read the results](../../benchmarks/RESULTS.md)

[Previous](marshal.md) · [All guides](README.md) · [Next](warden.md)
