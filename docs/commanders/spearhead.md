[Field guide](README.md) · Maneuver · 09 / 25

# Spearhead · Concentrate on factories

![Spearhead strategy diagram. Copy Spearhead as Lancer and change Wave size from 7 to 5.](images/spearhead.png)

## Why it plays this way

A spotted factory enables an early attack option. The advancing units share one goal instead of peeling off for the late flank patrol.

**Compared with General** · wave size 6 → 7 · trucks 5 → 4 · factories 2 → 3 · research labs 2 → 1 · guard towers 1 → 0 · power reserve 65 → 25 · repair threshold 36 → 19 · order pace 88 → 105.

Preferred family **MC** · Tactical style **spearhead**. The preference changes the opening score. The actual choice can differ.

## Make Lancer

1. Download and extract the playtest ZIP. Open **Commander Workshop.html** locally in a current browser. Select **Choose pack** and open **JAC-Commanders-24.wz**.
2. Under **Choose a base**, select **Spearhead**. Enter **Lancer** as the commander name. Check that the script ID reads `lancer`.
3. Change **Wave size** from **7** to **5**. Keep the other settings unchanged. The screenshot shows the complete form before you add the copy.

![Actual workshop showing Lancer, with Wave size set to 5.](images/spearhead-edit.png)

4. Choose **Add commander**. With just this addition you should see **25 + Random**. Select **Download .wz**. The download includes all the originals.
5. Enable only the new file in [your separate test profile](../../README.md#play-on-windows). Select **JAC Lancer** in a new skirmish.

## What should change

The smaller target raises readiness for five healthy units. A visible factory can still make attack legal below the normal minimum.

**Try it** · Compare where the leading units go after spotting a factory and a generator at once. Keep the map, starting position, difficulty and opponent fixed. Repeat from both starts. The engine can vary even when the commander settings are unchanged.

For a source edit, the field is `wave` in [roster.json](../../pack/multiplay/skirmish/jac/roster.json). Keep the new script ID distinct and retain `style: "spearhead"`. The editor writes the lobby descriptor and entry script for you. See [the behavior code](../../pack/multiplay/skirmish/jac/controller.js).

## Map check · Windows 4.7.0

**Against Nexus** · Urban Duel TO in 30:00 · Urban Chaos W in 12:36. One game from start 0 on each map.

Each pair repeats the same three named commanders in the same seats on both maps. Combat and oil are five-minute counts. The timer records the first attack order. A blank attack history means the bot never launched a wave. A timeout means the game reached the limit without a winner. These are observations, not a map rating.

| Pair | Map | Opponents | Result | Plan | Combat | Oil | First attack |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
| 10 | Urban Duel | Mechanic / Saboteur | Loss | MC | 8 | 4 | 4:25 |
| 10 | Urban Chaos | Mechanic / Saboteur | Win | MC | 9 | 8 | 4:02 |
| 11 | Urban Duel | Wildcard / Ranger | Loss | MC | 9 | 4 | 4:27 |
| 11 | Urban Chaos | Wildcard / Ranger | Loss | MC | 7 | 7 | 4:37 |

[Map comparison](../../benchmarks/maps.md) · [How to read the results](../../benchmarks/RESULTS.md)

[Previous](wildcard.md) · [All guides](README.md) · [Next](pincer.md)
