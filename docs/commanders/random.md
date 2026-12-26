[Field guide](README.md) · Selection · 25 / 25

# Random · Draw a single identity

![Random strategy diagram. Copy Warlord as Breakwater and change Wave size from 3 to 6.](images/random.png)

## Why it plays this way

Random selects one named commander on startup and keeps that identity for the match. Wildcard changes its wave size instead. A restored match should retain the original name.

Random is the selector. Create a named variant from Warlord first, then either pick your new name directly or let Random choose from the expanded roster.

## Make Breakwater

1. Download and extract the playtest ZIP. Open **Commander Workshop.html** locally in a current browser. Select **Choose pack** and open **JAC-Commanders-24.wz**.
2. Under **Choose a base**, select **Warlord**. Enter **Breakwater** as the commander name. Check that the script ID reads `breakwater`.
3. Change **Wave size** from **3** to **6**. Keep the other settings unchanged. The screenshot shows the complete form before you add the copy.

![Actual workshop showing Breakwater, with Wave size set to 6.](images/random-edit.png)

4. Choose **Add commander**. With just this addition you should see **25 + Random**. Select **Download .wz**. The download includes all the originals.
5. Enable only the new file in [your separate test profile](../../README.md#play-on-windows). Select **JAC Breakwater** in a new skirmish.

## What should change

Create a Warlord variant named Breakwater. Adding that profile puts another identity in the draw. Select it directly to test its six-unit target.

**Try it** · Check the commander name in JACAI and in later JACEVENT records. Loading the same saved state must not change it. Keep the map, starting position, difficulty and opponent fixed. Repeat from both starts. The engine can vary even when the commander settings are unchanged.

For a source edit, the field is `wave` in [roster.json](../../pack/multiplay/skirmish/jac/roster.json). Keep the new script ID distinct and retain `style: "warlord"`. The editor writes the lobby descriptor and entry script for you. See [the behavior code](../../pack/multiplay/skirmish/jac/controller.js).

## Map check · Windows 4.7.0

**Against Nexus** · Urban Duel W in 17:15 as Pincer · Urban Chaos W in 18:57 as Pincer. One game from start 0 on each map.


[Map comparison](../../benchmarks/maps.md) · [How to read the results](../../benchmarks/RESULTS.md)

[Previous](armorer.md) · [All guides](README.md) · [Next](general.md)
