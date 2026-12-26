[Field guide](README.md) · Technology · 22 / 25

# Gunner · Keep vehicles light

![Gunner strategy diagram. Copy Gunner as Relay and change Power reserve from 15 to 65.](images/gunner.png)

## Why it plays this way

Gunner uses the basic wheeled chassis, researches machine guns and tries them first on two of every three combat orders.

**Compared with General** · wave size 6 → 4 · trucks 5 → 4 · factories 2 → 3 · research labs 2 → 1 · guard towers 1 → 0 · power reserve 65 → 15 · repair threshold 36 → 20 · order pace 88 → 110.

Preferred family **MC** · Tactical style **gunner**. The preference changes the opening score. The actual choice can differ.

## Make Relay

1. Download and extract the playtest ZIP. Open **Commander Workshop.html** locally in a current browser. Select **Choose pack** and open **JAC-Commanders-24.wz**.
2. Under **Choose a base**, select **Gunner**. Enter **Relay** as the commander name. Check that the script ID reads `relay`.
3. Change **Power reserve** from **15** to **65**. Keep the other settings unchanged. The screenshot shows the complete form before you add the copy.

![Actual workshop showing Relay, with Power reserve set to 65.](images/gunner-edit.png)

4. Choose **Add commander**. With just this addition you should see **25 + Random**. Select **Download .wz**. The download includes all the originals.
5. Enable only the new file in [your separate test profile](../../README.md#play-on-windows). Select **JAC Relay** in a new skirmish.

## What should change

A larger power reserve can delay combat production after the first five units. The inexpensive chassis stays fixed.

**Try it** · Compare combat completions during the same minute and check spare power after queued spending. Keep the map, starting position, difficulty and opponent fixed. Repeat from both starts. The engine can vary even when the commander settings are unchanged.

For a source edit, the field is `reserve` in [roster.json](../../pack/multiplay/skirmish/jac/roster.json). Keep the new script ID distinct and retain `style: "gunner"`. The editor writes the lobby descriptor and entry script for you. See [the behavior code](../../pack/multiplay/skirmish/jac/controller.js).

## Map check · Windows 4.7.0

**Against Nexus** · Urban Duel W in 13:45 · Urban Chaos W in 11:21. One game from start 0 on each map.

Each pair repeats the same three named commanders in the same seats on both maps. Combat and oil are five-minute counts. The timer records the first attack order. A blank attack history means the bot never launched a wave. A timeout means the game reached the limit without a winner. These are observations, not a map rating.

| Pair | Map | Opponents | Result | Plan | Combat | Oil | First attack |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
| 07 | Urban Duel | Engineer / Pincer | Timeout | MC | 9 | 4 | 3:25 |
| 07 | Urban Chaos | Engineer / Pincer | Win | MC | 7 | 8 | 3:02 |
| 08 | Urban Duel | Scientist / Opportunist | Win | MC | 8 | 4 | 3:15 |
| 08 | Urban Chaos | Scientist / Opportunist | Win | MC | 3 | 6 | 3:47 |

[Map comparison](../../benchmarks/maps.md) · [How to read the results](../../benchmarks/RESULTS.md)

[Previous](rocketeer.md) · [All guides](README.md) · [Next](firebrand.md)
