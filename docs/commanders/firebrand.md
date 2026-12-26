[Field guide](README.md) · Technology · 23 / 25

# Firebrand · Field flame units early

![Firebrand strategy diagram. Copy Firebrand as Ember and change Order pace from 120 to 82.](images/firebrand.png)

## Why it plays this way

Firebrand researches flamers and prioritizes visible construction crews. Two of every three combat orders try a flamer first.

**Compared with General** · wave size 6 → 4 · trucks 5 → 4 · factories 2 → 3 · guard towers 1 → 0 · power reserve 65 → 27 · repair threshold 36 → 21 · order pace 88 → 120.

Preferred family **FC** · Tactical style **firebrand**. The preference changes the opening score. The actual choice can differ.

## Make Ember

1. Download and extract the playtest ZIP. Open **Commander Workshop.html** locally in a current browser. Select **Choose pack** and open **JAC-Commanders-24.wz**.
2. Under **Choose a base**, select **Firebrand**. Enter **Ember** as the commander name. Check that the script ID reads `ember`.
3. Change **Order pace** from **120** to **82**. Keep the other settings unchanged. The screenshot shows the complete form before you add the copy.

![Actual workshop showing Ember, with Order pace set to 82.](images/firebrand-edit.png)

4. Choose **Add commander**. With just this addition you should see **25 + Random**. Select **Download .wz**. The download includes all the originals.
5. Enable only the new file in [your separate test profile](../../README.md#play-on-windows). Select **JAC Ember** in a new skirmish.

## What should change

A slower order cycle changes how quickly units respond when a builder appears. The research plan stays fixed.

**Try it** · Compare the delay from the first visible builder to the next route update. Check for local threats first. Keep the map, starting position, difficulty and opponent fixed. Repeat from both starts. The engine can vary even when the commander settings are unchanged.

For a source edit, the field is `pace` in [roster.json](../../pack/multiplay/skirmish/jac/roster.json). Keep the new script ID distinct and retain `style: "firebrand"`. The editor writes the lobby descriptor and entry script for you. See [the behavior code](../../pack/multiplay/skirmish/jac/controller.js).

## Map check · Windows 4.7.0

**Against Nexus** · Urban Duel L in 14:48 · Urban Chaos W in 20:00. One game from start 0 on each map.

Each pair repeats the same three named commanders in the same seats on both maps. Combat and oil are five-minute counts. The timer records the first attack order. A blank attack history means the bot never launched a wave. A timeout means the game reached the limit without a winner. These are observations, not a map rating.

| Pair | Map | Opponents | Result | Plan | Combat | Oil | First attack |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
| 01 | Urban Duel | Warlord / General | Loss | FC | 6 | 4 | 3:32 |
| 01 | Urban Chaos | Warlord / General | Loss | FC | 1 | 5 | 3:02 |
| 16 | Urban Duel | Rocketeer / Marshal | Loss | FC | 5 | 4 | 3:25 |
| 16 | Urban Chaos | Rocketeer / Marshal | Loss | FC | 7 | 8 | 3:12 |

[Map comparison](../../benchmarks/maps.md) · [How to read the results](../../benchmarks/RESULTS.md)

[Previous](gunner.md) · [All guides](README.md) · [Next](armorer.md)
