[Field guide](README.md) · Supply · 03 / 25

# Industrialist · Turn oil into output

![Industrialist strategy diagram. Copy Industrialist as Foundry and change Factories from 4 to 3.](images/industrialist.png)

## Why it plays this way

Industrialist aims for eight builders and four factories. A seven-well gate keeps the extra factory sites from draining an immature economy.

**Compared with General** · wave size 6 → 9 · trucks 5 → 8 · factories 2 → 4 · guard towers 1 → 0 · power reserve 65 → 115 · repair threshold 36 → 30 · order pace 88 → 76.

Preferred family **MC** · Tactical style **industrialist**. The preference changes the opening score. The actual choice can differ.

## Make Foundry

1. Download and extract the playtest ZIP. Open **Commander Workshop.html** locally in a current browser. Select **Choose pack** and open **JAC-Commanders-24.wz**.
2. Under **Choose a base**, select **Industrialist**. Enter **Foundry** as the commander name. Check that the script ID reads `foundry`.
3. Change **Factories** from **4** to **3**. Keep the other settings unchanged. The screenshot shows the complete form before you add the copy.

![Actual workshop showing Foundry, with Factories set to 3.](images/industrialist-edit.png)

4. Choose **Add commander**. With just this addition you should see **25 + Random**. Select **Download .wz**. The download includes all the originals.
5. Enable only the new file in [your separate test profile](../../README.md#play-on-windows). Select **JAC Foundry** in a new skirmish.

## What should change

Remove the last expansion slot while keeping the builder target. The two styles remain alike until you take a seventh well.

**Try it** · After seven oil sites, count active factories and check whether the extra factory actually produced anything. Keep the map, starting position, difficulty and opponent fixed. Repeat from both starts. The engine can vary even when the commander settings are unchanged.

For a source edit, the field is `factories` in [roster.json](../../pack/multiplay/skirmish/jac/roster.json). Keep the new script ID distinct and retain `style: "industrialist"`. The editor writes the lobby descriptor and entry script for you. See [the behavior code](../../pack/multiplay/skirmish/jac/controller.js).

## Map check · Windows 4.7.0

**Against Nexus** · Urban Duel W in 20:39 · Urban Chaos W in 14:36. One game from start 0 on each map.

Each pair repeats the same three named commanders in the same seats on both maps. Combat and oil are five-minute counts. The timer records the first attack order. A blank attack history means the bot never launched a wave. A timeout means the game reached the limit without a winner. These are observations, not a map rating.

| Pair | Map | Opponents | Result | Plan | Combat | Oil | First attack |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
| 04 | Urban Duel | Armorer / Quartermaster | Loss | MC | 7 | 4 | No attack order |
| 04 | Urban Chaos | Armorer / Quartermaster | Win | MC | 6 | 8 | 6:30 |
| 05 | Urban Duel | Vanguard / Rocketeer | Timeout | MC | 5 | 4 | 6:52 |
| 05 | Urban Chaos | Vanguard / Rocketeer | Loss | MC | 4 | 6 | No attack order |

[Map comparison](../../benchmarks/maps.md) · [How to read the results](../../benchmarks/RESULTS.md)

[Previous](warlord.md) · [All guides](README.md) · [Next](engineer.md)
