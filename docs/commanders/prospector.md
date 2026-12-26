[Field guide](README.md) · Supply · 18 / 25

# Prospector · Reach beyond nearby oil

![Prospector strategy diagram. Copy Prospector as Surveyor and change Trucks from 7 to 5.](images/prospector.png)

## Why it plays this way

After two oil sites, the first free crew can target the farthest reachable deposit. The remaining crews still work the nearby deposits.

**Compared with General** · wave size 6 → 5 · trucks 5 → 7 · factories 2 → 3 · research labs 2 → 1 · guard towers 1 → 0 · power reserve 65 → 40 · repair threshold 36 → 27 · order pace 88 → 99.

Preferred family **FR** · Tactical style **prospector**. The preference changes the opening score. The actual choice can differ.

## Make Surveyor

1. Download and extract the playtest ZIP. Open **Commander Workshop.html** locally in a current browser. Select **Choose pack** and open **JAC-Commanders-24.wz**.
2. Under **Choose a base**, select **Prospector**. Enter **Surveyor** as the commander name. Check that the script ID reads `surveyor`.
3. Change **Trucks** from **7** to **5**. Keep the other settings unchanged. The screenshot shows the complete form before you add the copy.

![Actual workshop showing Surveyor, with Trucks set to 5.](images/prospector-edit.png)

4. Choose **Add commander**. With just this addition you should see **25 + Random**. Select **Download .wz**. The download includes all the originals.
5. Enable only the new file in [your separate test profile](../../README.md#play-on-windows). Select **JAC Surveyor** in a new skirmish.

## What should change

Lowering the target from seven builders to five leaves less construction capacity for long journeys once the force grows.

**Try it** · Compare the distance of the first crew’s order with the others, then count working oil sites. Keep the map, starting position, difficulty and opponent fixed. Repeat from both starts. The engine can vary even when the commander settings are unchanged.

For a source edit, the field is `trucks` in [roster.json](../../pack/multiplay/skirmish/jac/roster.json). Keep the new script ID distinct and retain `style: "prospector"`. The editor writes the lobby descriptor and entry script for you. See [the behavior code](../../pack/multiplay/skirmish/jac/controller.js).

## Map check · Windows 4.7.0

**Against Nexus** · Urban Duel W in 19:30 · Urban Chaos L in 28:18. One game from start 0 on each map.

Each pair repeats the same three named commanders in the same seats on both maps. Combat and oil are five-minute counts. The timer records the first attack order. A blank attack history means the bot never launched a wave. A timeout means the game reached the limit without a winner. These are observations, not a map rating.

| Pair | Map | Opponents | Result | Plan | Combat | Oil | First attack |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
| 03 | Urban Duel | Quartermaster / Warden | Loss | MC | 6 | 4 | 3:47 |
| 03 | Urban Chaos | Quartermaster / Warden | Loss | MC | 5 | 6 | 4:30 |
| 14 | Urban Duel | Strategist / Architect | Timeout | MC | 6 | 4 | 4:00 |
| 14 | Urban Chaos | Strategist / Architect | Loss | MC | 5 | 7 | 3:35 |

[Map comparison](../../benchmarks/maps.md) · [How to read the results](../../benchmarks/RESULTS.md)

[Previous](quartermaster.md) · [All guides](README.md) · [Next](mechanic.md)
