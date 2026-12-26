[Field guide](README.md) · Protection · 19 / 25

# Mechanic · Recover damaged units

![Mechanic strategy diagram. Copy Mechanic as Salvager and change Repair threshold from 59 to 34.](images/mechanic.png)

## Why it plays this way

Mechanic pursues a repair center early. With one complete, it recalls units at or below 59% health. Those units also stop counting toward readiness.

**Compared with General** · wave size 6 → 5 · power reserve 65 → 55 · repair threshold 36 → 59 · order pace 88 → 98.

Preferred family **MC** · Tactical style **mechanic**. The preference changes the opening score. The actual choice can differ.

## Make Salvager

1. Download and extract the playtest ZIP. Open **Commander Workshop.html** locally in a current browser. Select **Choose pack** and open **JAC-Commanders-24.wz**.
2. Under **Choose a base**, select **Mechanic**. Enter **Salvager** as the commander name. Check that the script ID reads `salvager`.
3. Change **Repair threshold** from **59** to **34**. Keep the other settings unchanged. The screenshot shows the complete form before you add the copy.

![Actual workshop showing Salvager, with Repair threshold set to 34.](images/mechanic-edit.png)

4. Choose **Add commander**. With just this addition you should see **25 + Random**. Select **Download .wz**. The download includes all the originals.
5. Enable only the new file in [your separate test profile](../../README.md#play-on-windows). Select **JAC Salvager** in a new skirmish.

## What should change

A vehicle at 45% health now stays with the force. Without a completed repair center neither version issues the repair order.

**Try it** · Compare orders for the same damaged vehicle with a working repair center and with none. Keep the map, starting position, difficulty and opponent fixed. Repeat from both starts. The engine can vary even when the commander settings are unchanged.

For a source edit, the field is `recover` in [roster.json](../../pack/multiplay/skirmish/jac/roster.json). Keep the new script ID distinct and retain `style: "mechanic"`. The editor writes the lobby descriptor and entry script for you. See [the behavior code](../../pack/multiplay/skirmish/jac/controller.js).

## Map check · Windows 4.7.0

**Against Nexus** · Urban Duel L in 18:48 · Urban Chaos TO in 30:00. One game from start 0 on each map.

Each pair repeats the same three named commanders in the same seats on both maps. Combat and oil are five-minute counts. The timer records the first attack order. A blank attack history means the bot never launched a wave. A timeout means the game reached the limit without a winner. These are observations, not a map rating.

| Pair | Map | Opponents | Result | Plan | Combat | Oil | First attack |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
| 10 | Urban Duel | Spearhead / Saboteur | Loss | MC | 6 | 4 | 4:00 |
| 10 | Urban Chaos | Spearhead / Saboteur | Loss | MC | 4 | 5 | 5:05 |
| 15 | Urban Duel | Marshal / Strategist | Timeout | MC | 8 | 4 | 3:55 |
| 15 | Urban Chaos | Marshal / Strategist | Loss | MC | 4 | 8 | 4:15 |

[Map comparison](../../benchmarks/maps.md) · [How to read the results](../../benchmarks/RESULTS.md)

[Previous](prospector.md) · [All guides](README.md) · [Next](architect.md)
