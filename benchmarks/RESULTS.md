# Native Windows test report · 24 commanders

[Map-by-map results](maps.md) · [Every illustrated guide](../docs/commanders/README.md) · [Reproduction](../docs/reproduce.md)

**The strongest difference in this sample was between maps.** With each named commander starting at position 0 against Medium Nexus, the roster won 6 of 24 on Urban Duel and 19 of 24 on Urban Chaos. Those numbers are observations from single starts. The opposing position, map geometry, commander seed and game randomness can all matter. Test more starts, opponents and repeats before recommending a difficulty.

## What ran

| Pack | Test | Games | Recorded decisions checked |
| --- | --- | ---: | ---: |
| 24 + Random | Sixteen three-way lineups on two maps | 32 | 848 |
| 24 + Random | All choices vs Nexus on Urban Duel | 25 | 145 |
| 24 + Random | All choices vs Nexus on Urban Chaos | 25 | 118 |
| Workshop copy | Breakwater vs Nexus, both maps | 2 | 8 |
| **Total** | **Native Windows 4.7.0** | **84** | **1,119** |

Every recorded JAC action and score checked against the original Game Brain ES modules matched. The test supplied the recorded observations, game time and legal choices. It does not recreate the engine from its initial seed. The two Breakwater examples are reported separately because the Workshop wrote a different archive.

- [Three-way games](mixed/matches.csv). Each named commander played four times, twice on each map. Matchups, seats and teams matched across the maps. Urban Chaos had 12 decisive results and 4 timeouts. Urban Duel had 6 decisive results and 10 timeouts. The [individual seat records](mixed/paired-seats.csv) show which forces actually launched attacks and which did not.
- [Duel games](duels.csv). The named commanders and Random combined for 27 wins, 18 losses and 5 timeouts. Random drew a named commander once at the beginning of each game. Inspect the identity column before comparing those results.
- [Worked example](breakwater.json). Warlord with a wave target of six, named Breakwater, lost at 13:57 on Urban Duel and won at 13:00 on Urban Chaos. In both games it advanced with five healthy units. The director could legally attack or muster. It selected attack with a utility of about 0.599. Its score was not a win probability.
- [Historical eight-commander build](archive/0.1/RESULTS.md) and [the stock-only pilot](stock/README.md) are separate evidence. No earlier wins, discarded test packs or development runs count toward this table.

All games used a spectator in slot 0, Medium, tech 1, normal power, no starting bases, no scavengers and no alliances. A 30-minute limit was unresolved. The Windows 11 x64 test checked the engine version, actual scripts, slots and activity, the final game report, receipt identities and legal actions. Standard player archive SHA-256 is `9894ceaf1ae40d5dd7522ef79d092f7f424a19f6aa6c1915a6f8894c4970d88d`. The 32,470-byte size is compressed disk usage. The game loads separate state per player.

## Did the differences survive testing?

The JavaScript suite passed 54 tests. It compared all 24 identities on the same panel of 12 situations. Every identity produced a distinct sequence of game commands, excluding names and timing labels. It also checked unseen inputs, map bounds, saves and restoration, legal orders, unit caps and role-specific behavior. These are simulated host checks. They do not establish that every style wins or that a human can identify it blind.

We walked through each of the 25 lessons in the offline editor. The generated archive changed the selected setting and added the named entry without changing the original profiles, controller or models. All 25 exports passed the script suite. Only the Breakwater edit received additional native matches.

## Remaining field checks

Interactive lobby selection, real in-game save and reload, clean installation and removal on a second machine, teams, network play, water maps and non-Windows platforms still need testing. Seven of the first sixteen three-way games and seven of the second sixteen reached the time limit. Inspect stalled attacks and recovery before calling the roster balanced. The [separate controlled study](observation/DESIGN.md) remains a design.
