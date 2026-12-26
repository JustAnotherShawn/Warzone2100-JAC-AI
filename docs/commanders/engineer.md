[Field guide](README.md) · Protection · 04 / 25

# Engineer · Secure the perimeter

![Engineer strategy diagram. Copy Engineer as Rampart and change Guard towers from 4 to 2.](images/engineer.png)

## Why it plays this way

Engineer works toward four guard towers and reacts to contacts within 30 tiles of home. With eight or more units it also keeps two back when attacking.

**Compared with General** · wave size 6 → 8 · trucks 5 → 6 · guard towers 1 → 4 · power reserve 65 → 85 · repair threshold 36 → 45 · order pace 88 → 49.

Preferred family **FC** · Tactical style **engineer**. The preference changes the opening score. The actual choice can differ.

## Make Rampart

1. Download and extract the playtest ZIP. Open **Commander Workshop.html** locally in a current browser. Select **Choose pack** and open **JAC-Commanders-24.wz**.
2. Under **Choose a base**, select **Engineer**. Enter **Rampart** as the commander name. Check that the script ID reads `rampart`.
3. Change **Guard towers** from **4** to **2**. Keep the other settings unchanged. The screenshot shows the complete form before you add the copy.

![Actual workshop showing Rampart, with Guard towers set to 2.](images/engineer-edit.png)

4. Choose **Add commander**. With just this addition you should see **25 + Random**. Select **Download .wz**. The download includes all the originals.
5. Enable only the new file in [your separate test profile](../../README.md#play-on-windows). Select **JAC Rampart** in a new skirmish.

## What should change

Keep the same reaction radius but build fewer towers. You free power for units, at the cost of thinner coverage.

**Try it** · Reach six oil sites, then compare completed towers, surviving wells and mobile unit counts. Keep the map, starting position, difficulty and opponent fixed. Repeat from both starts. The engine can vary even when the commander settings are unchanged.

For a source edit, the field is `towers` in [roster.json](../../pack/multiplay/skirmish/jac/roster.json). Keep the new script ID distinct and retain `style: "engineer"`. The editor writes the lobby descriptor and entry script for you. See [the behavior code](../../pack/multiplay/skirmish/jac/controller.js).

## Map check · Windows 4.7.0

**Against Nexus** · Urban Duel L in 15:30 · Urban Chaos TO in 30:00. One game from start 0 on each map.

Each pair repeats the same three named commanders in the same seats on both maps. Combat and oil are five-minute counts. The timer records the first attack order. A blank attack history means the bot never launched a wave. A timeout means the game reached the limit without a winner. These are observations, not a map rating.

| Pair | Map | Opponents | Result | Plan | Combat | Oil | First attack |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
| 06 | Urban Duel | Ranger / Vanguard | Loss | FC | 6 | 4 | 4:25 |
| 06 | Urban Chaos | Ranger / Vanguard | Loss | FC | 4 | 7 | No attack order |
| 07 | Urban Duel | Gunner / Pincer | Timeout | FC | 6 | 4 | 4:40 |
| 07 | Urban Chaos | Gunner / Pincer | Loss | FC | 3 | 5 | No attack order |

[Map comparison](../../benchmarks/maps.md) · [How to read the results](../../benchmarks/RESULTS.md)

[Previous](industrialist.md) · [All guides](README.md) · [Next](scientist.md)
