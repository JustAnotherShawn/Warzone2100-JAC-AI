[Field guide](README.md) · Reconnaissance · 11 / 25

# Vanguard · Open three scouting lanes

![Vanguard strategy diagram. Copy Vanguard as Pathfinder and change Order pace from 130 to 85.](images/vanguard.png)

## Why it plays this way

While assembling, Vanguard sends its first three units toward different map positions estimated from its own start. General normally sends one scout.

**Compared with General** · wave size 6 → 5 · trucks 5 → 4 · research labs 2 → 1 · guard towers 1 → 0 · power reserve 65 → 18 · repair threshold 36 → 22 · order pace 88 → 130.

Preferred family **FR** · Tactical style **vanguard**. The preference changes the opening score. The actual choice can differ.

## Make Pathfinder

1. Download and extract the playtest ZIP. Open **Commander Workshop.html** locally in a current browser. Select **Choose pack** and open **JAC-Commanders-24.wz**.
2. Under **Choose a base**, select **Vanguard**. Enter **Pathfinder** as the commander name. Check that the script ID reads `pathfinder`.
3. Change **Order pace** from **130** to **85**. Keep the other settings unchanged. The screenshot shows the complete form before you add the copy.

![Actual workshop showing Pathfinder, with Order pace set to 85.](images/vanguard-edit.png)

4. Choose **Add commander**. With just this addition you should see **25 + Random**. Select **Download .wz**. The download includes all the originals.
5. Enable only the new file in [your separate test profile](../../README.md#play-on-windows). Select **JAC Pathfinder** in a new skirmish.

## What should change

A lower pace increases the time between new orders. The three routes stay the same, so differences come from reaction timing.

**Try it** · Compare the time between route checks and the first visible contact. Keep the map, starting position, difficulty and opponent fixed. Repeat from both starts. The engine can vary even when the commander settings are unchanged.

For a source edit, the field is `pace` in [roster.json](../../pack/multiplay/skirmish/jac/roster.json). Keep the new script ID distinct and retain `style: "vanguard"`. The editor writes the lobby descriptor and entry script for you. See [the behavior code](../../pack/multiplay/skirmish/jac/controller.js).

## Map check · Windows 4.7.0

**Against Nexus** · Urban Duel L in 22:24 · Urban Chaos W in 11:00. One game from start 0 on each map.

Each pair repeats the same three named commanders in the same seats on both maps. Combat and oil are five-minute counts. The timer records the first attack order. A blank attack history means the bot never launched a wave. A timeout means the game reached the limit without a winner. These are observations, not a map rating.

| Pair | Map | Opponents | Result | Plan | Combat | Oil | First attack |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
| 05 | Urban Duel | Industrialist / Rocketeer | Loss | FR | 4 | 4 | 3:55 |
| 05 | Urban Chaos | Industrialist / Rocketeer | Win | MC | 8 | 8 | 4:02 |
| 06 | Urban Duel | Engineer / Ranger | Timeout | FR | 7 | 4 | 3:45 |
| 06 | Urban Chaos | Engineer / Ranger | Timeout | FR | 5 | 6 | 3:57 |

[Map comparison](../../benchmarks/maps.md) · [How to read the results](../../benchmarks/RESULTS.md)

[Previous](pincer.md) · [All guides](README.md) · [Next](marshal.md)
