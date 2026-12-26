# Windows playtest · field notes

Warzone 2100 4.7.0 x64, headless, Medium, tech 1, normal power, no bases or scavengers, independent teams, 30 simulated minutes. Slot 0 is reserved for the spectator. Each of the nine choices played Nexus on Urban Duel and Urban Chaos, from each start once. Urban Duel uses starts 0 and 1. Urban Chaos uses starts 0 and 2. The closed fourth slot did not participate.

[All 36 outcomes](commander-duels.csv) · [Three-commanders event trace](mixed-receipts.json)

| Entry | Duel 0 | Duel 1 | Chaos 0 | Chaos 2 |
| --- | --- | --- | --- | --- |
| General | L 26:51 | TO 30:00 | W 11:42 | W 18:27 |
| Warlord | L 20:03 | TO 30:00 | W 12:06 | W 13:51 |
| Industrialist | W 15:18 | TO 30:00 | W 13:57 | W 14:45 |
| Engineer | L 13:27 | L 17:03 | W 19:27 | L 20:33 |
| Scientist | L 22:24 | L 19:12 | W 13:15 | W 13:18 |
| Opportunist | L 17:42 | W 18:42 | W 12:15 | W 13:51 |
| Strategist | W 17:48 | L 16:45 | W 15:09 | W 15:06 |
| Wildcard | L 28:21 | L 18:42 | W 26:48 | L 16:42 |
| Random | TO 30:00 | TO 30:00 | W 13:15 | W 14:27 |

W is a commander win, L a loss, TO a time limit. The totals were 19 wins, 12 losses and 5 timeouts. Every entry has only four starts against one opponent. Starts are rotated but engine randomness is uncontrolled. Random is a selection mode. Treat this as a functional screen, not a skill ranking. Earlier development builds and the 196 historical games are excluded.

## Three at once

On Urban Chaos, Warlord defeated General and Scientist after 23:27. General produced 43 droids, Warlord 76 and Scientist 45. All three ran separate JAC state within the same mod. The three openings and 12 later decisions reproduced when the recorded inputs and legal sets were supplied to the original ES modules. Across all 37 final games, all 179 decisions and scores reproduced exactly. This checks the recorded choices. It does not recreate the engine simulation.

Exact archive SHA-256 7167d6c79b3e5ab494048ebf8740af98ad10cfa04817df5af92702862c0a43ca. The mod includes two model files and a single copy of Game Brain 2.0.0. The eight profiles have different scripted priorities. They are not eight independently trained models.

The independent JavaScript host suite passed 28 checks. Retesting in the actual interactive lobby, a saved-game reload, network play and a second machine remains necessary before a broad release. No account or third-party service was used during matches.
