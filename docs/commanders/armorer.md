[Field guide](README.md) · Technology · 24 / 25

# Armorer · Protect the front line

![Armorer strategy diagram. Copy Armorer as Alloy and change Repair threshold from 39 to 54.](images/armorer.png)

## Why it plays this way

Armorer pursues vehicle metals, an upgraded body and half-tracks early. Its specialist orders prefer cannons as research becomes available.

**Compared with General** · wave size 6 → 8 · power reserve 65 → 82 · repair threshold 36 → 39 · order pace 88 → 75.

Preferred family **MC** · Tactical style **armorer**. The preference changes the opening score. The actual choice can differ.

## Make Alloy

1. Download and extract the playtest ZIP. Open **Commander Workshop.html** locally in a current browser. Select **Choose pack** and open **JAC-Commanders-24.wz**.
2. Under **Choose a base**, select **Armorer**. Enter **Alloy** as the commander name. Check that the script ID reads `alloy`.
3. Change **Repair threshold** from **39** to **54**. Keep the other settings unchanged. The screenshot shows the complete form before you add the copy.

![Actual workshop showing Alloy, with Repair threshold set to 54.](images/armorer-edit.png)

4. Choose **Add commander**. With just this addition you should see **25 + Random**. Select **Download .wz**. The download includes all the originals.
5. Enable only the new file in [your separate test profile](../../README.md#play-on-windows). Select **JAC Alloy** in a new skirmish.

## What should change

A higher recall threshold sends valuable units back for repair earlier. The armor research sequence stays intact.

**Try it** · Count repair orders and surviving upgraded vehicles with a repair center working. Keep the map, starting position, difficulty and opponent fixed. Repeat from both starts. The engine can vary even when the commander settings are unchanged.

For a source edit, the field is `recover` in [roster.json](../../pack/multiplay/skirmish/jac/roster.json). Keep the new script ID distinct and retain `style: "armorer"`. The editor writes the lobby descriptor and entry script for you. See [the behavior code](../../pack/multiplay/skirmish/jac/controller.js).

## Map check · Windows 4.7.0

**Against Nexus** · Urban Duel L in 16:42 · Urban Chaos L in 21:30. One game from start 0 on each map.

Each pair repeats the same three named commanders in the same seats on both maps. Combat and oil are five-minute counts. The timer records the first attack order. A blank attack history means the bot never launched a wave. A timeout means the game reached the limit without a winner. These are observations, not a map rating.

| Pair | Map | Opponents | Result | Plan | Combat | Oil | First attack |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
| 04 | Urban Duel | Industrialist / Quartermaster | Loss | MC | 7 | 4 | 4:37 |
| 04 | Urban Chaos | Industrialist / Quartermaster | Loss | MC | 3 | 6 | 6:05 |
| 09 | Urban Duel | Saboteur / Scientist | Timeout | MC | 8 | 4 | 4:25 |
| 09 | Urban Chaos | Saboteur / Scientist | Timeout | MC | 5 | 6 | 5:15 |

[Map comparison](../../benchmarks/maps.md) · [How to read the results](../../benchmarks/RESULTS.md)

[Previous](firebrand.md) · [All guides](README.md) · [Next](random.md)
