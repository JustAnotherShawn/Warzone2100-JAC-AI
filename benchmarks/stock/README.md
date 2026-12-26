# Stock AI on two land maps

[Reconstructed fixture list and final outcomes](land-pilot.csv) · [Upstream discussion](https://github.com/Warzone2100/warzone2100/issues/4993)

The original pilot used Warzone 2100 4.7.0 WebAssembly on macOS under Node. It ran 84 stock games. Each bot played the other six twice per map, reversing the starts. All opponents used Medium, tech 1, normal power, no bases, alliances or scavengers. Each cell lists wins / losses / timeouts. A timeout at 30 minutes does not count as a win for the leader.

| Stock bot | Urban Duel | Urban Chaos |
| --- | --- | --- |
| Cobra | 10 / 0 / 2 | 11 / 1 / 0 |
| SemperFi | 9 / 0 / 3 | 11 / 1 / 0 |
| NullBot | 7 / 5 / 0 | 7 / 5 / 0 |
| BoneCrusher | 6 / 4 / 2 | 7 / 5 / 0 |
| Nexus | 2 / 7 / 3 | 2 / 8 / 2 |
| Hover | 2 / 10 / 0 | 2 / 10 / 0 |
| Turtle | 0 / 10 / 2 | 0 / 10 / 2 |

Cobra and SemperFi timed out against each other from both starts on Urban Duel. They each won one on Urban Chaos. These results describe those matchups, without telling us how difficult they are for a person. Hover and Turtle need a broader set of terrain and resource conditions. Oil density, geometry and opening position are confounded here. Do not combine these numbers with native Windows or custom AI tests.

The 84 rows were checked on Windows against the pilot's recorded summaries. They were not replayed for this table. A useful next benchmark would measure reachable oil per active player, include open and obstructed maps at each resource level, then separately vary difficulty, bases, starting technology and teams. Keep all failures and track game build, script hashes and start position.
