# Map comparisons

[All illustrated guides](../docs/commanders/README.md) · [Test conditions](RESULTS.md)

**Which opponents fit a map?** We repeated 16 three-way lineups on Urban Duel and Urban Chaos. All three commander identities, seat numbers, teams, engine, mod, tech, power, starting bases and difficulty were fixed within each pair. Map layout and the starting tiles changed. Game and commander random seeds were not held constant. Each result is one observation.

## Two lineups worth replaying

- **Pair 04** · Industrialist won on Urban Chaos. Quartermaster won on Urban Duel. Try tracking their working factories, oil control and available power before the first wave.
- **Pair 10** · Spearhead won on Urban Chaos. Saboteur won on Urban Duel. Inspect which structures were visible when they advanced.

There were five pairs with winners on both maps. Three kept the same winner and two changed. Seven more pairs finished only on Urban Chaos, one finished only on Urban Duel and three reached the 30-minute limit twice. Across the 48 matched seats the opening changed 12 times. These runs cannot separate map effects from the commander draw and the rest of the simulation.

| Pair | Seat 1 | Seat 2 | Seat 3 | Urban Duel | Urban Chaos |
| --- | --- | --- | --- | --- | --- |
| 01 | Warlord | Firebrand | General | Timeout | General 15:09 |
| 02 | Warden | Pincer | Warlord | Timeout | Warden 17:30 |
| 03 | Quartermaster | Warden | Prospector | Quartermaster 22:00 | Timeout |
| 04 | Industrialist | Armorer | Quartermaster | Quartermaster 19:33 | Industrialist 16:03 |
| 05 | Vanguard | Industrialist | Rocketeer | Timeout | Vanguard 17:15 |
| 06 | Engineer | Ranger | Vanguard | Timeout | Timeout |
| 07 | Gunner | Engineer | Pincer | Timeout | Gunner 12:54 |
| 08 | Scientist | Opportunist | Gunner | Gunner 19:27 | Gunner 24:15 |
| 09 | Saboteur | Scientist | Armorer | Timeout | Timeout |
| 10 | Spearhead | Mechanic | Saboteur | Saboteur 26:33 | Spearhead 12:27 |
| 11 | Wildcard | Spearhead | Ranger | Ranger 25:33 | Ranger 21:54 |
| 12 | Sentinel | General | Wildcard | Timeout | Sentinel 21:15 |
| 13 | Architect | Sentinel | Opportunist | Timeout | Timeout |
| 14 | Strategist | Prospector | Architect | Timeout | Strategist 17:15 |
| 15 | Marshal | Strategist | Mechanic | Timeout | Strategist 21:09 |
| 16 | Firebrand | Rocketeer | Marshal | Marshal 26:48 | Marshal 16:54 |

[Decisions in pairs 04 and 10](mixed-receipts.json) · [All 96 seats](mixed/paired-seats.csv) · [Time, waves and receipts](mixed/matches.csv)

## Same opponent · Medium Nexus

The 24 named commanders also started in position 0 against Nexus once on each map. Nexus used position 1 on Urban Duel and 2 on Urban Chaos. This is a separate comparison. Random is shown below the named results and excluded from the totals because its draw can change.

| Map | Wins | Losses | Timeouts |
| --- | ---: | ---: | ---: |
| Urban Duel | 6 | 15 | 3 |
| Urban Chaos | 19 | 3 | 2 |

The two counts in each snapshot column are combat units and oil extractors at five minutes. W and L indicate the commander's win and loss. TO is an unresolved time limit. The times are simulation times.

| Guide | Urban Duel | Combat / oil | Urban Chaos | Combat / oil |
| --- | --- | ---: | --- | ---: |
| [General](../docs/commanders/general.md) | TO 30:00 | 8 / 4 | W 12:21 | 8 / 6 |
| [Warlord](../docs/commanders/warlord.md) | L 22:21 | 7 / 4 | W 11:06 | 12 / 7 |
| [Industrialist](../docs/commanders/industrialist.md) | W 20:39 | 7 / 4 | W 14:36 | 7 / 6 |
| [Engineer](../docs/commanders/engineer.md) | L 15:30 | 7 / 4 | TO 30:00 | 7 / 6 |
| [Scientist](../docs/commanders/scientist.md) | TO 30:00 | 7 / 4 | W 14:57 | 8 / 6 |
| [Opportunist](../docs/commanders/opportunist.md) | L 14:18 | 7 / 4 | W 15:45 | 8 / 7 |
| [Strategist](../docs/commanders/strategist.md) | L 19:54 | 8 / 4 | W 13:15 | 8 / 6 |
| [Wildcard](../docs/commanders/wildcard.md) | W 19:57 | 7 / 4 | W 12:39 | 7 / 6 |
| [Spearhead](../docs/commanders/spearhead.md) | TO 30:00 | 9 / 4 | W 12:36 | 12 / 7 |
| [Pincer](../docs/commanders/pincer.md) | L 16:39 | 8 / 4 | W 12:18 | 8 / 7 |
| [Vanguard](../docs/commanders/vanguard.md) | L 22:24 | 7 / 4 | W 11:00 | 10 / 7 |
| [Marshal](../docs/commanders/marshal.md) | L 15:12 | 8 / 4 | W 14:09 | 8 / 4 |
| [Sentinel](../docs/commanders/sentinel.md) | L 14:18 | 8 / 4 | W 13:36 | 8 / 6 |
| [Warden](../docs/commanders/warden.md) | L 19:00 | 7 / 4 | W 18:06 | 7 / 5 |
| [Ranger](../docs/commanders/ranger.md) | W 12:51 | 9 / 4 | W 11:24 | 10 / 7 |
| [Saboteur](../docs/commanders/saboteur.md) | W 17:06 | 8 / 4 | W 16:27 | 8 / 6 |
| [Quartermaster](../docs/commanders/quartermaster.md) | L 26:39 | 7 / 4 | W 14:15 | 9 / 9 |
| [Prospector](../docs/commanders/prospector.md) | W 19:30 | 7 / 4 | L 28:18 | 8 / 7 |
| [Mechanic](../docs/commanders/mechanic.md) | L 18:48 | 8 / 4 | TO 30:00 | 8 / 6 |
| [Architect](../docs/commanders/architect.md) | L 14:39 | 7 / 4 | W 24:51 | 7 / 5 |
| [Rocketeer](../docs/commanders/rocketeer.md) | L 12:00 | 8 / 4 | L 15:12 | 8 / 6 |
| [Gunner](../docs/commanders/gunner.md) | W 13:45 | 9 / 4 | W 11:21 | 12 / 7 |
| [Firebrand](../docs/commanders/firebrand.md) | L 14:48 | 7 / 4 | W 20:00 | 8 / 6 |
| [Armorer](../docs/commanders/armorer.md) | L 16:42 | 8 / 4 | L 21:30 | 8 / 6 |
| [Random](../docs/commanders/random.md) | W 17:15 · Pincer | 8 / 4 | W 18:57 · Pincer | 8 / 7 |

[Raw duel totals and attack timing](duels.csv). Repeat both starts over independent seeds before labeling a commander strong or weak on a map. Two land maps alone cannot establish a general oil, water or terrain preference.
