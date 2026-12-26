[Field guide](README.md) · Supply · 20 / 25

# Architect · Fortify before expanding

![Architect strategy diagram. Copy Architect as Bastion and change Guard towers from 5 to 2.](images/architect.png)

## Why it plays this way

When a tower is available and spare power is above 35, Architect tries its first guard post ahead of a second factory. It later aims for five towers.

**Compared with General** · wave size 6 → 8 · trucks 5 → 6 · guard towers 1 → 5 · power reserve 65 → 58 · repair threshold 36 → 35 · order pace 88 → 73.

Preferred family **FC** · Tactical style **architect**. The preference changes the opening score. The actual choice can differ.

## Make Bastion

1. Download and extract the playtest ZIP. Open **Commander Workshop.html** locally in a current browser. Select **Choose pack** and open **JAC-Commanders-24.wz**.
2. Under **Choose a base**, select **Architect**. Enter **Bastion** as the commander name. Check that the script ID reads `bastion`.
3. Change **Guard towers** from **5** to **2**. Keep the other settings unchanged. The screenshot shows the complete form before you add the copy.

![Actual workshop showing Bastion, with Guard towers set to 2.](images/architect-edit.png)

4. Choose **Add commander**. With just this addition you should see **25 + Random**. Select **Download .wz**. The download includes all the originals.
5. Enable only the new file in [your separate test profile](../../README.md#play-on-windows). Select **JAC Bastion** in a new skirmish.

## What should change

Reducing the target preserves the early guard post but cuts the later perimeter buildout.

**Try it** · After securing six oil sites, compare how many towers finish and whether the factory stays busy. Keep the map, starting position, difficulty and opponent fixed. Repeat from both starts. The engine can vary even when the commander settings are unchanged.

For a source edit, the field is `towers` in [roster.json](../../pack/multiplay/skirmish/jac/roster.json). Keep the new script ID distinct and retain `style: "architect"`. The editor writes the lobby descriptor and entry script for you. See [the behavior code](../../pack/multiplay/skirmish/jac/controller.js).

## Map check · Windows 4.7.0

**Against Nexus** · Urban Duel L in 14:39 · Urban Chaos W in 24:51. One game from start 0 on each map.

Each pair repeats the same three named commanders in the same seats on both maps. Combat and oil are five-minute counts. The timer records the first attack order. A blank attack history means the bot never launched a wave. A timeout means the game reached the limit without a winner. These are observations, not a map rating.

| Pair | Map | Opponents | Result | Plan | Combat | Oil | First attack |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
| 13 | Urban Duel | Sentinel / Opportunist | Loss | FC | 7 | 4 | 4:27 |
| 13 | Urban Chaos | Sentinel / Opportunist | Timeout | MC | 4 | 7 | 4:30 |
| 14 | Urban Duel | Strategist / Prospector | Timeout | FC | 7 | 4 | 4:25 |
| 14 | Urban Chaos | Strategist / Prospector | Loss | FC | 7 | 6 | 4:45 |

[Map comparison](../../benchmarks/maps.md) · [How to read the results](../../benchmarks/RESULTS.md)

[Previous](mechanic.md) · [All guides](README.md) · [Next](rocketeer.md)
