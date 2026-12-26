[Field guide](README.md) · Technology · 21 / 25

# Rocketeer · Research rockets early

![Rocketeer strategy diagram. Copy Rocketeer as Comet and change Research labs from 2 to 3.](images/rocketeer.png)

## Why it plays this way

Rocketeer prioritizes mini-pods and light anti-tank rockets. Two of every three combat orders try its specialist weapons first.

**Compared with General** · wave size 6 → 7 · power reserve 65 → 55 · repair threshold 36 → 38 · order pace 88 → 91.

Preferred family **MR** · Tactical style **rocketeer**. The preference changes the opening score. The actual choice can differ.

## Make Comet

1. Download and extract the playtest ZIP. Open **Commander Workshop.html** locally in a current browser. Select **Choose pack** and open **JAC-Commanders-24.wz**.
2. Under **Choose a base**, select **Rocketeer**. Enter **Comet** as the commander name. Check that the script ID reads `comet`.
3. Change **Research labs** from **2** to **3**. Keep the other settings unchanged. The screenshot shows the complete form before you add the copy.

![Actual workshop showing Comet, with Research labs set to 3.](images/rocketeer-edit.png)

4. Choose **Add commander**. With just this addition you should see **25 + Random**. Select **Download .wz**. The download includes all the originals.
5. Enable only the new file in [your separate test profile](../../README.md#play-on-windows). Select **JAC Comet** in a new skirmish.

## What should change

A third lab gives research another queue. The weapon preference is unchanged, so compare when the first rocket vehicle actually appears.

**Try it** · Record the first completed rocket unit and the number of earlier fallback builds. Keep the map, starting position, difficulty and opponent fixed. Repeat from both starts. The engine can vary even when the commander settings are unchanged.

For a source edit, the field is `labs` in [roster.json](../../pack/multiplay/skirmish/jac/roster.json). Keep the new script ID distinct and retain `style: "rocketeer"`. The editor writes the lobby descriptor and entry script for you. See [the behavior code](../../pack/multiplay/skirmish/jac/controller.js).

## Map check · Windows 4.7.0

**Against Nexus** · Urban Duel L in 12:00 · Urban Chaos L in 15:12. One game from start 0 on each map.

Each pair repeats the same three named commanders in the same seats on both maps. Combat and oil are five-minute counts. The timer records the first attack order. A blank attack history means the bot never launched a wave. A timeout means the game reached the limit without a winner. These are observations, not a map rating.

| Pair | Map | Opponents | Result | Plan | Combat | Oil | First attack |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
| 05 | Urban Duel | Vanguard / Industrialist | Timeout | MR | 8 | 4 | 4:25 |
| 05 | Urban Chaos | Vanguard / Industrialist | Loss | MR | 5 | 6 | 4:30 |
| 16 | Urban Duel | Firebrand / Marshal | Loss | MR | 6 | 4 | 4:30 |
| 16 | Urban Chaos | Firebrand / Marshal | Loss | MR | 4 | 6 | 6:35 |

[Map comparison](../../benchmarks/maps.md) · [How to read the results](../../benchmarks/RESULTS.md)

[Previous](architect.md) · [All guides](README.md) · [Next](gunner.md)
