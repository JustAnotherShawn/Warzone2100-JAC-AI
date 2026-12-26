[Field guide](README.md) · Maneuver · 12 / 25

# Marshal · Rally before crossing

![Marshal strategy diagram. Copy Marshal as Convoy and change Wave size from 10 to 7.](images/marshal.png)

## Why it plays this way

Marshal gathers units a quarter of the way from home toward the center. Ten healthy units fill its target wave.

**Compared with General** · wave size 6 → 10 · factories 2 → 3 · power reserve 65 → 54 · repair threshold 36 → 28 · order pace 88 → 72.

Preferred family **MC** · Tactical style **marshal**. The preference changes the opening score. The actual choice can differ.

## Make Convoy

1. Download and extract the playtest ZIP. Open **Commander Workshop.html** locally in a current browser. Select **Choose pack** and open **JAC-Commanders-24.wz**.
2. Under **Choose a base**, select **Marshal**. Enter **Convoy** as the commander name. Check that the script ID reads `convoy`.
3. Change **Wave size** from **10** to **7**. Keep the other settings unchanged. The screenshot shows the complete form before you add the copy.

![Actual workshop showing Convoy, with Wave size set to 7.](images/marshal-edit.png)

4. Choose **Add commander**. With just this addition you should see **25 + Random**. Select **Download .wz**. The download includes all the originals.
5. Enable only the new file in [your separate test profile](../../README.md#play-on-windows). Select **JAC Convoy** in a new skirmish.

## What should change

Lowering the target lets a smaller force qualify for the advance. The rally point stays put.

**Try it** · Compare the location and size of the group at its first attack order. Keep the map, starting position, difficulty and opponent fixed. Repeat from both starts. The engine can vary even when the commander settings are unchanged.

For a source edit, the field is `wave` in [roster.json](../../pack/multiplay/skirmish/jac/roster.json). Keep the new script ID distinct and retain `style: "marshal"`. The editor writes the lobby descriptor and entry script for you. See [the behavior code](../../pack/multiplay/skirmish/jac/controller.js).

## Map check · Windows 4.7.0

**Against Nexus** · Urban Duel L in 15:12 · Urban Chaos W in 14:09. One game from start 0 on each map.

Each pair repeats the same three named commanders in the same seats on both maps. Combat and oil are five-minute counts. The timer records the first attack order. A blank attack history means the bot never launched a wave. A timeout means the game reached the limit without a winner. These are observations, not a map rating.

| Pair | Map | Opponents | Result | Plan | Combat | Oil | First attack |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
| 15 | Urban Duel | Strategist / Mechanic | Timeout | MC | 8 | 4 | 4:57 |
| 15 | Urban Chaos | Strategist / Mechanic | Loss | MC | 8 | 4 | 5:00 |
| 16 | Urban Duel | Firebrand / Rocketeer | Win | MC | 8 | 4 | 5:02 |
| 16 | Urban Chaos | Firebrand / Rocketeer | Win | MC | 7 | 5 | 5:15 |

[Map comparison](../../benchmarks/maps.md) · [How to read the results](../../benchmarks/RESULTS.md)

[Previous](vanguard.md) · [All guides](README.md) · [Next](sentinel.md)
