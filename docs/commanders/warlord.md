[Field guide](README.md) · Field command · 02 / 25

# Warlord · Send pressure sooner

![Warlord strategy diagram. Copy Warlord as Breakwater and change Wave size from 3 to 6.](images/warlord.png)

## Why it plays this way

Three healthy combat units fill Warlord’s wave. General needs six for the same readiness score. A reserve of just 10 power keeps production moving.

**Compared with General** · wave size 6 → 3 · trucks 5 → 4 · factories 2 → 3 · research labs 2 → 1 · guard towers 1 → 0 · power reserve 65 → 10 · repair threshold 36 → 18 · order pace 88 → 105.

Preferred family **FR** · Tactical style **warlord**. The preference changes the opening score. The actual choice can differ.

## Make Breakwater

1. Download and extract the playtest ZIP. Open **Commander Workshop.html** locally in a current browser. Select **Choose pack** and open **JAC-Commanders-24.wz**.
2. Under **Choose a base**, select **Warlord**. Enter **Breakwater** as the commander name. Check that the script ID reads `breakwater`.
3. Change **Wave size** from **3** to **6**. Keep the other settings unchanged. The screenshot shows the complete form before you add the copy.

![Actual workshop showing Breakwater, with Wave size set to 6.](images/warlord-edit.png)

4. Choose **Add commander**. With just this addition you should see **25 + Random**. Select **Download .wz**. The download includes all the originals.
5. Enable only the new file in [your separate test profile](../../README.md#play-on-windows). Select **JAC Breakwater** in a new skirmish.

## What should change

Three healthy units now count as half a wave. With no visible opening, an attack is no longer legal at that strength.

**Try it** · Compare the two commanders at three healthy units. Check the legal orders before looking at the score. In two native Breakwater games it advanced with five healthy vehicles. Readiness was 5/6, or 83%. Keep the map, starting position, difficulty and opponent fixed. Repeat from both starts. The engine can vary even when the commander settings are unchanged.

For a source edit, the field is `wave` in [roster.json](../../pack/multiplay/skirmish/jac/roster.json). Keep the new script ID distinct and retain `style: "warlord"`. The editor writes the lobby descriptor and entry script for you. See [the behavior code](../../pack/multiplay/skirmish/jac/controller.js).

## What the edited copy actually did

Breakwater reached its first attack at 3:55 on Urban Duel and 4:17 on Urban Chaos. The same choice was legal in both games. It could muster or attack. Five healthy units divided by its wave target of six gave 0.8333 readiness. It chose attack with a utility score of 0.5987. That is a score for the choice, not a 59.87% chance of winning.

| Map | Healthy | Target | Ready | Choice | Result vs Nexus |
| --- | ---: | ---: | ---: | --- | --- |
| Urban Duel | 5 | 6 | 83% | Attack | Loss at 13:57 |
| Urban Chaos | 5 | 6 | 83% | Attack | Win at 13:00 |

[Inspect the receipts](../../benchmarks/breakwater.json) · [Play this exact example](../../downloads/JAC-Commanders-custom-v001.wz)

## Map check · Windows 4.7.0

**Against Nexus** · Urban Duel L in 22:21 · Urban Chaos W in 11:06. One game from start 0 on each map.

Each pair repeats the same three named commanders in the same seats on both maps. Combat and oil are five-minute counts. The timer records the first attack order. A blank attack history means the bot never launched a wave. A timeout means the game reached the limit without a winner. These are observations, not a map rating.

| Pair | Map | Opponents | Result | Plan | Combat | Oil | First attack |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
| 01 | Urban Duel | Firebrand / General | Timeout | FR | 4 | 4 | 3:25 |
| 01 | Urban Chaos | Firebrand / General | Loss | FR | 5 | 8 | 3:02 |
| 02 | Urban Duel | Warden / Pincer | Timeout | MR | 9 | 4 | 3:15 |
| 02 | Urban Chaos | Warden / Pincer | Loss | MC | 3 | 7 | 3:47 |

[Map comparison](../../benchmarks/maps.md) · [How to read the results](../../benchmarks/RESULTS.md)

[Previous](general.md) · [All guides](README.md) · [Next](industrialist.md)
