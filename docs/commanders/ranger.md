[Field guide](README.md) · Reconnaissance · 15 / 25

# Ranger · Sweep for fresh sightings

![Ranger strategy diagram. Copy Ranger as Seeker and change Order pace from 124 to 78.](images/ranger.png)

## Why it plays this way

Three patrols rotate sectors every 20 seconds when there is no contact. Ranger forgets a stale target after 15 seconds instead of 45.

**Compared with General** · wave size 6 → 5 · trucks 5 → 4 · research labs 2 → 1 · guard towers 1 → 0 · power reserve 65 → 28 · repair threshold 36 → 34 · order pace 88 → 124.

Preferred family **MR** · Tactical style **ranger**. The preference changes the opening score. The actual choice can differ.

## Make Seeker

1. Download and extract the playtest ZIP. Open **Commander Workshop.html** locally in a current browser. Select **Choose pack** and open **JAC-Commanders-24.wz**.
2. Under **Choose a base**, select **Ranger**. Enter **Seeker** as the commander name. Check that the script ID reads `seeker`.
3. Change **Order pace** from **124** to **78**. Keep the other settings unchanged. The screenshot shows the complete form before you add the copy.

![Actual workshop showing Seeker, with Order pace set to 78.](images/ranger-edit.png)

4. Choose **Add commander**. With just this addition you should see **25 + Random**. Select **Download .wz**. The download includes all the originals.
5. Enable only the new file in [your separate test profile](../../README.md#play-on-windows). Select **JAC Seeker** in a new skirmish.

## What should change

Slower order checks create a longer gap before a patrol responds. The memory expiry stays at 15 seconds.

**Try it** · Hide a sighting after one observation. See when the last-known position is dropped and sector patrol resumes. Keep the map, starting position, difficulty and opponent fixed. Repeat from both starts. The engine can vary even when the commander settings are unchanged.

For a source edit, the field is `pace` in [roster.json](../../pack/multiplay/skirmish/jac/roster.json). Keep the new script ID distinct and retain `style: "ranger"`. The editor writes the lobby descriptor and entry script for you. See [the behavior code](../../pack/multiplay/skirmish/jac/controller.js).

## Map check · Windows 4.7.0

**Against Nexus** · Urban Duel W in 12:51 · Urban Chaos W in 11:24. One game from start 0 on each map.

Each pair repeats the same three named commanders in the same seats on both maps. Combat and oil are five-minute counts. The timer records the first attack order. A blank attack history means the bot never launched a wave. A timeout means the game reached the limit without a winner. These are observations, not a map rating.

| Pair | Map | Opponents | Result | Plan | Combat | Oil | First attack |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
| 06 | Urban Duel | Engineer / Vanguard | Timeout | MR | 8 | 4 | 3:57 |
| 06 | Urban Chaos | Engineer / Vanguard | Timeout | MC | 8 | 7 | 3:37 |
| 11 | Urban Duel | Wildcard / Spearhead | Win | MR | 9 | 4 | 3:45 |
| 11 | Urban Chaos | Wildcard / Spearhead | Win | MR | 6 | 6 | 4:27 |

[Map comparison](../../benchmarks/maps.md) · [How to read the results](../../benchmarks/RESULTS.md)

[Previous](warden.md) · [All guides](README.md) · [Next](saboteur.md)
