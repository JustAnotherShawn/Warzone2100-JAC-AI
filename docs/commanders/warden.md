[Field guide](README.md) · Protection · 14 / 25

# Warden · Defend distant wells

![Warden strategy diagram. Copy Warden as Custodian and change Repair threshold from 36 to 49.](images/warden.png)

## Why it plays this way

Warden stations its first two units at outlying wells. A visible threat within 12 tiles of a completed well can trigger defense well away from the HQ.

**Compared with General** · trucks 5 → 6 · guard towers 1 → 3 · power reserve 65 → 52 · order pace 88 → 96.

Preferred family **FC** · Tactical style **warden**. The preference changes the opening score. The actual choice can differ.

## Make Custodian

1. Download and extract the playtest ZIP. Open **Commander Workshop.html** locally in a current browser. Select **Choose pack** and open **JAC-Commanders-24.wz**.
2. Under **Choose a base**, select **Warden**. Enter **Custodian** as the commander name. Check that the script ID reads `custodian`.
3. Change **Repair threshold** from **36** to **49**. Keep the other settings unchanged. The screenshot shows the complete form before you add the copy.

![Actual workshop showing Custodian, with Repair threshold set to 49.](images/warden-edit.png)

4. Choose **Add commander**. With just this addition you should see **25 + Random**. Select **Download .wz**. The download includes all the originals.
5. Enable only the new file in [your separate test profile](../../README.md#play-on-windows). Select **JAC Custodian** in a new skirmish.

## What should change

Raising the health cutoff recalls damaged guards sooner once a repair center exists. Those guards also leave the ready count.

**Try it** · Check the order when a visible threat enters the well perimeter and count how long the guard is absent. Keep the map, starting position, difficulty and opponent fixed. Repeat from both starts. The engine can vary even when the commander settings are unchanged.

For a source edit, the field is `recover` in [roster.json](../../pack/multiplay/skirmish/jac/roster.json). Keep the new script ID distinct and retain `style: "warden"`. The editor writes the lobby descriptor and entry script for you. See [the behavior code](../../pack/multiplay/skirmish/jac/controller.js).

## Map check · Windows 4.7.0

**Against Nexus** · Urban Duel L in 19:00 · Urban Chaos W in 18:06. One game from start 0 on each map.

Each pair repeats the same three named commanders in the same seats on both maps. Combat and oil are five-minute counts. The timer records the first attack order. A blank attack history means the bot never launched a wave. A timeout means the game reached the limit without a winner. These are observations, not a map rating.

| Pair | Map | Opponents | Result | Plan | Combat | Oil | First attack |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
| 02 | Urban Duel | Pincer / Warlord | Timeout | FC | 7 | 4 | 3:57 |
| 02 | Urban Chaos | Pincer / Warlord | Win | MC | 7 | 5 | 4:00 |
| 03 | Urban Duel | Quartermaster / Prospector | Loss | FC | 7 | 4 | 4:07 |
| 03 | Urban Chaos | Quartermaster / Prospector | Timeout | MC | 5 | 5 | 4:05 |

[Map comparison](../../benchmarks/maps.md) · [How to read the results](../../benchmarks/RESULTS.md)

[Previous](sentinel.md) · [All guides](README.md) · [Next](ranger.md)
