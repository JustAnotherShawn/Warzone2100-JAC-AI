[Field guide](README.md) · Reconnaissance · 16 / 25

# Saboteur · Disrupt enemy power

![Saboteur strategy diagram. Copy Saboteur as Blackout and change Wave size from 4 to 6.](images/saboteur.png)

## Why it plays this way

A visible generator takes priority over a factory. The director can consider a raid sooner when it sees the generator.

**Compared with General** · wave size 6 → 4 · guard towers 1 → 0 · power reserve 65 → 32 · repair threshold 36 → 29 · order pace 88 → 118.

Preferred family **FR** · Tactical style **saboteur**. The preference changes the opening score. The actual choice can differ.

## Make Blackout

1. Download and extract the playtest ZIP. Open **Commander Workshop.html** locally in a current browser. Select **Choose pack** and open **JAC-Commanders-24.wz**.
2. Under **Choose a base**, select **Saboteur**. Enter **Blackout** as the commander name. Check that the script ID reads `blackout`.
3. Change **Wave size** from **4** to **6**. Keep the other settings unchanged. The screenshot shows the complete form before you add the copy.

![Actual workshop showing Blackout, with Wave size set to 6.](images/saboteur-edit.png)

4. Choose **Add commander**. With just this addition you should see **25 + Random**. Select **Download .wz**. The download includes all the originals.
5. Enable only the new file in [your separate test profile](../../README.md#play-on-windows). Select **JAC Blackout** in a new skirmish.

## What should change

Increasing the target reduces normal readiness. It leaves the generator preference and exposure signal unchanged.

**Try it** · When a generator and factory are visible together, check the chosen destination before and after the change. Keep the map, starting position, difficulty and opponent fixed. Repeat from both starts. The engine can vary even when the commander settings are unchanged.

For a source edit, the field is `wave` in [roster.json](../../pack/multiplay/skirmish/jac/roster.json). Keep the new script ID distinct and retain `style: "saboteur"`. The editor writes the lobby descriptor and entry script for you. See [the behavior code](../../pack/multiplay/skirmish/jac/controller.js).

## Map check · Windows 4.7.0

**Against Nexus** · Urban Duel W in 17:06 · Urban Chaos W in 16:27. One game from start 0 on each map.

Each pair repeats the same three named commanders in the same seats on both maps. Combat and oil are five-minute counts. The timer records the first attack order. A blank attack history means the bot never launched a wave. A timeout means the game reached the limit without a winner. These are observations, not a map rating.

| Pair | Map | Opponents | Result | Plan | Combat | Oil | First attack |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
| 09 | Urban Duel | Scientist / Armorer | Loss | MC | 7 | 4 | 3:25 |
| 09 | Urban Chaos | Scientist / Armorer | Timeout | FR | 6 | 8 | 3:12 |
| 10 | Urban Duel | Spearhead / Mechanic | Win | MC | 7 | 4 | 3:25 |
| 10 | Urban Chaos | Spearhead / Mechanic | Loss | FR | 4 | 6 | 3:47 |

[Map comparison](../../benchmarks/maps.md) · [How to read the results](../../benchmarks/RESULTS.md)

[Previous](ranger.md) · [All guides](README.md) · [Next](quartermaster.md)
