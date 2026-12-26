[Field guide](README.md) · Field command · 01 / 25

# General · Build a balanced force

![General strategy diagram. Copy General as Standard and change Wave size from 6 to 8.](images/general.png)

## Why it plays this way

A six-unit target leaves room for two labs and a reserve of 65 power. It gives you a baseline for comparing more specialized commanders.

General is the comparison build for this guide. Its full-wave target is six and its normal power reserve is 65.

Preferred family **MC** · Tactical style **general**. The preference changes the opening score. The actual choice can differ.

## Make Standard

1. Download and extract the playtest ZIP. Open **Commander Workshop.html** locally in a current browser. Select **Choose pack** and open **JAC-Commanders-24.wz**.
2. Under **Choose a base**, select **General**. Enter **Standard** as the commander name. Check that the script ID reads `standard`.
3. Change **Wave size** from **6** to **8**. Keep the other settings unchanged. The screenshot shows the complete form before you add the copy.

![Actual workshop showing Standard, with Wave size set to 8.](images/general-edit.png)

4. Choose **Add commander**. With just this addition you should see **25 + Random**. Select **Download .wz**. The download includes all the originals.
5. Enable only the new file in [your separate test profile](../../README.md#play-on-windows). Select **JAC Standard** in a new skirmish.

## What should change

A larger target asks the director to wait for a stronger group. Holding the force constant lowers its readiness score.

**Try it** · Compare the first attack time and how many units reach the enemy base. Keep the map, starting position, difficulty and opponent fixed. Repeat from both starts. The engine can vary even when the commander settings are unchanged.

For a source edit, the field is `wave` in [roster.json](../../pack/multiplay/skirmish/jac/roster.json). Keep the new script ID distinct and retain `style: "general"`. The editor writes the lobby descriptor and entry script for you. See [the behavior code](../../pack/multiplay/skirmish/jac/controller.js).

## Map check · Windows 4.7.0

**Against Nexus** · Urban Duel TO in 30:00 · Urban Chaos W in 12:21. One game from start 0 on each map.

Each pair repeats the same three named commanders in the same seats on both maps. Combat and oil are five-minute counts. The timer records the first attack order. A blank attack history means the bot never launched a wave. A timeout means the game reached the limit without a winner. These are observations, not a map rating.

| Pair | Map | Opponents | Result | Plan | Combat | Oil | First attack |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
| 01 | Urban Duel | Warlord / Firebrand | Timeout | MC | 8 | 4 | 4:02 |
| 01 | Urban Chaos | Warlord / Firebrand | Win | MC | 7 | 6 | 4:15 |
| 12 | Urban Duel | Sentinel / Wildcard | Timeout | MC | 7 | 4 | 4:07 |
| 12 | Urban Chaos | Sentinel / Wildcard | Loss | MC | 8 | 6 | 4:05 |

[Map comparison](../../benchmarks/maps.md) · [How to read the results](../../benchmarks/RESULTS.md)

[Previous](random.md) · [All guides](README.md) · [Next](warlord.md)
