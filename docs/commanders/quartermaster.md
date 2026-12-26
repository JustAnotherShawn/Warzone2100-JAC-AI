[Field guide](README.md) · Supply · 17 / 25

# Quartermaster · Keep power in reserve

![Quartermaster strategy diagram. Copy Quartermaster as Steward and change Power reserve from 145 to 70.](images/quartermaster.png)

## Why it plays this way

Quartermaster can replace a fourth builder early. With at least three combat units, it waits for 145 spare power before ordering more combat production.

**Compared with General** · trucks 5 → 6 · research labs 2 → 1 · power reserve 65 → 145 · repair threshold 36 → 33 · order pace 88 → 86.

Preferred family **MC** · Tactical style **quartermaster**. The preference changes the opening score. The actual choice can differ.

## Make Steward

1. Download and extract the playtest ZIP. Open **Commander Workshop.html** locally in a current browser. Select **Choose pack** and open **JAC-Commanders-24.wz**.
2. Under **Choose a base**, select **Quartermaster**. Enter **Steward** as the commander name. Check that the script ID reads `steward`.
3. Change **Power reserve** from **145** to **70**. Keep the other settings unchanged. The screenshot shows the complete form before you add the copy.

![Actual workshop showing Steward, with Power reserve set to 70.](images/quartermaster-edit.png)

4. Choose **Add commander**. With just this addition you should see **25 + Random**. Select **Download .wz**. The download includes all the originals.
5. Enable only the new file in [your separate test profile](../../README.md#play-on-windows). Select **JAC Steward** in a new skirmish.

## What should change

With 90 power left after the queue, the lower reserve permits a combat order. The builder rules stay the same.

**Try it** · Compare two identical idle factories with 90 spare power, a full construction crew and three combat units. Keep the map, starting position, difficulty and opponent fixed. Repeat from both starts. The engine can vary even when the commander settings are unchanged.

For a source edit, the field is `reserve` in [roster.json](../../pack/multiplay/skirmish/jac/roster.json). Keep the new script ID distinct and retain `style: "quartermaster"`. The editor writes the lobby descriptor and entry script for you. See [the behavior code](../../pack/multiplay/skirmish/jac/controller.js).

## Map check · Windows 4.7.0

**Against Nexus** · Urban Duel L in 26:39 · Urban Chaos W in 14:15. One game from start 0 on each map.

Each pair repeats the same three named commanders in the same seats on both maps. Combat and oil are five-minute counts. The timer records the first attack order. A blank attack history means the bot never launched a wave. A timeout means the game reached the limit without a winner. These are observations, not a map rating.

| Pair | Map | Opponents | Result | Plan | Combat | Oil | First attack |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
| 03 | Urban Duel | Warden / Prospector | Win | MC | 7 | 4 | 4:12 |
| 03 | Urban Chaos | Warden / Prospector | Timeout | MC | 7 | 9 | 4:05 |
| 04 | Urban Duel | Industrialist / Armorer | Win | MC | 6 | 4 | 4:20 |
| 04 | Urban Chaos | Industrialist / Armorer | Loss | MC | 5 | 6 | 4:47 |

[Map comparison](../../benchmarks/maps.md) · [How to read the results](../../benchmarks/RESULTS.md)

[Previous](saboteur.md) · [All guides](README.md) · [Next](prospector.md)
